export interface SocialLinks {
  github?: string;
  linkedin?: string;
}

export interface PersonalInfo {
  fullName: string;
  title: string;
  summary: string;
  email?: string;
  phone?: string;
  socials: SocialLinks;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  period: string;
  description: string;
  bullets: string[];
  technologies: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  visual: 'files' | 'commerce';
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}
