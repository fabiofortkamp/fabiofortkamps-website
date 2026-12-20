import { describe, expect, it } from "vitest";
import {
  partitionProjects,
  referencedProjects,
  projectRelations,
  byStatus,
  childrenOf,
  projectLinks,
  projectsOnTopic,
  statusHeading,
  yearSpan,
} from "./projects";

const project = (
  id: string,
  status: "active" | "finished" | "archived",
  { start = "2020-01-01", end = undefined as string | undefined } = {},
) => ({
  id,
  data: {
    status,
    startDate: new Date(start),
    endDate: end === undefined ? undefined : new Date(end),
  },
});

const ids = (projects: { id: string }[]) => projects.map((p) => p.id);

describe("byStatus", () => {
  it("groups Projects as Active, then Finished, then Archived, leaving out empty groups", () => {
    const projects = [
      project("old", "archived", { end: "2019-01-01" }),
      project("now", "active"),
      project("done", "finished", { end: "2024-01-01" }),
    ];

    expect(
      byStatus(projects).map(({ status, projects }) => [status, ids(projects)]),
    ).toEqual([
      ["active", ["now"]],
      ["finished", ["done"]],
      ["archived", ["old"]],
    ]);
    expect(byStatus([project("now", "active")]).map((g) => g.status)).toEqual([
      "active",
    ]);
  });
});

describe("yearSpan", () => {
  it("runs from the start year to the end year", () => {
    expect(
      yearSpan(
        project("p", "finished", { start: "2022-03-01", end: "2025-06-30" }),
      ),
    ).toBe("2022–2025");
  });

  it("runs to now while the Project has no end", () => {
    expect(yearSpan(project("p", "active", { start: "2026-01-10" }))).toBe(
      "2026–now",
    );
  });

  it("is a single year when it starts and ends in the same year", () => {
    expect(
      yearSpan(
        project("p", "finished", { start: "2024-02-01", end: "2024-09-01" }),
      ),
    ).toBe("2024");
  });
});

const linked = (
  id: string,
  { parent, topics = [] }: { parent?: string; topics?: string[] } = {},
) => ({
  id,
  data: {
    parent:
      parent === undefined ? undefined : { collection: "projects", id: parent },
    topics: topics.map((t) => ({ collection: "topics", id: t })),
  },
});

describe("childrenOf", () => {
  it("keeps the Projects whose Parent Project is the given one", () => {
    const projects = [
      linked("postdoc"),
      linked("packgen", { parent: "postdoc" }),
      linked("dotfiles"),
      linked("stlextractor", { parent: "postdoc" }),
    ];

    expect(ids(childrenOf(projects, "postdoc"))).toEqual([
      "packgen",
      "stlextractor",
    ]);
    expect(childrenOf(projects, "dotfiles")).toEqual([]);
  });
});

describe("projectsOnTopic", () => {
  it("keeps the Projects on that Topic", () => {
    const projects = [
      linked("a", { topics: ["magnets"] }),
      linked("b", { topics: ["web"] }),
      linked("c", { topics: ["web", "magnets"] }),
    ];

    expect(ids(projectsOnTopic(projects, "magnets"))).toEqual(["a", "c"]);
  });
});

it("partitions cards and table rows in collection order", () => {
  const [a, b, c, d] = [true, false, true, false].map((featured, id) => ({
    id,
    data: { featured },
  }));
  expect(partitionProjects([a, b, c, d])).toEqual({
    featured: [a, c],
    others: [b, d],
  });
  expect(partitionProjects([])).toEqual({ featured: [], others: [] });
});

it("resolves references once in collection order", () => {
  const projects = [linked("a"), linked("b"), linked("c")];
  expect(
    referencedProjects(projects, [{ id: "c" }, { id: "a" }, { id: "a" }]),
  ).toEqual([projects[0], projects[2]]);
  expect(referencedProjects(projects, [])).toEqual([]);
  expect(referencedProjects([], [])).toEqual([]);
});

it("resolves parents, children and both directions of related links", () => {
  const projects = [linked("a"), linked("b", { parent: "a" }), linked("c")].map(
    (p) => ({
      ...p,
      data: { ...p.data, related: p.id === "a" ? [{ id: "c" }] : [] },
    }),
  );
  const [a, b, c] = projects;
  const relations = projectRelations(projects);
  expect(relations(a)).toEqual({
    parent: undefined,
    children: [b],
    related: [c],
  });
  expect(relations(b).parent).toBe(a);
  expect(relations(c).related).toEqual([a]);
});

describe("statusHeading", () => {
  it("names each Status group", () => {
    expect(statusHeading("active")).toBe("Active");
    expect(statusHeading("finished")).toBe("Finished");
    expect(statusHeading("archived")).toBe("Archived");
  });
});

describe("projectLinks", () => {
  it("lists the links a Project has, as repo, site, docs", () => {
    expect(
      projectLinks({
        docs: "https://docs.example.com",
        repo: "https://github.com/example/repo",
      }),
    ).toEqual([
      { kind: "repo", url: "https://github.com/example/repo" },
      { kind: "docs", url: "https://docs.example.com" },
    ]);
  });

  it("is empty for a Project with no links", () => {
    expect(projectLinks({})).toEqual([]);
  });
});
