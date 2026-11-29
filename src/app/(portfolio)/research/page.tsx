import {
  Container,
  PageHeader,
  SectionHeading,
} from "@/components/portfolio-ui";
import { InterestGrid } from "@/features/portfolio/academic-sections";
import { ResearchShowcase } from "@/features/research/research-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/research");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader
        label="Scientific work"
        title="Research & Projects"
        description="Academic work in gene expression, molecular characterization, and molecular biology."
      />
      <ResearchShowcase />
      <section className="inner-section">
        <SectionHeading title="Research Interests" />
        <InterestGrid />
      </section>
    </Container>
  );
}
