import type { APIContext } from "astro";

/** Lets every crawler in, and points it at the sitemap on `site`. */
export function GET(context: APIContext) {
  const sitemap = new URL("sitemap-index.xml", context.site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);
}
