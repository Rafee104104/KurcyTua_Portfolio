import { describe, expect, it } from "vitest";
import { certifications, education, labTechniques } from "@/data/academics";
import {
  findResearch,
  posterReference,
  publications,
  research,
} from "@/data/research";

describe("portfolio data", () => {
  it("associates degrees, research and posters by stable identifiers", () => {
    expect(new Set(research.map(({ slug }) => slug)).size).toBe(
      research.length,
    );
    expect(findResearch(education[0].researchSlug ?? "")?.category).toBe(
      "M.Sc. thesis",
    );
    const poster = publications[0];
    const project = findResearch(poster.researchSlug);
    expect(project?.posterId).toBe(poster.id);
    expect(project && posterReference(poster, project)).toContain(
      "Conference poster AFL-PP112",
    );
    expect(labTechniques).toHaveLength(8);
  });

  it("uses the conference name while the credential category is being confirmed", () => {
    expect(
      certifications.find(({ id }) => id === "life-science-2025")?.title,
    ).toBe("International Conference on Life Science 2025");
  });
});
