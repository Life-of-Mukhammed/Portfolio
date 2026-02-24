export type Project = {
  id: number;
  title: string;
  category: 'Full Stack' | 'SMM';
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export type SkillCategory = 'frontend' | 'backend' | 'state_management' | 'tools';

export type Skill = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type StartupProject = {
  name: string;
  description: string;
  role: string;
  impact: string;
};

export type EntrepreneurialStrength = string;
