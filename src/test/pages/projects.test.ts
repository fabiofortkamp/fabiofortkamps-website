import { afterEach, describe, expect, it, vi } from "vitest";
import * as projectsPage from "../../pages/projects/index.astro";
import * as projectPage from "../../pages/projects/[slug].astro";
import { fullContent, useContent } from "../content-fixture";
import { builtParams, renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => useContent(fullContent()));

const sectionOf = (html: string, id: string) => {
  const start = html.indexOf(`id="${id}"`);
  expect(start, `section ${id}`).toBeGreaterThan(-1);
  const end = html.indexOf("</section>", start);
  return html.slice(start, end);
};

describe("the Projects page", () => {
  it("lists every Project: Active, then Finished, then Archived", async () => {
    const html = await renderPage(projectsPage, "/projects/");
    const at = (id: string) => html.indexOf(`href="/projects/${id}/"`);

    expect(html).toMatch(/01<\/span>\s*Active/);
    expect(html).toMatch(/02<\/span>\s*Finished/);
    expect(html).toMatch(/03<\/span>\s*Archived/);
    expect(at("nereid")).toBeLessThan(at("postdoc"));
    expect(at("postdoc")).toBeLessThan(at("old-tool"));
    expect(sectionOf(html, "finished")).toContain('href="/projects/packgen/"');
    expect(html).toContain("Nereid in one sentence.");
    expect(html).toMatch(/<a href="\/projects\/"[^>]*aria-current="page"/);
  });

  it("leaves out a Status no Project has", async () => {
    const content = fullContent();
    content.projects = content.projects.filter(
      (p) => p.data.status === "active",
    );
    content.posts = [];
    content.series = [];
    useContent(content);
    const html = await renderPage(projectsPage, "/projects/");

    expect(html).not.toContain("Finished");
    expect(html).not.toContain("Archived");
  });
});

describe("a Project's page", () => {
  it("is built for every Project", async () => {
    expect((await builtParams(projectPage)).map((p) => p.slug)).toEqual([
      "postdoc",
      "packgen",
      "nereid",
      "website",
      "old-tool",
    ]);
  });

  it("shows the summary, its spec, its body and its Outputs", async () => {
    const html = await renderPage(projectPage, "/projects/postdoc/", {
      slug: "postdoc",
    });

    expect(html).toContain("My DTU Postdoc</h1>");
    expect(html).toContain("My DTU Postdoc in one sentence.");
    expect(html).toMatch(/<dt>role<\/dt>\s*<dd>Author<\/dd>/);
    expect(html).toMatch(/<dt>dates<\/dt>\s*<dd>2022-01-01 – 2025-06-30<\/dd>/);
    expect(html).toMatch(/<dt>stack<\/dt>\s*<dd>Python · MATLAB<\/dd>/);
    expect(html).toContain("finished");
    expect(html).toContain("Fixture body");
    expect(html).toMatch(
      /class="prose article-body[^"]*">\s*<p>Fixture body<\/p>\s*<figure>.*?<\/figure>\s*<table>/s,
    );
    const outputs = sectionOf(html, "outputs");
    expect(outputs).toContain('href="https://doi.org/10.1000/packings"');
    expect(outputs).toContain("A conference talk");
  });

  it("lists an Output with no public copy as plain text", async () => {
    const html = await renderPage(projectPage, "/projects/postdoc/", {
      slug: "postdoc",
    });

    const outputs = sectionOf(html, "outputs");
    expect(outputs).toMatch(/<span>A paper with no public copy<\/span>/);
    expect(outputs).not.toMatch(/<a\b[^>]*>A paper with no public copy/);
  });

  it("links its child Projects, its Topics and the Posts about it", async () => {
    const html = await renderPage(projectPage, "/projects/postdoc/", {
      slug: "postdoc",
    });

    expect(sectionOf(html, "child-projects")).toContain(
      'href="/projects/packgen/"',
    );
    expect(sectionOf(html, "topics")).toContain('href="/topics/magnetism/"');
    expect(sectionOf(html, "writing-about-this")).toContain(
      'href="/writing/packing-notes/"',
    );
    expect(html).toContain("Writing about this");
  });

  it("links its Parent Project and its links", async () => {
    const html = await renderPage(projectPage, "/projects/packgen/", {
      slug: "packgen",
    });

    expect(html).toMatch(
      /<dt>part of<\/dt>\s*<dd><a href="\/projects\/postdoc\/">My DTU Postdoc<\/a><\/dd>/,
    );
    expect(html).toMatch(
      /<dt>repo<\/dt>\s*<dd><a href="https:\/\/github.com\/example\/packgen">/,
    );
  });

  it("shows a related link on both Projects", async () => {
    const nereid = await renderPage(projectPage, "/projects/nereid/", {
      slug: "nereid",
    });
    const website = await renderPage(projectPage, "/projects/website/", {
      slug: "website",
    });

    expect(sectionOf(nereid, "related-projects")).toContain(
      'href="/projects/website/"',
    );
    expect(sectionOf(website, "related-projects")).toContain(
      'href="/projects/nereid/"',
    );
  });

  it("leaves out the sections that would be empty", async () => {
    const html = await renderPage(projectPage, "/projects/old-tool/", {
      slug: "old-tool",
    });

    for (const heading of [
      "Outputs",
      "Child projects",
      "Related projects",
      "Topics",
      "Writing about this",
    ]) {
      expect(html).not.toContain(heading);
    }
    expect(html).not.toContain("part of");
  });
});
