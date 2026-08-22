import React, { useState } from 'react';
import { X, Sparkles, FolderGit2, Check, Github, ExternalLink } from 'lucide-react';
import { ProjectItem, ProjectCategory } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveProject: (project: ProjectItem) => void;
  editingProject?: ProjectItem | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  onSaveProject,
  editingProject,
}) => {
  const [title, setTitle] = useState(editingProject?.title || '');
  const [category, setCategory] = useState<'c' | 'python' | 'web' | 'academic'>(
    editingProject?.category || 'c'
  );
  const [badge, setBadge] = useState(editingProject?.badge || 'Coursework Project');
  const [description, setDescription] = useState(editingProject?.description || '');
  const [longDescription, setLongDescription] = useState(editingProject?.longDescription || '');
  const [technologies, setTechnologies] = useState(editingProject?.technologies.join(', ') || '');
  const [features, setFeatures] = useState(editingProject?.features.join('\n') || '');
  const [githubUrl, setGithubUrl] = useState(editingProject?.githubUrl || 'https://github.com/aditipaul-dev/');
  const [demoUrl, setDemoUrl] = useState(editingProject?.demoUrl || '');
  const [featured, setFeatured] = useState(editingProject?.featured ?? true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newProject: ProjectItem = {
      id: editingProject?.id || `proj-${Date.now()}`,
      title: title.trim(),
      category,
      badge: badge.trim() || 'Software Project',
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      technologies: technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      features: features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      githubUrl: githubUrl.trim() || 'https://github.com/aditipaul-dev',
      demoUrl: demoUrl.trim() || undefined,
      featured,
      date: editingProject?.date || new Date().getFullYear().toString(),
    };

    onSaveProject(newProject);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              {editingProject ? 'Edit Project Details' : 'Add New Portfolio Project'}
            </h3>
            <p className="text-xs text-slate-400">
              Showcase your software, algorithms, scripts, or web apps
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Student Management System in C"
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
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="c">C Language</option>
                <option value="python">Python</option>
                <option value="web">Web / HTML5</option>
                <option value="academic">Academic & Algorithms</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Badge / Tagline
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="e.g. Core C Project, Automation Tool"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Short Description *
            </label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of what this project does..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Technologies Used (comma separated)
            </label>
            <input
              type="text"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              placeholder="e.g. C Language, File I/O, Structs, Pointers"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Key Features (one per line)
            </label>
            <textarea
              rows={3}
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="• Dynamic memory allocation&#10;• Binary file persistence&#10;• Search and report export"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/aditipaul-dev/repo"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Live Demo or Documentation Link
              </label>
              <input
                type="text"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://... or #"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="featured-checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
            />
            <label htmlFor="featured-checkbox" className="text-xs text-slate-300 font-medium">
              Mark as Featured Project (displayed with highlight)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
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
              {editingProject ? 'Save Changes' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
