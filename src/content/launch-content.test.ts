// The launch Projects from issue #6, plus My Master's and My UFSC Postdoc,
// read from their Markdown frontmatter.
// The schema and the content rules are checked by the build, through
// `loadContent()`: under Vitest, Astro only reads the content data store that
// `astro dev` writes, so the collections can't be loaded here.
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
  { id: "masters", role: "Master's researcher" },
  { id: "ufsc-postdoc", role: "Postdoc researcher" },
];

/** Each paper with a DOI, as an Output of the Project it came from. */
const papers = [
  { project: "masters", doi: "10.1016/j.ijrefrig.2015.01.015" },
  { project: "phd", doi: "10.18462/iir.thermag.2016.0125" },
  { project: "phd", doi: "10.1016/j.jmmm.2017.07.072" },
  { project: "phd", doi: "10.1016/j.ijrefrig.2018.04.019" },
  { project: "phd", doi: "10.18462/iir.thermag.2018.0028" },
  { project: "phd", doi: "10.1016/j.applthermaleng.2019.114467" },
  { project: "ufsc-postdoc", doi: "10.1007/s40430-020-02453-9" },
  { project: "ufsc-postdoc", doi: "10.1016/j.jmmm.2023.170429" },
  { project: "dtu-postdoc", doi: "10.1016/j.jmmm.2026.174670" },
];

describe("the launch Projects", () => {
  it("are the eight from the launch plan, plus My Master's and My UFSC Postdoc", () => {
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

  it.each(papers)(
    "list the paper $doi as an Output of $project",
    ({ project, doi }) => {
      expect(projects.get(project)?.outputs).toContainEqual(
        expect.objectContaining({
          type: "paper",
          url: `https://doi.org/${doi}`,
        }),
      );
    },
  );

  it("list each paper with a DOI once", () => {
    const urls = [...projects.values()].flatMap((project) =>
      (project.outputs ?? [])
        .map((output: { url?: string }) => output.url)
        .filter(Boolean),
    );
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("serve the Master's dissertation from the site", () => {
    expect(projects.get("masters")?.outputs).toContainEqual(
      expect.objectContaining({
        type: "thesis",
        url: "/theses/masters-dissertation.pdf",
      }),
    );
  });

  it("serve every Output given as a site path from public/", () => {
    const paths = [...projects.values()]
      .flatMap((project) => project.outputs ?? [])
      .map((output: { url?: string }) => output.url)
      .filter((url?: string) => url?.startsWith("/"));
    for (const path of paths) {
      expect(existsSync(new URL(`../../public${path}`, import.meta.url))).toBe(
        true,
      );
    }
  });

  it("list the Purdue paper, which has no public copy, without a URL", () => {
    expect(projects.get("masters")?.outputs).toContainEqual({
      type: "paper",
      title:
        "An experimental study of refrigerant desorption from a refrigerant-oil mixture subjected to rapid depressurization",
      date: "2012-07",
    });
  });

  it("ship the CV, which the About page links", () => {
    expect(existsSync(new URL("../../public/cv.pdf", import.meta.url))).toBe(
      true,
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
