import type { Project, Skill } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { ReactLogo, NextjsLogo, TypeScriptLogo, TailwindCssLogo, NodeJsLogo, MongoDbLogo, FirebaseLogo, GitLogo } from '@/components/icons';

export const profileData = {
  name: "Mukhammadzokhid",
  title: "Full Stack Developer | SMM Specialist | Startuper",
  age: 17,
  location: "Tashkent, Uzbekistan",
  experience_years: 3,
  bio: "Highly ambitious and multi-skilled professional building scalable web platforms, startup products, and AI-powered systems. My mission is to combine technology, marketing, and entrepreneurship to create impactful digital solutions.",
  languages: [
    { name: "Uzbek", level: "Native" },
    { name: "Russian", level: "Fluent" },
    { name: "Kazakh", level: "Fluent" },
    { name: "English", level: "Advanced" },
    { name: "Arabic", level: "Intermediate" },
    { name: "Korean", level: "Beginner" },
  ],
};

export const roles = [
    "Full Stack Developer (50+ projects)",
    "SMM Specialist (10+ campaigns)",
    "Startup Founder",
    "AI Integration Enthusiast",
    "Creative Technologist"
];

export const techStack: { [key: string]: Skill[] } = {
  frontend: [
    { name: "React.js", icon: ReactLogo },
    { name: "Next.js", icon: NextjsLogo },
    { name: "TypeScript", icon: TypeScriptLogo },
    { name: "Tailwind CSS", icon: TailwindCssLogo },
  ],
  backend: [
    { name: "Node.js", icon: NodeJsLogo },
    { name: "MongoDB", icon: MongoDbLogo },
    { name: "Firebase", icon: FirebaseLogo },
  ],
  tools: [
    { name: "Git", icon: GitLogo },
  ]
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'Full Stack',
    description: 'A full-featured e-commerce platform with a modern UI, product management, and payment integration.',
    image: PlaceHolderImages.find(p => p.id === 'project-1')?.imageUrl || '',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Hotel Management System',
    category: 'Startup',
    description: 'A comprehensive system for managing hotel bookings, rooms, and guest services.',
    image: PlaceHolderImages.find(p => p.id === 'project-2')?.imageUrl || '',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'AI-Powered Task Manager',
    category: 'Startup',
    description: 'A smart task manager that uses AI to prioritize tasks and suggest workflows.',
    image: PlaceHolderImages.find(p => p.id === 'project-3')?.imageUrl || '',
    tags: ['Next.js', 'AI', 'Zustand', 'TypeScript'],
    liveUrl: '#',
  },
  {
    id: 4,
    title: 'SMM Campaign for Tech Brand',
    category: 'SMM',
    description: 'Managed a social media marketing campaign that increased engagement by 200%.',
    image: PlaceHolderImages.find(p => p.id === 'project-4')?.imageUrl || '',
    tags: ['Meta Ads', 'Canva', 'Analytics'],
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Online Learning Platform',
    category: 'Full Stack',
    description: 'Developed an interactive online learning platform with video courses and quizzes.',
    image: PlaceHolderImages.find(p => p.id === 'project-5')?.imageUrl || '',
    tags: ['React.js', 'Firebase', 'Redux Toolkit'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Visionary Startup Landing Page',
    category: 'Startup',
    description: 'Designed and built a high-conversion landing page for a new tech startup.',
    image: PlaceHolderImages.find(p => p.id === 'project-6')?.imageUrl || '',
    tags: ['Next.js', 'GSAP', 'Framer Motion'],
    liveUrl: '#',
  },
];
