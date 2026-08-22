import React, { useRef } from 'react';
import {
  X,
  Printer,
  FileDown,
  Mail,
  Linkedin,
  Github,
  MapPin,
  GraduationCap,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { PortfolioData } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, data }) => {
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const md = `# ${data.profile.name}
**${data.profile.role}**
Email: ${data.profile.email} | Location: ${data.profile.location}
LinkedIn: ${data.profile.linkedin} | GitHub: ${data.profile.github}

---

## Profile Summary
${data.profile.bio}

---

## Education
${data.education
  .map(
    (e) => `### ${e.degree} - ${e.institution} (${e.year})
- Field: ${e.field}
- Status / Score: ${e.score || 'Ongoing'}
- Coursework: ${e.coursework.join(', ')}`
  )
  .join('\n\n')}

---

## Technical Skills
- **Core Languages:** ${data.skills
      .filter((s) => s.category === 'core')
      .map((s) => s.name)
      .join(', ')}
- **Web Technologies:** ${data.skills
      .filter((s) => s.category === 'web')
      .map((s) => s.name)
      .join(', ')}
- **Academic & Tools:** ${data.skills
      .filter((s) => s.category === 'academic' || s.category === 'tools')
      .map((s) => s.name)
      .join(', ')}

---

## Projects
${data.projects
  .map(
    (p) => `### ${p.title} (${p.date})
- **Tech:** ${p.technologies.join(', ')}
- **Description:** ${p.description}
- **Features:**
${p.features.map((f) => `  - ${f}`).join('\n')}`
  )
  .join('\n\n')}

---

## Certifications & Achievements
${data.achievements
  .map((a) => `- **${a.title}** - ${a.issuer} (${a.date})`)
  .join('\n')}
`;

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aditi_Paul_Resume.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-left">
        
        {/* Modal Controls Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">
                Developer Resume Preview
              </h3>
              <p className="text-xs text-slate-400">
                Formatted for job & internship applications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="resume-print-btn"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={handleDownloadMarkdown}
              id="resume-download-md-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>Download .MD</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Paper Canvas */}
        <div
          ref={resumeRef}
          className="bg-slate-950 p-6 sm:p-8 rounded-xl border border-slate-800 text-slate-200 font-sans space-y-6 max-h-[70vh] overflow-y-auto selection:bg-cyan-500/20"
        >
          {/* Header */}
          <div className="border-b border-slate-800 pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {data.profile.name}
            </h1>
            <p className="text-sm font-semibold text-cyan-400 mt-0.5">
              {data.profile.role}
            </p>

            <div className="mt-3 flex flex-wrap gap-y-1 gap-x-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                {data.profile.email}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                {data.profile.location}
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
                {data.profile.university}
              </span>
            </div>
          </div>

          {/* Objective / Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
              Career Objective & Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {data.profile.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3">
              Education
            </h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="flex justify-between font-semibold text-white">
                    <span>{edu.degree} - {edu.institution}</span>
                    <span className="text-slate-400 font-mono">{edu.year}</span>
                  </div>
                  <p className="text-slate-400 mt-0.5 font-mono">{edu.field} • {edu.score}</p>
                  <p className="text-slate-300 mt-1">
                    <strong className="text-slate-400">Key Coursework:</strong> {edu.coursework.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <p>
                <strong className="text-white">Core Languages:</strong> C Language, Python 3
              </p>
              <p>
                <strong className="text-white">Web Technologies:</strong> HTML5, CSS3, JavaScript (ES6+), Responsive UI
              </p>
              <p>
                <strong className="text-white">Academic Fundamentals:</strong> Data Structures & Algorithms, DBMS, SQL
              </p>
              <p>
                <strong className="text-white">Developer Tools:</strong> Git, GitHub, GCC, Linux CLI Basics
              </p>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3">
              Selected Technical Projects
            </h2>
            <div className="space-y-4">
              {data.projects.slice(0, 3).map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex justify-between font-semibold text-white">
                    <span>{proj.title}</span>
                    <span className="text-slate-400 font-mono">{proj.date}</span>
                  </div>
                  <p className="text-cyan-400 font-mono text-[11px] mt-0.5">
                    Stack: {proj.technologies.join(', ')}
                  </p>
                  <p className="text-slate-300 mt-1">{proj.description}</p>
                  <ul className="mt-1 space-y-0.5 text-slate-400 pl-3 list-disc">
                    {proj.features.slice(0, 2).map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
              Certifications & Recognitions
            </h2>
            <ul className="space-y-1 text-xs text-slate-300">
              {data.achievements.map((ach) => (
                <li key={ach.id} className="flex justify-between">
                  <span>• {ach.title} — <span className="text-slate-400">{ach.issuer}</span></span>
                  <span className="text-slate-500 font-mono">{ach.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-medium cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
