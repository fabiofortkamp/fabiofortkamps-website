import { describe, expect, it } from "vitest";
import {
  isoDay,
  newestFirst,
  postsAboutProject,
  postsOnTopic,
  partsOf,
  seriesNeighbours,
  seriesOf,
  topicsOf,
  visiblePosts,
} from "./posts";

const post = (
  id: string,
  date: string,
  { topics = [] as string[], draft = false } = {},
) => ({
  id,
  data: {
    date: new Date(date),
    topics: topics.map((topic) => ({ collection: "topics", id: topic })),
    draft,
  },
});

const ids = (posts: { id: string }[]) => posts.map((p) => p.id);

describe("newestFirst", () => {
  it("puts the most recent Post first", () => {
    const posts = [
      post("middle", "2024-03-01"),
      post("oldest", "2022-07-01"),
      post("newest", "2025-01-15"),
    ];

    expect(ids(newestFirst(posts))).toEqual(["newest", "middle", "oldest"]);
  });
});

describe("visiblePosts", () => {
  const posts = [
    post("published", "2024-01-01"),
    post("draft", "2024-02-01", { draft: true }),
  ];

  it("leaves drafts out of production builds", () => {
    expect(ids(visiblePosts(posts, { includeDrafts: false }))).toEqual([
      "published",
    ]);
  });

  it("shows drafts in development", () => {
    expect(ids(visiblePosts(posts, { includeDrafts: true }))).toEqual([
      "published",
      "draft",
    ]);
  });
});

describe("topicsOf", () => {
  it("keeps the Topics the Posts are on, in the Topic list's order", () => {
    const topics = [{ id: "python" }, { id: "unused" }, { id: "astro" }];
    const posts = [
      post("a", "2024-01-01", { topics: ["astro", "writing"] }),
      post("b", "2024-02-01", { topics: ["python"] }),
    ];

    expect(ids(topicsOf(topics, posts))).toEqual(["python", "astro"]);
  });
});

describe("postsOnTopic", () => {
  it("keeps only the Posts on that Topic", () => {
    const posts = [
      post("a", "2024-01-01", { topics: ["astro"] }),
      post("b", "2024-02-01", { topics: ["python"] }),
      post("c", "2024-03-01", { topics: ["python", "astro"] }),
    ];

    expect(ids(postsOnTopic(posts, "astro"))).toEqual(["a", "c"]);
  });
});

describe("isoDay", () => {
  it("writes a date as year-month-day", () => {
    expect(isoDay(new Date("2025-03-07"))).toBe("2025-03-07");
  });
});

describe("postsAboutProject", () => {
  it("keeps the Posts about that Project", () => {
    const about = (id: string, projects: string[]) => ({
      id,
      data: {
        projects: projects.map((p) => ({ collection: "projects", id: p })),
      },
    });
    const posts = [
      about("a", ["nereid"]),
      about("b", []),
      about("c", ["website", "nereid"]),
    ];

    expect(ids(postsAboutProject(posts, "nereid"))).toEqual(["a", "c"]);
  });
});

const part = (id: string, series?: string, position?: number) => ({
  id,
  data: {
    series:
      series === undefined ? undefined : { collection: "series", id: series },
    position,
  },
});

describe("partsOf", () => {
  it("keeps the Series' Posts, in position order", () => {
    const posts = [
      part("third", "build", 3),
      part("other", "elsewhere", 1),
      part("first", "build", 1),
      part("loose"),
      part("second", "build", 2),
    ];

    expect(ids(partsOf(posts, "build"))).toEqual(["first", "second", "third"]);
  });
});

describe("seriesNeighbours", () => {
  const posts = [
    part("one", "s", 1),
    part("two", "s", 2),
    part("four", "s", 4),
  ];

  it("finds the parts before and after a Post, skipping gaps", () => {
    const { previous, next } = seriesNeighbours(posts, "two");
    expect(previous?.id).toBe("one");
    expect(next?.id).toBe("four");
  });

  it("has no previous part for the first and no next part for the last", () => {
    expect(seriesNeighbours(posts, "one").previous).toBeUndefined();
    expect(seriesNeighbours(posts, "four").next).toBeUndefined();
  });

  it("has neither for a Post outside any Series", () => {
    expect(seriesNeighbours([...posts, part("loose")], "loose")).toEqual({});
  });
});

describe("seriesOf", () => {
  const series = [{ id: "building-this-site" }, { id: "packing" }];

  it("finds the Series a Post is part of", () => {
    expect(seriesOf(series, part("a", "packing", 1))).toEqual({
      id: "packing",
    });
  });

  it("is undefined for a Post in no Series", () => {
    expect(seriesOf(series, part("a"))).toBeUndefined();
  });
});
