// The launch Projects from issue #6, read from their Markdown frontmatter.
// The schema and the content rules are checked by the build, through
// `loadContent()`: under Vitest, Astro only reads the content data store that
// `astro dev` writes, so the collections can't be loaded here.
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

const projectsDir = new URL("./projects/", import.meta.url);

/** Each Project's frontmatter, by id (its file name). */
const projects = new Map(
  readdirSync(projectsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const text = readFileSync(new URL(file, projectsDir), "utf-8");
      const frontmatter = text.split(/^---$/m)[1];
      return [file.replace(/\.md$/, ""), parse(frontmatter)];
    }),
);

const launchProjects = [
  { id: "nereid", featured: true, role: "Author" },
  { id: "dtu-postdoc", featured: true, role: "Postdoc researcher" },
  { id: "website", featured: true, role: "Author" },
  { id: "phd", featured: true, role: "PhD researcher" },
  { id: "packgen", parent: "dtu-postdoc", role: "Author" },
  { id: "stlextractor", parent: "dtu-postdoc", role: "Author" },
  {
    id: "magtense",
    parent: "dtu-postdoc",
    role: "Contributor: build system and CI",
  },
  { id: "dotfiles", role: "Author" },
];

describe("the launch Projects", () => {
  it("are exactly the eight from the launch plan", () => {
    expect([...projects.keys()].sort()).toEqual(
      launchProjects.map((project) => project.id).sort(),
    );
  });

  it.each(launchProjects)(
    "give $id its Featured flag, Parent Project and Role",
    ({ id, featured = false, parent, role }) => {
      const project = projects.get(id);
      expect(project?.featured ?? false).toBe(featured);
      expect(project?.parent).toBe(parent);
      expect(project?.role).toBe(role);
    },
  );

  it("list the paper as an Output of My DTU Postdoc", () => {
    expect(projects.get("dtu-postdoc")?.outputs).toContainEqual(
      expect.objectContaining({
        type: "paper",
        url: "https://doi.org/10.1016/j.jmmm.2026.174670",
      }),
    );
  });

  it("list the thesis as an Output of My PhD", () => {
    expect(projects.get("phd")?.outputs).toContainEqual(
      expect.objectContaining({
        type: "thesis",
        title:
          "Integrated Design of the Magnet-Regenerator Assembly for a Magnetic Refrigerator",
      }),
    );
  });
});
