import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Atom,
  Award,
  BookOpen,
  Braces,
  Code2,
  Dna,
  FlaskConical,
  GraduationCap,
  MapPin,
  Microscope,
  Network,
  Users,
} from "lucide-react";
import {
  certifications,
  education,
  interests,
  leadership,
  skillCategories,
} from "@/data/academics";
import { profile } from "@/data/profile";
import { findResearch } from "@/data/research";
import { availability, nationality } from "@/config/site";
import { CVLink, IconTile, ScientificTitle } from "@/components/portfolio-ui";
import { LottieIllustration, PointerGlow } from "@/components/interactive";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Biography() {
  return (
    <div className="bio-grid">
      <div className="bio-copy" data-scroll-reveal="up">
        <p>{profile.biography}</p>
        {availability && (
          <p>
            I am open to research collaborations and opportunities in
            biotechnology, molecular biology laboratories, and academic
            research.
          </p>
        )}
        <CVLink />
      </div>
      <Card className="bio-facts panel">
        <div>
          <IconTile icon={GraduationCap} />
          <span>
            <small>Current studies</small>
            <strong>{profile.academicStatus}</strong>
            <span>{profile.university}</span>
          </span>
        </div>
        <div>
          <IconTile icon={MapPin} />
          <span>
            <small>Based in</small>
            <strong>{profile.location}</strong>
          </span>
        </div>
        {nationality && (
          <div>
            <IconTile icon={Users} />
            <span>
              <small>Nationality</small>
              <strong>{nationality}</strong>
            </span>
          </div>
        )}
      </Card>
    </div>
  );
}

export function EducationTimeline({ level = "h3" }: { level?: "h2" | "h3" }) {
  const Title = level;
  return (
    <div className="education-timeline">
      <span className="timeline-progress" aria-hidden="true" />
      <ol role="list">
        {education.map((entry) => {
          const project = entry.researchSlug
            ? findResearch(entry.researchSlug)
            : undefined;
          return (
            <li key={entry.id}>
              <span
                className={`timeline-marker ${entry.status === "In progress" ? "is-current" : ""}`}
                aria-hidden="true"
              >
                <GraduationCap size={16} />
              </span>
              <div className="education-entry panel" data-scroll-reveal="right">
                <div className="research-meta">
                  <span>{entry.dates}</span>
                  <span className="kt-badge kt-badge-outline">
                    {entry.status}
                  </span>
                </div>
                <Title>{entry.degree}</Title>
                <p>
                  {profile.university} · {entry.location}
                </p>
                {project && (
                  <Link
                    href={`/research/${project.slug}`}
                    className="thesis-link"
                  >
                    <span>Thesis</span>
                    <ScientificTitle title={project.title} />
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const skillIcons = {
  laboratory: FlaskConical,
  molecular: Dna,
  analysis: Activity,
  bioinformatics: Network,
  programming: Code2,
  communication: BookOpen,
};
const interestIcons = {
  biochemistry: Atom,
  molecular: Dna,
  bioinformatics: Network,
  computational: Braces,
};

export function SkillsGrid({ level = "h3" }: { level?: "h2" | "h3" }) {
  const Title = level;
  return (
    <div className="skills-grid">
      {skillCategories.map((category) => {
        const Icon =
          skillIcons[category.id as keyof typeof skillIcons] ?? Microscope;
        return (
          <PointerGlow
            key={category.id}
            className={`skill-card panel skill-${category.id}`}
          >
            <IconTile icon={Icon} />
            <Title>{category.name}</Title>
            <ul className="tag-list">
              {category.skills.map(({ name }) => (
                <li className="skill-tag" key={name}>
                  {name}
                </li>
              ))}
            </ul>
          </PointerGlow>
        );
      })}
    </div>
  );
}

export function InterestGrid() {
  return (
    <div className="interests-grid">
      {interests.map((interest) => {
        const Icon =
          interestIcons[interest.id as keyof typeof interestIcons] ?? Atom;
        return (
          <article
            className="interest-card panel"
            key={interest.id}
            data-scroll-reveal="up"
          >
            {interest.animation ? (
              <LottieIllustration src={interest.animation}>
                <IconTile icon={Icon} />
              </LottieIllustration>
            ) : (
              <IconTile icon={Icon} />
            )}
            <h3>{interest.title}</h3>
            <p>{interest.description}</p>
          </article>
        );
      })}
    </div>
  );
}

export function CertificationsGrid({ level = "h3" }: { level?: "h2" | "h3" }) {
  const Title = level;
  return (
    <div className="certification-grid">
      {certifications.map((credential) => (
        <article
          key={credential.id}
          className="certification-card panel"
          data-scroll-reveal="up"
        >
          <IconTile icon={Award} />
          <p className="credential-type">{credential.kind}</p>
          <Title>{credential.title}</Title>
          {credential.organization && <p>{credential.organization}</p>}
          {credential.image && (
            <Dialog>
              <DialogTrigger className="text-link">
                View certificate
              </DialogTrigger>
              <DialogContent className="certificate-dialog">
                <DialogTitle>{credential.title}</DialogTitle>
                <Image
                  src={credential.image.path}
                  width={credential.image.width}
                  height={credential.image.height}
                  alt={credential.title}
                />
              </DialogContent>
            </Dialog>
          )}
        </article>
      ))}
    </div>
  );
}

export function LeadershipEntry({ level = "h3" }: { level?: "h2" | "h3" }) {
  const Title = level;
  return (
    <article className="leadership-card panel">
      <IconTile icon={Users} />
      <div>
        <Title>{leadership.role}</Title>
        <p>{leadership.organization}</p>
      </div>
      <span className="kt-badge kt-badge-outline">{leadership.dates}</span>
    </article>
  );
}
