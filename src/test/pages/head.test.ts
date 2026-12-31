import { afterEach, describe, expect, it, vi } from "vitest";
import * as notFoundPage from "../../pages/404.astro";
import * as colophonPage from "../../pages/[colophon].astro";
import * as aboutPage from "../../pages/about.astro";
import * as home from "../../pages/index.astro";
import * as projectPage from "../../pages/projects/[slug].astro";
import * as projectsPage from "../../pages/projects/index.astro";
import * as seriesPage from "../../pages/series/[slug].astro";
import * as topicPage from "../../pages/topics/[slug].astro";
import * as postPage from "../../pages/writing/[slug].astro";
import * as writingPage from "../../pages/writing/index.astro";
import { fullContent, useContent } from "../content-fixture";
import { renderPage } from "../render-page";

vi.mock("astro:content", () => import("../astro-content-mock"));
vi.mock("../../lib/text", () => import("../text-mock"));

afterEach(() => {
  useContent(fullContent());
});

/** The page's absolute address, on whatever `site` is configured. */
const onSite = (path: string) => new URL(path, import.meta.env.SITE).href;

/** The page's `<head>`, apostrophes unescaped. */
const head = (html: string) =>
  html.slice(0, html.indexOf("</head>")).replaceAll("&#39;", "'");

/** The `content` of the `<meta>` named or with the property `key`. */
const meta = (html: string, key: string) =>
  head(html).match(
    new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`),
  )?.[1];

const canonical = (html: string) =>
  head(html).match(/<link rel="canonical" href="([^"]*)"/)?.[1];

const pages: {
  route: Parameters<typeof renderPage>[0];
  path: string;
  params: Record<string, string>;
  title: string;
  description: string;
}[] = [
  {
    route: home,
    path: "/",
    params: {},
    title: "Fábio Pinto Fortkamp's website",
    description: "Fábio Pinto Fortkamp's personal website and blog.",
  },
  {
    route: projectsPage,
    path: "/projects/",
    params: {},
    title: "Projects · Fábio Pinto Fortkamp",
    description: "Projects by Fábio Pinto Fortkamp, grouped by status.",
  },
  {
    route: projectPage,
    path: "/projects/nereid/",
    params: { slug: "nereid" },
    title: "Nereid · Fábio Pinto Fortkamp",
    description: "Nereid in one sentence.",
  },
  {
    route: writingPage,
    path: "/writing/",
    params: {},
    title: "Writing · Fábio Pinto Fortkamp",
    description: "Posts by Fábio Pinto Fortkamp.",
  },
  {
    route: postPage,
    path: "/writing/the-look/",
    params: { slug: "the-look" },
    title: "Choosing the look · Fábio Pinto Fortkamp",
    description: "What Choosing the look is about.",
  },
  {
    route: seriesPage,
    path: "/series/building/",
    params: { slug: "building" },
    title: "Building this website · Fábio Pinto Fortkamp",
    description: "How the site was planned and built.",
  },
  {
    route: topicPage,
    path: "/topics/web/",
    params: { slug: "web" },
    title: "Web development · Fábio Pinto Fortkamp",
    description:
      "Projects and posts by Fábio Pinto Fortkamp on the topic of Web development.",
  },
  {
    route: aboutPage,
    path: "/about/",
    params: {},
    title: "About · Fábio Pinto Fortkamp",
    description: "About Fábio Pinto Fortkamp.",
  },
  {
    route: colophonPage,
    path: "/colophon/",
    params: { colophon: "colophon" },
    title: "Colophon · Fábio Pinto Fortkamp",
    description: "The decisions that went into making this website.",
  },
];

describe.each(pages)(
  "the <head> of $path",
  ({ route, path, params, title, description }) => {
    it("has its own title, description and canonical URL", async () => {
      const html = await renderPage(route, path, params);

      expect(head(html)).toContain(`<title>${title}</title>`);
      expect(meta(html, "description")).toBe(description);
      expect(canonical(html)).toBe(onSite(path));
    });

    it("describes the page to whoever shares it", async () => {
      const html = await renderPage(route, path, params);

      expect(meta(html, "og:title")).toBe(title);
      expect(meta(html, "og:description")).toBe(description);
      expect(meta(html, "og:url")).toBe(onSite(path));
      expect(meta(html, "og:site_name")).toBe("Fábio Pinto Fortkamp");
      expect(meta(html, "og:type")).toBe(
        route === postPage ? "article" : "website",
      );
      expect(meta(html, "og:image")).toContain(onSite("/"));
      expect(meta(html, "og:image")).toContain("share");
      expect(meta(html, "og:image:width")).toBe("1200");
      expect(meta(html, "og:image:height")).toBe("630");
      expect(meta(html, "og:image:alt")).toBe(
        "Fábio Pinto Fortkamp, personal website and blog",
      );
      expect(meta(html, "twitter:card")).toBe("summary_large_image");
    });
  },
);

describe("the <head> of the 404 page", () => {
  it("has a title and description but no canonical URL", async () => {
    const html = await renderPage(notFoundPage, "/404/");

    expect(head(html)).toContain(
      "<title>Page not found · Fábio Pinto Fortkamp</title>",
    );
    expect(meta(html, "description")).toBe("There is no page at this address.");
    expect(canonical(html)).toBeUndefined();
    expect(meta(html, "og:url")).toBeUndefined();
  });
});

describe("a Topic page's description", () => {
  it.each([
    ["projects", "Projects"],
    ["posts", "Posts"],
  ] as const)(
    "names only the %s when that's all there is",
    async (kind, noun) => {
      const content = fullContent();
      // Unlink the Posts and Series from Projects, so either can be left out.
      for (const entry of [...content.posts, ...content.series]) {
        entry.data.projects = [];
      }
      if (kind === "projects") content.posts = [];
      else content.projects = [];
      useContent(content);
      const html = await renderPage(topicPage, "/topics/web/", { slug: "web" });

      expect(meta(html, "description")).toBe(
        `${noun} by Fábio Pinto Fortkamp on the topic of Web development.`,
      );
    },
  );
});
