import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Dna,
  FlaskConical,
  GraduationCap,
  Mail,
} from "lucide-react";
import { availability } from "@/config/site";
import { education, labTechniques } from "@/data/academics";
import { profile } from "@/data/profile";
import { publications, research } from "@/data/research";
import {
  AnimatedButton,
  Count,
  MagneticButton,
} from "@/components/interactive";
import {
  Container,
  CVLink,
  IconTile,
  LinkedInIcon,
  SocialLinks,
} from "@/components/portfolio-ui";
import { HeroIllustration } from "@/components/science-art";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <Container className="hero-grid">
        <div className="hero-copy">
          {availability && (
            <p className="availability" data-hero-copy>
              <span />
              Open to research &amp; career opportunities
            </p>
          )}
          <h1 id="hero-name" data-hero-copy>
            {profile.name}
          </h1>
          <p className="hero-field" data-hero-copy>
            {profile.field}
          </p>
          <div className="hero-summary" data-hero-copy>
            <p className="hero-tagline">{profile.tagline}</p>
            <p>{profile.introduction}</p>
          </div>
          <div className="hero-actions" data-hero-copy>
            <AnimatedButton>
              <Link href="/research" className="button button-primary">
                View Research <ArrowUpRight size={18} />
              </Link>
            </AnimatedButton>
            <CVLink />
            <AnimatedButton>
              <Link href="/contact" className="button button-outline">
                <Mail size={17} />
                Contact Me
              </Link>
            </AnimatedButton>
          </div>
          <div className="hero-socials" data-hero-copy>
            <SocialLinks />
          </div>
        </div>
        <HeroIllustration />
      </Container>
    </section>
  );
}

export function Highlights() {
  const currentDegree = education.find(
    (entry) => entry.status === "In progress",
  );
  const items = [
    { count: research.length, label: "Research projects", icon: Dna },
    {
      count: labTechniques.length,
      label: "Laboratory techniques",
      icon: FlaskConical,
    },
    { count: publications.length, label: "Conference poster", icon: BookOpen },
    ...(currentDegree
      ? [{ count: "M.Sc.", label: currentDegree.status, icon: GraduationCap }]
      : []),
  ];
  return (
    <Container className="highlights-container">
      <ul
        className="highlight-grid"
        aria-label="Portfolio highlights"
        role="list"
      >
        {items.map(({ count, label, icon }) => (
          <li className="highlight-card" key={label}>
            <IconTile icon={icon} />
            <div>
              <p className="highlight-value">
                {typeof count === "number" ? <Count value={count} /> : count}
              </p>
              <p className="highlight-label">{label}</p>
            </div>
          </li>
        ))}
      </ul>
      <a href="#about" className="scroll-link">
        <ArrowDown size={15} /> Explore portfolio
      </a>
    </Container>
  );
}

export function CareerCallout() {
  return (
    <section className="career-callout" aria-labelledby="career-title">
      <div className="career-content">
        <p className="eyebrow">
          <span />
          Collaborations &amp; opportunities
        </p>
        <h2 id="career-title">
          Let’s Contribute to the Future of Biotechnology.
        </h2>
        {availability && (
          <p>
            I’m open to research collaborations, biotechnology roles, and
            laboratory and academic opportunities.
          </p>
        )}
        <div className="button-row">
          <MagneticButton>
            <Link href="/contact" className="button button-primary">
              <Mail size={17} />
              Contact Me
            </Link>
          </MagneticButton>
          <CVLink />
          <a
            href={profile.linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <LinkedInIcon />
            Connect on LinkedIn
          </a>
        </div>
      </div>
      <Dna className="career-dna" aria-hidden="true" />
    </section>
  );
}
