// Helpers over the entries of the `posts` content collection.

/** The parts of a Post entry these helpers read. */
export interface Post {
  id: string;
  data: {
    date: Date;
    topics: { id: string }[];
    draft: boolean;
  };
}

/** The Posts, most recent first, without changing the input. */
export const newestFirst = <P extends Post>(posts: P[]): P[] =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

/**
 * The Posts a build should show: drafts only when `includeDrafts` is set,
 * which it is in `astro dev` and never in production builds.
 */
export const visiblePosts = <P extends Post>(
  posts: P[],
  { includeDrafts }: { includeDrafts: boolean },
): P[] => posts.filter((post) => includeDrafts || !post.data.draft);

/** The Topics any of the Posts is on, in the order of `topics`. */
export const topicsOf = <T extends { id: string }>(
  topics: T[],
  posts: Post[],
): T[] =>
  topics.filter((topic) =>
    posts.some((post) => post.data.topics.some((t) => t.id === topic.id)),
  );

/** The Posts on `topic`. */
export const onTopic = <P extends Post>(posts: P[], topic: string): P[] =>
  posts.filter((post) => post.data.topics.some((t) => t.id === topic));

/** A date as year-month-day (`2025-03-07`), in UTC like the content dates. */
export const isoDay = (date: Date): string => date.toISOString().slice(0, 10);
