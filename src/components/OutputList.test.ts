import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, it } from "vitest";
import OutputList from "./OutputList.astro";

const output = (title: string, date: string) => ({
  type: "paper" as const,
  title,
  url: `https://doi.org/10.1000/${title}`,
  date: new Date(date),
});

it("lists each Output with its type, a link to it and its year", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(OutputList, {
    props: {
      outputs: [output("first", "2021-05-01"), output("second", "2023-02-01")],
    },
  });
  const items = html.match(/<li[\s\S]*?<\/li>/g) ?? [];

  expect(items).toHaveLength(2);
  expect(items[0]).toContain("paper</span>");
  expect(items[0]).toMatch(
    /<a href="https:\/\/doi\.org\/10\.1000\/first"[^>]*>first<\/a>/,
  );
  expect(items[0]).toMatch(
    /<time[^>]*datetime="2021-05-01"[^>]*>\s*2021\s*<\/time>/,
  );
});

it("lists an Output with no URL by its title alone", async () => {
  const container = await AstroContainer.create();
  const { url: _url, ...unlinked } = output("unlinked", "2012-07-01");
  const html = await container.renderToString(OutputList, {
    props: { outputs: [unlinked] },
  });

  expect(html).toMatch(/<span[^>]*>unlinked<\/span>/);
  expect(html).not.toContain("<a");
});
