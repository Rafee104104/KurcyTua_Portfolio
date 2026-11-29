import type { Publication, ResearchProject } from "./types";

export const hilsaThesisSlug = "hilsa-shad-kiss1ra";
const cyanobacteriaProjectSlug = "cyanobacteria-daphnia-poster";

export const research: readonly ResearchProject[] = [
  {
    slug: hilsaThesisSlug,
    title:
      "Molecular Characterization and Comparative Expression Analysis of the kiss1ra Gene in Hilsa Shad (Tenualosa ilisha) During Spawning Migration",
    shortTitle: "Gene expression in Hilsa shad",
    category: "M.Sc. thesis",
    timeline: "Ongoing",
    themes: [
      "Gene expression",
      "Molecular characterization",
      "Fish reproductive biology",
      "Spawning migration",
    ],
    overview:
      "My master’s thesis examines the molecular characteristics of the kiss1ra gene and compares its expression in Hilsa shad during spawning migration.",
    illustration: "hilsa",
  },
  {
    slug: cyanobacteriaProjectSlug,
    title:
      "Detection of Saxitoxin Producing Gene from Cyanobacteria to Daphnia Model",
    shortTitle: "Cyanobacteria and the Daphnia model",
    category: "Academic research project",
    timeline: "2025",
    themes: ["Cyanobacteria", "Saxitoxin", "Daphnia", "Molecular biology"],
    overview:
      "This academic project considered the detection of a saxitoxin-associated gene in the context of cyanobacteria and a Daphnia model. The work was presented as conference poster AFL-PP112.",
    illustration: "cells",
    posterId: "AFL-PP112",
  },
];

export const publications: readonly Publication[] = [
  {
    id: "AFL-PP112",
    researchSlug: cyanobacteriaProjectSlug,
    authors: ["Kurcy Tua", "Subash Chandra Deb", "Md. Faruque Miah"],
    affiliation:
      "Department of Genetic Engineering and Biotechnology, Shahjalal University of Science and Technology, Sylhet-3114, Bangladesh.",
  },
];

export function findResearch(slug: string) {
  return research.find((project) => project.slug === slug);
}

export function posterReference(poster: Publication, project: ResearchProject) {
  return `${poster.authors.join(", ")}. (${project.timeline}). ${project.title} [Conference poster ${poster.id}]. ${poster.affiliation}`;
}
