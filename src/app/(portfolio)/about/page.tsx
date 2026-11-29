import {
  Container,
  PageHeader,
  SectionHeading,
} from "@/components/portfolio-ui";
import {
  Biography,
  InterestGrid,
} from "@/features/portfolio/academic-sections";
import { CareerCallout } from "@/features/portfolio/home-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader label="Professional profile" title="About Kurcy Tua" />
      <Biography />
      <section className="inner-section">
        <SectionHeading title="Research Interests" />
        <InterestGrid />
      </section>
      <CareerCallout />
    </Container>
  );
}
