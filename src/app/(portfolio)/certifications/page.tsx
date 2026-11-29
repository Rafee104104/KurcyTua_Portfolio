import { Container, PageHeader } from "@/components/portfolio-ui";
import { CertificationsGrid } from "@/features/portfolio/academic-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/certifications");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader
        label="Professional development"
        title="Certifications & Training"
      />
      <CertificationsGrid level="h2" />
    </Container>
  );
}
