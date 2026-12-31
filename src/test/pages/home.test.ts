import { afterEach, describe, expect, it, vi } from "vitest";
import * as home from "../../pages/index.astro";
import { emptyContent, fullContent, useContent } from "../content-fixture";
import { renderPage } from "../render-page";
import { useText } from "../text-mock";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => {
  useContent(fullContent());
  useText({ text: true, cv: true });
});

describe("the home page", () => {
  it("shows the pitch, the Featured Projects and the latest Posts", async () => {
    const html = await renderPage(home, "/");

    expect(html).toContain("Fixture text");
    expect(html).toMatch(/01<\/span>\s*Featured projects/);
    expect(html).toContain('href="/projects/postdoc/"');
    expect(html).toContain('href="/projects/nereid/"');
    expect(html).toMatch(/02<\/span>\s*Latest writing/);
    expect(html).toContain('href="/writing/the-look/"');
    expect(html).toContain("Building this website · part 2");
  });

  it("styles the pitch as running Markdown", async () => {
    const html = await renderPage(home, "/");
    const pitch = [...html.matchAll(/class="([^"]*)"/g)]
      .map(([, names]) => names.split(/\s+/))
      .find((names) => names.includes("pitch"));

    expect(pitch).toContain("article-body");
  });

  it("lists the Projects that aren't featured in a table", async () => {
    const html = await renderPage(home, "/");
    const table = html.slice(html.indexOf("<table"), html.indexOf("</table>"));

    expect(table).toContain('href="/projects/packgen/"');
    expect(table).not.toContain('href="/projects/postdoc/"');
  });

  it("marks Home as the current page in the top menu", async () => {
    const html = await renderPage(home, "/");

    expect(html).toMatch(/<a href="\/"[^>]*aria-current="page"/);
    for (const href of ["/projects/", "/writing/", "/about/"]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("links the profiles, the feed and the colophon, and hides the email address", async () => {
    const html = await renderPage(home, "/");

    expect(html).toContain('href="https://github.com/fabiofortkamp"');
    expect(html).toContain('href="https://www.linkedin.com/in/fpfortkamp"');
    expect(html).toContain('href="https://orcid.org/0000-0002-3161-7201"');
    expect(html).toContain('href="/rss.xml"');
    expect(html).toContain('href="/colophon/"');
    expect(html).toContain('data-email-user="fabio"');
    expect(html).not.toContain("fabio@");
  });

  it("hides the sections and menu entries that would be empty", async () => {
    useContent(emptyContent());
    useText({ text: false, cv: false });
    const html = await renderPage(home, "/");

    expect(html).not.toContain("Featured projects");
    expect(html).not.toContain("Latest writing");
    expect(html).not.toContain("Fixture text");
    for (const href of [
      "/projects/",
      "/writing/",
      "/about/",
      "/rss.xml",
      "/colophon/",
    ]) {
      expect(html).not.toContain(`href="${href}"`);
    }
  });
});

it("labels an unfeatured-only table as Projects", async () => {
  const content = fullContent();
  for (const project of content.projects) project.data.featured = false;
  useContent(content);
  const html = await renderPage(home, "/");
  expect(html).toMatch(/01<\/span>\s*Projects/);
  expect(html).not.toContain("Featured projects");
  expect(html).not.toContain("more projects");
  expect(html).toContain('href="/projects/packgen/"');
  expect(html).toMatch(/02<\/span>\s*Latest writing/);
});

it("shows only cards when all projects are featured", async () => {
  const content = fullContent();
  for (const project of content.projects) project.data.featured = true;
  useContent(content);
  const html = await renderPage(home, "/");
  expect(html).toContain("Featured projects");
  expect(html).toContain('href="/projects/packgen/"');
  expect(html).not.toContain("<table");
});
