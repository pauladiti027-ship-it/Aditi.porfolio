export interface PersonalProfile {
  name: string;
  role: string;
  course: string;
  year: string;
  university: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  bio: string;
  shortIntro: string;
  statusBadge: string;
  avatarUrl: string;
}

export type SkillCategory = 'core' | 'web' | 'tools' | 'academic';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number; // 0 to 100
  level: 'Beginner' | 'Intermediate' | 'Proficient' | 'Advanced';
  description: string;
  color: string;
  iconName: string;
  tags: string[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export type ProjectCategory = 'all' | 'c' | 'python' | 'web' | 'academic';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'c' | 'python' | 'web' | 'academic';
  description: string;
  longDescription?: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  date: string;
  badge?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  duration: string;
  current: boolean;
  score?: string;
  highlights: string[];
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'certification' | 'hackathon' | 'workshop' | 'academic';
  description: string;
  credentialUrl?: string;
  badgeText?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface PortfolioData {
  profile: PersonalProfile;
  skills: SkillItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}
