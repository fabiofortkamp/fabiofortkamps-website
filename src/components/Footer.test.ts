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

it("links the ORCID profile", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Footer);

  expect(html).toMatch(
    /<a href="https:\/\/orcid\.org\/0000-0002-3161-7201"[^>]*>orcid\.org\/0000-0002-3161-7201<\/a>/,
  );
});

it("has an email link without the address in the HTML", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Footer);

  expect(html).toContain('data-email-user="fabio"');
  expect(html).not.toContain("fabio@");
});

it("links the colophon unless told it has no text", async () => {
  const container = await AstroContainer.create();
  const withColophon = await container.renderToString(Footer);
  const withoutColophon = await container.renderToString(Footer, {
    props: { colophon: false },
  });

  expect(withColophon).toMatch(/<a href="\/colophon\/"[^>]*>colophon<\/a>/);
  expect(withoutColophon).not.toContain('href="/colophon/"');
});

it("links the RSS feed unless told there are no Posts", async () => {
  const container = await AstroContainer.create();
  const withFeed = await container.renderToString(Footer);
  const withoutFeed = await container.renderToString(Footer, {
    props: { rss: false },
  });

  expect(withFeed).toContain('href="/rss.xml"');
  expect(withoutFeed).not.toContain('href="/rss.xml"');
});
