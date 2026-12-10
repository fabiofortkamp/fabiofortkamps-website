import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, it } from "vitest";
import Footer from "./Footer.astro";

it("lists each profile as a link labelled with its short URL", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Footer);

  expect(html).toMatch(
    /<a href="https:\/\/github\.com\/fabiofortkamp"[^>]*>github\.com\/fabiofortkamp<\/a>/,
  );
  expect(html).toMatch(
    /<a href="https:\/\/www\.linkedin\.com\/in\/fpfortkamp"[^>]*>linkedin\.com\/in\/fpfortkamp<\/a>/,
  );
});
