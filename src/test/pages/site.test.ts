import { afterEach, describe, expect, it, vi } from "vitest";
import * as colophonPage from "../../pages/colophon.astro";
import * as notFoundPage from "../../pages/404.astro";
import { GET } from "../../pages/rss.xml";
import { fullContent, useContent } from "../content-fixture";
import { renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => useContent(fullContent()));

describe("the Colophon", () => {
  it("says how the site is built and links its repo", async () => {
    const html = await renderPage(colophonPage, "/colophon/");

    expect(html).toContain("Colophon</h1>");
    expect(html).toContain(
      'href="https://github.com/fabiofortkamp/fabiofortkamps-website"',
    );
    for (const words of [
      "Astro",
      "Vitest",
      "GitHub Actions",
      "Netlify",
      "Claude",
    ]) {
      expect(html).toContain(words);
    }
  });
});

describe("the 404 page", () => {
  it("says the page wasn't found and links home", async () => {
    const html = await renderPage(notFoundPage, "/missing/");

    expect(html).toContain("Page not found</h1>");
    expect(html).toMatch(/<main>[\s\S]*href="\/"[\s\S]*<\/main>/);
  });
});

describe("the RSS feed", () => {
  it("lists the Posts, newest first", async () => {
    const response = await GET({
      site: new URL("https://www.fabiofortkamp.com"),
    } as Parameters<typeof GET>[0]);
    const xml = await response.text();
    const at = (id: string) =>
      xml.indexOf(`<link>https://www.fabiofortkamp.com/writing/${id}/</link>`);

    expect(at("the-look")).toBeGreaterThan(-1);
    expect(at("the-look")).toBeLessThan(at("why-rebuild"));
    expect(at("why-rebuild")).toBeLessThan(at("packing-notes"));
  });
});
