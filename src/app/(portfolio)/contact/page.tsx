import { Container, PageHeader } from "@/components/portfolio-ui";
import { ContactSection } from "@/features/contact/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader
        label="Get in touch"
        title="Contact"
        description="For research collaborations, biotechnology roles, and academic opportunities."
      />
      <ContactSection />
    </Container>
  );
}
