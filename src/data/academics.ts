import type {
  Certification,
  Education,
  LeadershipExperience,
  ResearchInterest,
  SkillCategory,
} from "./types";
import { hilsaThesisSlug } from "./research";

export const education: readonly Education[] = [
  {
    id: "msc",
    degree: "M.Sc. in Genetic Engineering and Biotechnology",
    dates: "2025 – Present",
    location: "Sylhet, Bangladesh",
    status: "In progress",
    researchSlug: hilsaThesisSlug,
  },
  {
    id: "bsc",
    degree: "B.Sc. in Genetic Engineering and Biotechnology",
    dates: "2019 – 2025",
    location: "Sylhet, Bangladesh",
    status: "Completed",
  },
];

export const labTechniques = [
  "Gel electrophoresis",
  "PCR",
  "qPCR",
  "Model organism handling",
  "Primer design",
  "cDNA synthesis",
  "DNA extraction",
  "RNA extraction",
].map((name) => ({ name }));

export const skillCategories: readonly SkillCategory[] = [
  { id: "laboratory", name: "Laboratory Techniques", skills: labTechniques },
  {
    id: "molecular",
    name: "Molecular Biology",
    skills: [{ name: "Molecular biology" }],
  },
  {
    id: "analysis",
    name: "Data Analysis",
    skills: [{ name: "R" }, { name: "Minitab" }, { name: "Microsoft Excel" }],
  },
  {
    id: "bioinformatics",
    name: "Bioinformatics",
    skills: [{ name: "Bioinformatics" }, { name: "Computational biology" }],
  },
  {
    id: "programming",
    name: "Programming",
    skills: [{ name: "Python" }, { name: "R" }],
  },
  {
    id: "communication",
    name: "Scientific Communication",
    skills: [{ name: "Scientific report writing" }],
  },
];

export const interests: readonly ResearchInterest[] = [
  {
    id: "biochemistry",
    title: "Biochemistry",
    description:
      "The molecules and chemical reactions that sustain living systems.",
    animation: "/animations/molecule.json",
  },
  {
    id: "molecular",
    title: "Molecular Biology",
    description:
      "How genes are expressed and how their products help determine cell behavior.",
  },
  {
    id: "bioinformatics",
    title: "Bioinformatics",
    description:
      "Organizing and interpreting biological information with computational tools.",
  },
  {
    id: "computational",
    title: "Computational Biology",
    description:
      "Using models and quantitative approaches to study biological processes.",
  },
];

export const certifications: readonly Certification[] = [
  {
    id: "bsc-credential",
    kind: "Degree credential",
    title: "B.Sc. in Genetic Engineering and Biotechnology",
    organization: "Shahjalal University of Science and Technology",
  },
  {
    id: "life-science-2025",
    kind: "Conference credential",
    title: "International Conference on Life Science 2025",
  },
  {
    id: "skills-training",
    kind: "Training",
    title: "Skill Development Training Program",
    organization: "CSE, SUST and EDGE, BCC",
  },
];

export const leadership: LeadershipExperience = {
  role: "General Secretary",
  organization: "Sowrup Islamic Culture Organisation, SUST",
  dates: "2026 – Present",
};
