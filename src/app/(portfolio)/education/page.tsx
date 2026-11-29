import { Container, PageHeader } from "@/components/portfolio-ui";
import { EducationTimeline } from "@/features/portfolio/academic-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/education");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader
        label="Academic background"
        title="Education"
        description="Graduate and undergraduate study at Shahjalal University of Science and Technology."
      />
      <EducationTimeline level="h2" />
    </Container>
  );
}
