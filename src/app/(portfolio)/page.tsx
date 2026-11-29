import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/portfolio-ui";
import { siteDescription, siteTitle, siteUrl } from "@/config/site";
import { interests } from "@/data/academics";
import { profile } from "@/data/profile";
import { publications } from "@/data/research";
import { ContactSection } from "@/features/contact/contact-section";
import {
  Biography,
  CertificationsGrid,
  EducationTimeline,
  InterestGrid,
  LeadershipEntry,
  SkillsGrid,
} from "@/features/portfolio/academic-sections";
import {
  CareerCallout,
  Hero,
  Highlights,
} from "@/features/portfolio/home-sections";
import { ReferencesSection } from "@/features/portfolio/references-section";
import {
  PosterCard,
  ResearchShowcase,
} from "@/features/research/research-content";

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
};

export default function HomePage() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: siteDescription,
    url: siteUrl?.href,
    sameAs: [profile.linkedin.href],
    affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
    knowsAbout: interests.map(({ title }) => title),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Highlights />
      <Container>
        <section className="home-section" id="about">
          <SectionHeading
            label="About me"
            title="Exploring life at the molecular level"
            href="/about"
            linkLabel="More about me"
          />
          <Biography />
        </section>
        <section className="home-section" id="education">
          <SectionHeading
            label="Academic background"
            title="Education"
            href="/education"
            linkLabel="Full education timeline"
          />
          <EducationTimeline />
        </section>
        <section className="home-section" id="research">
          <SectionHeading
            label="Selected work"
            title="Research & Projects"
            href="/research"
            linkLabel="Explore research"
          />
          <ResearchShowcase inSection />
        </section>
        <section className="home-section" id="skills">
          <SectionHeading
            label="Technical toolkit"
            title="Technical Skills"
            href="/skills"
            linkLabel="View all skills"
          />
          <SkillsGrid />
        </section>
        <section className="home-section" id="interests">
          <SectionHeading label="Areas of focus" title="Research Interests" />
          <InterestGrid />
        </section>
        <section className="home-section" id="publications">
          <SectionHeading
            label="Academic output"
            title="Conference Posters"
            href="/publications"
            linkLabel="View publications"
          />
          {publications.map((poster) => (
            <PosterCard poster={poster} key={poster.id} />
          ))}
        </section>
        <section className="home-section" id="certifications">
          <SectionHeading
            label="Professional development"
            title="Certifications & Training"
            href="/certifications"
            linkLabel="View credentials"
          />
          <CertificationsGrid />
        </section>
        <section className="home-section" id="leadership">
          <SectionHeading
            title="Leadership"
            href="/leadership"
            linkLabel="View leadership"
          />
          <LeadershipEntry />
        </section>
        <ReferencesSection className="home-section" />
        <CareerCallout />
        <section className="home-section" id="contact">
          <SectionHeading
            label="Get in touch"
            title="Contact"
            href="/contact"
            linkLabel="Contact page"
          />
          <ContactSection deferForm />
        </section>
      </Container>
    </>
  );
}
