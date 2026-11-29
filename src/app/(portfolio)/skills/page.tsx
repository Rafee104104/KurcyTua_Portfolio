import { Container, PageHeader } from "@/components/portfolio-ui";
import { SkillsGrid } from "@/features/portfolio/academic-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/skills");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader
        label="Technical toolkit"
        title="Technical Skills"
        description="Laboratory techniques, computational tools, and scientific communication."
      />
      <SkillsGrid level="h2" />
    </Container>
  );
}
