import { Container, PageHeader } from "@/components/portfolio-ui";
import { publications } from "@/data/research";
import { PosterCard } from "@/features/research/research-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/publications");

export default function Page() {
  return (
    <Container className="inner-page">
      <PageHeader label="Academic output" title="Conference Posters" />
      {publications.map((poster) => (
        <PosterCard key={poster.id} poster={poster} level="h2" />
      ))}
    </Container>
  );
}
