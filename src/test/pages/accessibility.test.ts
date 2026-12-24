import { describe, expect, it, vi } from "vitest";
import * as home from "../../pages/index.astro";
import * as postPage from "../../pages/writing/[slug].astro";
import { renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

describe("keyboard navigation", () => {
  it("can skip the header, straight to the page's heading", async () => {
    const html = await renderPage(home, "/");
    const firstLink = html
      .slice(html.indexOf("<body"))
      .match(/<a\b[^>]*>/)?.[0];

    expect(firstLink).toContain('href="#main-content"');
    expect(html).toMatch(/<h1\b[^>]*id="main-content"/);
  });
});

describe("links inside running text", () => {
  it("don't rely on colour alone in a Post's Series line", async () => {
    const html = await renderPage(postPage, "/writing/the-look/", {
      slug: "the-look",
    });

    expect(html).toMatch(/<p class="[^"]*\bprose\b[^"]*">\s*Part 2 of/);
  });
});
