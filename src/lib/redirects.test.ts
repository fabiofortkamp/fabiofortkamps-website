import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { redirectFor, redirectRules } from "./redirects";

const toml = readFileSync(
  new URL("../../netlify.toml", import.meta.url),
  "utf8",
);
const rules = redirectRules(toml);
const OLD_BLOG = "https://fabiofortkamp.wordpress.com";

describe("the netlify.toml redirects", () => {
  it("sends an old WordPress post to the same path on wordpress.com", () => {
    expect(redirectFor(rules, "/2013/05/03/um-post/")).toEqual({
      to: `${OLD_BLOG}/2013/05/03/um-post/`,
      status: 301,
    });
  });

  it.each([
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
  ])("sends posts from %s to wordpress.com", (year) => {
    expect(redirectFor(rules, `/${year}/12/31/post`)).toEqual({
      to: `${OLD_BLOG}/${year}/12/31/post/`,
      status: 301,
    });
  });

  it.each(["/2012/12/31/post/", "/2025/01/01/post/", "/2013/05/", "/2013/"])(
    "leaves %s alone, which the old blog never had as a post",
    (path) => {
      expect(redirectFor(rules, path)).toBeUndefined();
    },
  );

  it.each(["/sobre/", "/sobre"])("sends %s to the new About page", (path) => {
    expect(redirectFor(rules, path)).toEqual({ to: "/about/", status: 301 });
  });

  it.each(["now", "academia", "siga", "blog"])(
    "sends the old /%s/ page to wordpress.com",
    (page) => {
      expect(redirectFor(rules, `/${page}/`)).toEqual({
        to: `${OLD_BLOG}/${page}/`,
        status: 301,
      });
    },
  );

  it("forces no rule, so a page of the new site wins over a redirect", () => {
    expect(rules.filter((rule) => rule.force)).toEqual([]);
  });

  it.each(["/*", "https://example.netlify.app/"])(
    "rejects a rule from %s, which it can't model",
    (from) => {
      const rule = `[[redirects]]\nfrom = "${from}"\nto = "/"`;
      expect(() => redirectRules(rule)).toThrow("Unsupported redirect pattern");
    },
  );

  // The pages the new site will have, from the v1 page list.
  it.each([
    "/",
    "/projects/",
    "/projects/a-project/",
    "/writing/",
    "/writing/a-post/",
    "/series/a-series/",
    "/topics/a-topic/",
    "/about/",
    "/colophon/",
    "/rss.xml",
    "/404.html",
    "/_astro/BaseLayout.css",
  ])("never redirects the new site's own %s", (path) => {
    expect(redirectFor(rules, path)).toBeUndefined();
  });
});
