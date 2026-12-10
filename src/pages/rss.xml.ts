import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { loadContent, postUrl } from "../lib/content";
import { newestFirst } from "../lib/posts";

export async function GET(context: APIContext) {
  const { posts } = await loadContent();
  return rss({
    title: "Fábio Pinto Fortkamp",
    description: "Posts by Fábio Pinto Fortkamp",
    site: context.site!,
    items: newestFirst(posts).map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: postUrl(post.id),
    })),
    customData: `<language>en-us</language>`,
  });
}
