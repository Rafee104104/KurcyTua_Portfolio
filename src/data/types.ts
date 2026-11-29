export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  initials: string;
  field: string;
  title: string;
  academicStatus: string;
  location: string;
  university: string;
  tagline: string;
  introduction: string;
  biography: string;
  email: string;
  linkedin: SocialLink;
  photograph?: { path: string; width: number; height: number };
}

export interface Education {
  id: string;
  degree: string;
  dates: string;
  location: string;
  status: "In progress" | "Completed";
  researchSlug?: string;
}

export interface ResearchProject {
  slug: string;
  title: string;
  shortTitle: string;
  category: "M.Sc. thesis" | "Academic research project";
  timeline: string;
  themes: readonly string[];
  overview: string;
  illustration: "hilsa" | "cells";
  posterId?: string;
  abstract?: string;
  methodology?: string;
  link?: SocialLink;
}

export interface Skill {
  name: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: readonly Skill[];
}

export interface Publication {
  id: string;
  researchSlug: string;
  authors: readonly string[];
  affiliation: string;
  document?: string;
}

export interface Certification {
  id: string;
  kind: string;
  title: string;
  organization?: string;
  image?: { path: string; width: number; height: number };
}

export interface LeadershipExperience {
  role: string;
  organization: string;
  dates: string;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  animation?: string;
}

export interface NavigationItem {
  href: string;
  label: string;
  description: string;
  primary?: boolean;
}
