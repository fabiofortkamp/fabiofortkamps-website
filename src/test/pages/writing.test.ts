import { afterEach, describe, expect, it, vi } from "vitest";
import * as writingPage from "../../pages/writing/index.astro";
import * as postPage from "../../pages/writing/[slug].astro";
import { fullContent, useContent } from "../content-fixture";
import { builtParams, renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => useContent(fullContent()));

describe("the Writing page", () => {
  it("lists every Post, newest first, as a dated log", async () => {
    const html = await renderPage(writingPage, "/writing/");
    const at = (id: string) => html.indexOf(`href="/writing/${id}/"`);

    expect(at("the-look")).toBeGreaterThan(-1);
    expect(at("the-look")).toBeLessThan(at("why-rebuild"));
    expect(at("why-rebuild")).toBeLessThan(at("packing-notes"));
    expect(html).toContain('<time datetime="2025-03-07">2025-03-07</time>');
    expect(html).toMatch(/<a href="\/writing\/"[^>]*aria-current="page"/);
  });
});

describe("a Post's page", () => {
  it("is built for every Post", async () => {
    expect((await builtParams(postPage)).map((p) => p.slug).sort()).toEqual([
      "packing-notes",
      "the-look",
      "why-rebuild",
    ]);
  });

  it("shows the Post with its date, Projects and Topics", async () => {
    const html = await renderPage(postPage, "/writing/packing-notes/", {
      slug: "packing-notes",
    });

    expect(html).toContain("Notes on packing particles</h1>");
    expect(html).toContain("What Notes on packing particles is about.");
    expect(html).toContain('<time datetime="2025-03-07">');
    expect(html).toContain("Fixture body");
    expect(html).toMatch(
      /class="prose article-body[^"]*">\s*<p>Fixture body<\/p>\s*<figure>.*?<\/figure>\s*<table>/s,
    );
    expect(html).toContain('href="/projects/postdoc/"');
    expect(html).toContain('href="/topics/magnetism/"');
    expect(html).not.toContain("Part ");
  });

  it("names its place in a Series and links the parts around it", async () => {
    const first = await renderPage(postPage, "/writing/why-rebuild/", {
      slug: "why-rebuild",
    });
    const second = await renderPage(postPage, "/writing/the-look/", {
      slug: "the-look",
    });

    expect(first).toMatch(
      /Part 1 of <a href="\/series\/building\/">Building this website<\/a>/,
    );
    expect(first).toMatch(/<a href="\/writing\/the-look\/" rel="next">/);
    expect(first).not.toContain('rel="prev"');
    expect(second).toMatch(/<a href="\/writing\/why-rebuild\/" rel="prev">/);
    expect(second).not.toContain('rel="next"');
  });
});

it.each(["absent", "draft"])(
  "omits Series navigation when the other part is %s",
  async (state) => {
    const content = fullContent();
    if (state === "draft") content.posts[1].data.draft = true;
    else content.posts.splice(1, 1);
    useContent(content);
    if (state === "draft") vi.stubEnv("DEV", false);
    try {
      const html = await renderPage(postPage, "/writing/why-rebuild/", {
        slug: "why-rebuild",
      });
      expect(html).toContain('Part 1 of <a href="/series/building/">');
      expect(html).not.toContain('aria-label="Series"');
    } finally {
      vi.unstubAllEnvs();
    }
  },
);
