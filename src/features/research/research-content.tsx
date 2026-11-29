import Link from "next/link";
import { Card, Chip } from "@heroui/react";
import { ArrowUpRight, FileDown, FileText } from "lucide-react";
import { CopyButton, Disclosure, PointerGlow } from "@/components/interactive";
import { IconTile, ScientificTitle } from "@/components/portfolio-ui";
import { ResearchArt } from "@/components/science-art";
import { findResearch, posterReference, research } from "@/data/research";
import type { Publication, ResearchProject } from "@/data/types";
import { ResearchFilter } from "./research-filter";
import { LinkFeedback } from "@/components/link-feedback";

export function ResearchThemes({ themes }: { themes: readonly string[] }) {
  return (
    <ul className="tag-list" aria-label="Research themes">
      {themes.map((theme) => (
        <li key={theme}>
          <Chip className="theme-chip" size="sm" variant="soft">
            {theme}
          </Chip>
        </li>
      ))}
    </ul>
  );
}

function ResearchCard({
  project,
  level,
}: {
  project: ResearchProject;
  level: "h3" | "h4";
}) {
  const Title = level;
  return (
    <article className="research-article">
      <PointerGlow tilt className="research-card-glow">
        <Card className="research-card">
          <div className="research-cover">
            <ResearchArt kind={project.illustration} />
            <span className="art-caption">Scientific illustration</span>
          </div>
          <div className="research-card-body">
            <div className="research-meta">
              <span>{project.category}</span>
              <span>{project.timeline}</span>
            </div>
            <Title>
              <ScientificTitle title={project.title} />
            </Title>
            <p>{project.overview}</p>
            <ResearchThemes themes={project.themes} />
            <Link
              href={`/research/${project.slug}`}
              className="text-link"
              aria-label={`View research details for ${project.shortTitle}`}
            >
              View research details <ArrowUpRight size={17} />
              <LinkFeedback />
            </Link>
          </div>
        </Card>
      </PointerGlow>
    </article>
  );
}

export function ResearchShowcase({
  inSection = false,
}: {
  inSection?: boolean;
}) {
  return (
    <ResearchFilter
      titleLevel={inSection ? "h3" : "h2"}
      items={research.map((project) => ({
        slug: project.slug,
        category: project.category,
        card: (
          <ResearchCard project={project} level={inSection ? "h4" : "h3"} />
        ),
      }))}
    />
  );
}

export function PosterCard({
  poster,
  level = "h3",
}: {
  poster: Publication;
  level?: "h2" | "h3";
}) {
  const project = findResearch(poster.researchSlug);
  if (!project) return null;
  const reference = posterReference(poster, project);
  const Title = level;
  return (
    <article className="poster-card panel" id={poster.id}>
      <IconTile icon={FileText} />
      <div className="poster-main">
        <div className="research-meta">
          <span>Conference poster</span>
          <span>{poster.id}</span>
        </div>
        <Title>
          <ScientificTitle title={project.title} />
        </Title>
        <p className="poster-authors">{poster.authors.join(" · ")}</p>
        <p>{poster.affiliation}</p>
        <div className="poster-actions">
          <CopyButton value={reference} />
          <Link className="text-link" href={`/research/${project.slug}`}>
            Related research <ArrowUpRight size={16} />
          </Link>
          {poster.document && (
            <a href={poster.document} download className="text-link">
              <FileDown size={16} />
              Download poster
            </a>
          )}
        </div>
        <Disclosure label="View citation">
          <p className="citation">{reference}</p>
        </Disclosure>
      </div>
    </article>
  );
}
