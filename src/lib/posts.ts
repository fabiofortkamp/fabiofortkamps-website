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

/** The Topics any of the entries is on, in the order of `topics`. */
export const topicsOf = <T extends { id: string }>(
  topics: T[],
  entries: { data: Pick<Post["data"], "topics"> }[],
): T[] =>
  topics.filter((topic) =>
    entries.some((entry) => entry.data.topics.some((t) => t.id === topic.id)),
  );

/** The Posts on `topic`. */
export const postsOnTopic = <P extends Post>(posts: P[], topic: string): P[] =>
  posts.filter((post) => post.data.topics.some((t) => t.id === topic));

/** A date as year-month-day (`2025-03-07`), in UTC like the content dates. */
export const isoDay = (date: Date): string => date.toISOString().slice(0, 10);

/** The Posts about the Project `project`. */
export const postsAboutProject = <
  P extends { data: { projects: { id: string }[] } },
>(
  posts: P[],
  project: string,
): P[] =>
  posts.filter((post) => post.data.projects.some((p) => p.id === project));

/** The parts of a Post entry the Series helpers read. */
interface Part {
  id: string;
  data: { series?: { id: string }; position?: number };
}

/** The Posts in the Series `series`, in their set order. */
export const partsOf = <P extends Part>(posts: P[], series: string): P[] =>
  posts
    .filter((post) => post.data.series?.id === series)
    .sort((a, b) => (a.data.position ?? 0) - (b.data.position ?? 0));

/** The parts of a Post's Series just before and after it, if any. */
export const seriesNeighbours = <P extends Part>(
  posts: P[],
  id: string,
): { previous?: P; next?: P } => {
  const series = posts.find((post) => post.id === id)?.data.series?.id;
  if (series === undefined) return {};
  const parts = partsOf(posts, series);
  const at = parts.findIndex((post) => post.id === id);
  return { previous: parts[at - 1], next: parts[at + 1] };
};

/** The Series a Post is part of, if any. */
export const seriesOf = <S extends { id: string }>(
  series: S[],
  post: Part,
): S | undefined => series.find((s) => s.id === post.data.series?.id);

/** What a Topic page lists, in words: it has at least one of the two. */
export const topicHolds = (projects: number, posts: number) => {
  if (posts === 0) return "Projects";
  return projects === 0 ? "Posts" : "Projects and posts";
};
