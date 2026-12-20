import { afterEach, describe, expect, it, vi } from "vitest";
import * as seriesPage from "../../pages/series/[slug].astro";
import * as topicPage from "../../pages/topics/[slug].astro";
import { fullContent, useContent } from "../content-fixture";
import { builtParams, renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => useContent(fullContent()));

describe("a Series' page", () => {
  it("is built only for a Series with Posts", async () => {
    const content = fullContent();
    content.series.push({
      ...content.series[0],
      id: "empty",
      data: { ...content.series[0].data, title: "Empty" },
    });
    useContent(content);

    expect((await builtParams(seriesPage)).map((p) => p.slug)).toEqual([
      "building",
    ]);
  });

  it("lists all its parts in order, with its description and Projects", async () => {
    const html = await renderPage(seriesPage, "/series/building/", {
      slug: "building",
    });
    const at = (id: string) => html.indexOf(`href="/writing/${id}/"`);

    expect(html).toContain("Building this website</h1>");
    expect(html).toContain("How the site was planned and built.");
    expect(at("why-rebuild")).toBeGreaterThan(-1);
    expect(at("why-rebuild")).toBeLessThan(at("the-look"));
    expect(at("packing-notes")).toBe(-1);
    expect(html).toContain('href="/projects/website/"');
  });
});

describe("a Topic's page", () => {
  it("is built only for the Topics something is on", async () => {
    expect((await builtParams(topicPage)).map((p) => p.slug)).toEqual([
      "magnetism",
      "web",
    ]);
  });

  it("lists the Projects and Posts on that Topic", async () => {
    const html = await renderPage(topicPage, "/topics/web/", { slug: "web" });

    expect(html).toContain("Web development</h1>");
    expect(html).toMatch(/01<\/span>\s*Projects/);
    expect(html).toContain('href="/projects/nereid/"');
    expect(html).toContain('href="/projects/website/"');
    expect(html).not.toContain('href="/projects/postdoc/"');
    expect(html).toMatch(/02<\/span>\s*Writing/);
    expect(html).toContain('href="/writing/the-look/"');
    expect(html).not.toContain('href="/writing/packing-notes/"');
  });

  it("leaves out an empty section", async () => {
    const content = fullContent();
    content.projects = content.projects.map((p) => ({
      ...p,
      data: { ...p.data, topics: [] },
    }));
    useContent(content);
    const html = await renderPage(topicPage, "/topics/web/", { slug: "web" });

    expect(html).not.toMatch(/<\/span>\s*Projects/);
    expect(html).toMatch(/01<\/span>\s*Writing/);
  });
});
