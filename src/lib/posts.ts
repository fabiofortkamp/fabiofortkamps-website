// Helpers over the Posts that `import.meta.glob("…/posts/*.md")` returns.

/** The parts of a Markdown Post these helpers read. */
export interface Post {
  url: string;
  frontmatter: {
    title: string;
    pubDate: string | Date;
    tags: string[];
  };
}

/** The Posts, most recent first, without changing the input. */
export const newestFirst = <P extends Post>(posts: P[]): P[] =>
  [...posts].sort(
    (a, b) =>
      new Date(b.frontmatter.pubDate).getTime() -
      new Date(a.frontmatter.pubDate).getTime(),
  );

/** Every tag used by any Post, each once, in the order it first appears. */
export const allTags = (posts: Post[]): string[] => [
  ...new Set(posts.flatMap((post) => post.frontmatter.tags)),
];

/** The Posts that carry `tag`. */
export const taggedWith = <P extends Post>(posts: P[], tag: string): P[] =>
  posts.filter((post) => post.frontmatter.tags.includes(tag));
