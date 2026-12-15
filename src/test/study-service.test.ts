import { describe, expect, it } from "vitest";
import {
  demoStudies,
  filterStudies,
  formatStudy,
  getStudySupport,
  upsertStudy,
} from "@/services/studyService";
describe("study library rules", () => {
  it("searches by biblical reference", () => {
    expect(filterStudies(demoStudies, "Marcos 10")).toHaveLength(1);
  });
  it("searches by tags without accents", () => {
    expect(filterStudies(demoStudies, "recomeco")).toHaveLength(1);
  });
  it("searches the personal notes", () => {
    expect(filterStudies(demoStudies, "condição")).toHaveLength(1);
  });
  it("filters a custom notebook", () => {
    expect(filterStudies(demoStudies, "", "Cartas de Paulo")).toHaveLength(1);
  });
  it("updates a saved study without duplicates", () => {
    const updated = { ...demoStudies[0]!, notes: "Nova reflexão" };
    const result = upsertStudy(demoStudies, updated);
    expect(result).toHaveLength(3);
    expect(result[0]?.notes).toBe("Nova reflexão");
  });
  it("formats reference, notes, notebook and tags for sharing", () => {
    const shared = formatStudy(demoStudies[0]!);
    expect(shared).toContain("Marcos 10:46–52");
    expect(shared).toContain(demoStudies[0]!.notes);
    expect(shared).toContain("Meu caminho de fé");
    expect(shared).toContain("#fé");
  });
  it("offers passage-specific support with original terms and reflection", () => {
    for (const id of ["marcos", "efesios", "salmos"]) {
      const support = getStudySupport(id);
      expect(support.words.length).toBeGreaterThan(0);
      expect(support.question).toMatch(/\?$/);
      expect(support.points.length).toBeGreaterThan(0);
    }
    expect(getStudySupport("efesios").synthesis).toContain("salvação");
  });
});
