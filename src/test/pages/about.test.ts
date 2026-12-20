import { afterEach, describe, expect, it, vi } from "vitest";
import * as aboutPage from "../../pages/about.astro";
import { emptyContent, fullContent, useContent } from "../content-fixture";
import { renderPage } from "../render-page";
import { useText } from "../text-mock";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => {
  useContent(fullContent());
  useText({ text: true, cv: true });
});

describe("the About page", () => {
  it("shows the story, the experience list, the publications and the CV", async () => {
    const html = await renderPage(aboutPage, "/about/");

    expect(html).toContain("Fixture text");
    expect(html).toMatch(/01<\/span>\s*Experience and education/);
    expect(html).toMatch(/02<\/span>\s*Publications/);
    expect(html).toContain('href="https://doi.org/10.1000/packings"');
    expect(html).not.toContain("A conference talk");
    expect(html).toContain('href="/cv.pdf"');
    expect(html).toMatch(/<a href="\/about\/"[^>]*aria-current="page"/);
  });

  it("lists a publication with no public copy as plain text", async () => {
    const html = await renderPage(aboutPage, "/about/");

    expect(html).toMatch(/<span>A paper with no public copy<\/span>/);
    expect(html).not.toMatch(/<a\b[^>]*>A paper with no public copy/);
  });

  it("leaves out what doesn't exist yet", async () => {
    useContent(emptyContent());
    useText({ text: false, cv: false });
    const html = await renderPage(aboutPage, "/about/");

    expect(html).not.toContain("Fixture text");
    expect(html).not.toContain("Experience and education");
    expect(html).not.toContain("Publications");
    expect(html).not.toContain("cv.pdf");
  });
});
