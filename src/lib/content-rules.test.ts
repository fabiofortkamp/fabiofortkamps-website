import { describe, expect, it } from "vitest";
import {
  contentProblems,
  factsFrom,
  relatedProjects,
  type ContentFacts,
  type PostFacts,
  type ProjectFacts,
} from "./content-rules";

const project = (
  id: string,
  facts: Partial<ProjectFacts> = {},
): ProjectFacts => ({
  id,
  status: "active",
  related: [],
  topics: [],
  ...facts,
});

const post = (id: string, facts: Partial<PostFacts> = {}): PostFacts => ({
  id,
  topics: [],
  projects: [],
  ...facts,
});

const content = (facts: Partial<ContentFacts> = {}): ContentFacts => ({
  topics: [],
  projects: [],
  posts: [],
  series: [],
  ...facts,
});

describe("contentProblems", () => {
  it("finds nothing wrong with content that follows every rule", () => {
    const facts = content({
      topics: ["ai"],
      projects: [
        project("postdoc", { status: "finished", endDate: new Date(2026, 0) }),
        project("packgen", { parent: "postdoc", topics: ["ai"] }),
        project("nereid", { related: ["website"] }),
        project("website"),
      ],
      series: [{ id: "building", projects: ["website"] }],
      posts: [
        post("one", { series: "building", position: 1, projects: ["website"] }),
        post("two", { series: "building", position: 2, topics: ["ai"] }),
      ],
    });

    expect(contentProblems(facts)).toEqual([]);
  });

  it("reports a reference to something that doesn't exist", () => {
    const facts = content({
      projects: [
        project("packgen", { parent: "postdoc", related: ["ghost"] }),
        project("nereid", { topics: ["no-such-topic"] }),
      ],
      series: [{ id: "building", projects: ["missing-project"] }],
      posts: [
        post("one", {
          topics: ["typo"],
          projects: ["vanished"],
          series: "no-series",
          position: 1,
        }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Project "packgen": parent "postdoc" is not a Project',
      'Project "packgen": related "ghost" is not a Project',
      'Project "nereid": Topic "no-such-topic" is not a Topic',
      'Post "one": Topic "typo" is not a Topic',
      'Post "one": Project "vanished" is not a Project',
      'Post "one": Series "no-series" is not a Series',
      'Series "building": Project "missing-project" is not a Project',
    ]);
  });

  it("reports a parent loop once, at any depth", () => {
    const facts = content({
      projects: [
        project("a", { parent: "b" }),
        project("b", { parent: "c" }),
        project("c", { parent: "a" }),
        project("d", { parent: "a" }),
        project("self", { parent: "self" }),
        project("x", { parent: "y" }),
        project("y", { parent: "x" }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      "Parent loop: a → b → c → a",
      "Parent loop: self → self",
      "Parent loop: x → y → x",
    ]);
  });

  it("reports a pair linked as both parent and related, from either side", () => {
    const facts = content({
      projects: [
        project("postdoc"),
        // Declared on the child.
        project("packgen", { parent: "postdoc", related: ["postdoc"] }),
        // Declared on the parent.
        project("stlextractor", { related: ["magtense"] }),
        project("magtense", { parent: "stlextractor" }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Projects "packgen" and "postdoc" are linked as both parent and related',
      'Projects "magtense" and "stlextractor" are linked as both parent and related',
    ]);
  });

  it("reports a related link declared more than once, or to itself", () => {
    const facts = content({
      projects: [
        project("nereid", { related: ["website"] }),
        project("website", { related: ["nereid"] }),
        project("dotfiles", { related: ["website", "website"] }),
        project("loner", { related: ["loner"] }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Projects "nereid" and "website" are related more than once: declare it on one of them',
      'Projects "dotfiles" and "website" are related more than once: declare it on one of them',
      'Project "loner" is related to itself',
    ]);
  });

  it("reports two Posts at the same position in a Series", () => {
    const facts = content({
      series: [
        { id: "building", projects: [] },
        { id: "other", projects: [] },
      ],
      posts: [
        post("why", { series: "building", position: 1 }),
        post("how", { series: "building", position: 1 }),
        post("intro", { series: "other", position: 1 }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Posts "why" and "how" are both part 1 of Series "building"',
    ]);
  });

  it("reports a Post with a Series but no position, or the other way round", () => {
    const facts = content({
      series: [{ id: "building", projects: [] }],
      posts: [
        post("unplaced", { series: "building" }),
        post("stray", { position: 2 }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Post "unplaced" is in Series "building" but has no position',
      'Post "stray" has a position but no Series',
    ]);
  });

  it("reports a Project that isn't active and has no end date", () => {
    const facts = content({
      projects: [
        project("phd", { status: "finished" }),
        project("old-tool", { status: "archived" }),
        project("nereid", { status: "active" }),
        project("done", { status: "finished", endDate: new Date(2019, 5) }),
      ],
    });

    expect(contentProblems(facts)).toEqual([
      'Project "phd" is finished but has no end date',
      'Project "old-tool" is archived but has no end date',
    ]);
  });
});

describe("relatedProjects", () => {
  it("shows a related link on both Projects, whichever one declares it", () => {
    const projects = [
      project("nereid", { related: ["website"] }),
      project("website"),
      project("dotfiles", { related: ["website"] }),
    ];

    expect(relatedProjects(projects, "website")).toEqual([
      "nereid",
      "dotfiles",
    ]);
    expect(relatedProjects(projects, "nereid")).toEqual(["website"]);
    expect(relatedProjects(projects, "dotfiles")).toEqual(["website"]);
  });
});

describe("factsFrom", () => {
  const ref = (collection: string, id: string) => ({ collection, id });

  it("turns collection entries into facts that name everything by id", () => {
    const end = new Date(2026, 5);
    const entries = {
      topics: [{ id: "ai" }],
      projects: [
        {
          id: "packgen",
          data: {
            title: "packgen",
            status: "finished" as const,
            endDate: end,
            parent: ref("projects", "postdoc"),
            related: [ref("projects", "magtense")],
            topics: [ref("topics", "ai")],
          },
        },
        {
          id: "postdoc",
          data: { status: "active" as const, related: [], topics: [] },
        },
      ],
      posts: [
        {
          id: "why",
          data: {
            title: "Why",
            topics: [ref("topics", "ai")],
            projects: [ref("projects", "packgen")],
            series: ref("series", "building"),
            position: 1,
          },
        },
      ],
      series: [
        { id: "building", data: { projects: [ref("projects", "postdoc")] } },
      ],
    };

    expect(factsFrom(entries)).toEqual({
      topics: ["ai"],
      projects: [
        {
          id: "packgen",
          status: "finished",
          endDate: end,
          parent: "postdoc",
          related: ["magtense"],
          topics: ["ai"],
        },
        {
          id: "postdoc",
          status: "active",
          endDate: undefined,
          parent: undefined,
          related: [],
          topics: [],
        },
      ],
      posts: [
        {
          id: "why",
          topics: ["ai"],
          projects: ["packgen"],
          series: "building",
          position: 1,
        },
      ],
      series: [{ id: "building", projects: ["postdoc"] }],
    });
  });
});
