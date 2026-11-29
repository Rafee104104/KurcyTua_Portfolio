import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  Container,
  PageHeader,
  ScientificTitle,
} from "@/components/portfolio-ui";
import { ResearchArt } from "@/components/science-art";
import { siteUrl } from "@/config/site";
import { profile } from "@/data/profile";
import { findResearch, publications, research } from "@/data/research";
import { ResearchThemes } from "@/features/research/research-content";
import { pageMetadata } from "@/lib/seo";

type ResearchPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return research.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ResearchPageProps) {
  const { slug } = await params;
  const project = findResearch(slug);
  return project
    ? pageMetadata(`/research/${slug}`, project.shortTitle, project.overview)
    : {};
}

export default async function Page({ params }: ResearchPageProps) {
  const { slug } = await params;
  const project = findResearch(slug);
  if (!project) notFound();
  const poster = publications.find(({ id }) => id === project.posterId);
  const structured = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.overview,
    genre: project.category,
    url: siteUrl ? new URL(`/research/${slug}`, siteUrl).href : undefined,
    creator: { "@type": "Person", name: profile.name },
    keywords: project.themes,
  };
  return (
    <Container className="inner-page research-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/research" className="text-link back-link">
        <ArrowLeft size={17} />
        Back to research
      </Link>
      <PageHeader
        label={`${project.category} · ${project.timeline}`}
        title={<ScientificTitle title={project.title} />}
      />
      <figure className="research-detail-art">
        <ResearchArt kind={project.illustration} />
        <figcaption>Scientific illustration</figcaption>
      </figure>
      <div className="research-detail-grid">
        <section>
          <h2>Project overview</h2>
          <p>
            <ScientificTitle title={project.overview} />
          </p>
          {project.abstract && (
            <>
              <h3>Abstract</h3>
              <p>{project.abstract}</p>
            </>
          )}
          {project.methodology && (
            <>
              <h3>Methodology</h3>
              <p>{project.methodology}</p>
            </>
          )}
          {project.link && (
            <a className="text-link" href={project.link.href}>
              {project.link.label}
              <ArrowUpRight size={16} />
            </a>
          )}
          {poster && (
            <div className="related-poster">
              <h3>Related conference poster</h3>
              <Link className="text-link" href={`/publications#${poster.id}`}>
                View poster reference {poster.id} <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
        </section>
        <aside className="panel research-context" aria-label="Project context">
          <h2>Academic context</h2>
          <p>{profile.university}</p>
          <h3>Research themes</h3>
          <ResearchThemes themes={project.themes} />
        </aside>
      </div>
    </Container>
  );
}
