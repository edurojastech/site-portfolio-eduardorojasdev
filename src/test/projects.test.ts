import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";

describe("Recent portfolio projects", () => {
  it("starts with Atende IA and keeps the Decoding projects out", () => {
    expect(projects[0].live).toBe("https://atendimento-com-ia.netlify.app/");
    expect(projects.some((project) => /decoding/i.test(project.title + project.live))).toBe(false);
  });
});
