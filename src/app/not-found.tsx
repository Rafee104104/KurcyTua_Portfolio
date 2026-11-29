import Link from "next/link";
import { Container, PageHeader } from "@/components/portfolio-ui";

export default function NotFound() {
  return (
    <main>
      <Container className="inner-page">
        <PageHeader
          label="404"
          title="Page not found"
          description="The page may have moved or the address may be incorrect."
        />
        <Link className="button button-primary" href="/">
          Return to the portfolio
        </Link>
      </Container>
    </main>
  );
}
