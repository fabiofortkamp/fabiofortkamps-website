import { describe, expect, it } from "vitest";
import { allTags, newestFirst, taggedWith } from "./posts";

const post = (title: string, pubDate: string, tags: string[] = []) => ({
  url: `/posts/${title}/`,
  frontmatter: { title, pubDate, tags },
});

describe("newestFirst", () => {
  it("puts the most recent Post first", () => {
    const posts = [
      post("middle", "2024-03-01"),
      post("oldest", "2022-07-01"),
      post("newest", "2025-01-15"),
    ];

    expect(newestFirst(posts).map((p) => p.frontmatter.title)).toEqual([
      "newest",
      "middle",
      "oldest",
    ]);
  });
});

describe("allTags", () => {
  it("lists each tag once, in the order it first appears", () => {
    const posts = [
      post("a", "2024-01-01", ["astro", "blogging"]),
      post("b", "2024-02-01", ["blogging", "python"]),
    ];

    expect(allTags(posts)).toEqual(["astro", "blogging", "python"]);
  });
});

describe("taggedWith", () => {
  it("keeps only the Posts with that tag", () => {
    const posts = [
      post("a", "2024-01-01", ["astro"]),
      post("b", "2024-02-01", ["python"]),
      post("c", "2024-03-01", ["python", "astro"]),
    ];

    expect(taggedWith(posts, "astro").map((p) => p.frontmatter.title)).toEqual([
      "a",
      "c",
    ]);
  });
});
