import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, it } from "vitest";
import LinkList from "./LinkList.astro";

const entries = [
  { id: "nereid", data: { title: "Nereid" } },
  { id: "website", data: { title: "This website" } },
];
const url = (id: string) => `/projects/${id}/`;

it("links each entry by its title, separated by commas", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(LinkList, {
    props: { entries, url },
  });

  expect(html).toMatch(
    /<a href="\/projects\/nereid\/"[^>]*>Nereid<\/a>, <a href="\/projects\/website\/"[^>]*>This website<\/a>/,
  );
});

it("puts no comma before a single entry", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(LinkList, {
    props: { entries: entries.slice(0, 1), url },
  });

  expect(html).not.toContain(",");
});
