export type Project = {
  id: number;
  title: string;
  category: 'Full Stack' | 'SMM' | 'Startup';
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

export type Certificate = {
  title: string;
  issuer: string;
  description: string;
  skills_validated: string[];
  year: string;
};

export type Recognition = {
  title: string;
  type: string;
  description: string;
};
