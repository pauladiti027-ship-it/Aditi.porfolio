import React from 'react';
import {
  Code,
  Cpu,
  Layout,
  Palette,
  Zap,
  Binary,
  Database,
  GitBranch,
  Terminal,
  Server,
  Globe,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  Layers,
  FolderGit2,
  LucideProps
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  Cpu,
  Code,
  Layout,
  Palette,
  Zap,
  Binary,
  Database,
  GitBranch,
  Terminal,
  Server,
  Globe,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  Layers,
  FolderGit2
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, ...props }) => {
  const IconComponent = ICON_MAP[name] || Code;
  return <IconComponent {...props} />;
};
