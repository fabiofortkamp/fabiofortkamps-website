import { afterEach, describe, expect, it, vi } from "vitest";
import { emptyContent, fullContent, useContent } from "../test/content-fixture";
import { useText } from "../test/text-mock";
import {
  aboutHasContent,
  colophonHasContent,
  colophonPaths,
  siteSections,
} from "./site";

vi.mock("astro:content", () => import("../test/astro-content-mock"));
vi.mock("./text", () => import("../test/text-mock"));

const paper = {
  type: "paper" as const,
  title: "A paper",
  date: new Date("2024-01-01"),
  url: "https://doi.org/10.1000/1",
};
const projectWith = (outputs: (typeof paper)[]) => ({
  id: "postdoc",
  data: { outputs },
});

afterEach(() => {
  useContent(fullContent());
  useText({ text: true, cv: true });
});

describe("aboutHasContent", () => {
  it("is false with no text, no CV and no Publications", () => {
    useText({ text: false, cv: false });

    expect(aboutHasContent([projectWith([])])).toBe(false);
  });

  it("is true with the text files alone", () => {
    useText({ text: true, cv: false });

    expect(aboutHasContent([])).toBe(true);
  });

  it("is true with the CV alone", () => {
    useText({ text: false, cv: true });

    expect(aboutHasContent([])).toBe(true);
  });

  it("is true with a Publication alone", () => {
    useText({ text: false, cv: false });

    expect(aboutHasContent([projectWith([paper])])).toBe(true);
  });
});

describe("siteSections", () => {
  it("shows every menu page when there is content", async () => {
    expect(await siteSections()).toEqual({
      projects: true,
      writing: true,
      about: true,
    });
  });

  it("hides every menu page when there is nothing to show", async () => {
    useContent(emptyContent());
    useText({ text: false, cv: false });

    expect(await siteSections()).toEqual({
      projects: false,
      writing: false,
      about: false,
    });
  });
});

describe("colophonHasContent", () => {
  it("is true once src/text/colophon.md exists", () => {
    expect(colophonHasContent()).toBe(true);
  });

  it("is false until then", () => {
    useText({ text: false, cv: false });

    expect(colophonHasContent()).toBe(false);
  });
});

describe("colophonPaths", () => {
  it("builds /colophon/ once src/text/colophon.md exists", () => {
    expect(colophonPaths()).toEqual([
      { params: { colophon: "colophon" }, props: {} },
    ]);
  });

  it("builds nothing until then", () => {
    useText({ text: false, cv: false });

    expect(colophonPaths()).toEqual([]);
  });
});
