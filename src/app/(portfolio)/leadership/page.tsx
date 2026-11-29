import { Container, PageHeader } from "@/components/portfolio-ui";
import { LeadershipEntry } from "@/features/portfolio/academic-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/leadership");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader label="Organizational experience" title="Leadership" />
      <LeadershipEntry level="h2" />
    </Container>
  );
}
