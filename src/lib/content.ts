// The one way pages read content. It loads every collection, checks the
// rules in `content-rules.ts` (so a broken rule fails the build), and leaves
// drafts out of production builds.
import { getCollection } from "astro:content";
import { contentProblems, factsFrom } from "./content-rules";
import { visiblePosts } from "./posts";

async function load() {
  const [topics, projects, allPosts, series] = await Promise.all([
    getCollection("topics"),
    getCollection("projects"),
    getCollection("posts"),
    getCollection("series"),
  ]);

  // Drafts are checked too, so publishing one never breaks the build.
  const problems = contentProblems(
    factsFrom({ topics, projects, posts: allPosts, series }),
  );
  if (problems.length > 0) {
    throw new Error(
      `The content breaks ${problems.length} rule(s):\n- ${problems.join("\n- ")}`,
    );
  }

  const posts = visiblePosts(allPosts, { includeDrafts: import.meta.env.DEV });
  return { topics, projects, posts, series };
}

let loaded: ReturnType<typeof load> | undefined;

/**
 * Every collection, checked against the content rules. A build loads it
 * once; `astro dev` reloads it on every request so edits show up.
 */
export const loadContent = () =>
  import.meta.env.DEV ? load() : (loaded ??= load());

/** Where a Post is published. */
export const postUrl = (id: string) => `/writing/${id}/`;

/** Where a Project is published. */
export const projectUrl = (id: string) => `/projects/${id}/`;

/** Where a Series' parts are listed. */
export const seriesUrl = (id: string) => `/series/${id}/`;

/** Where the Projects and Posts on a Topic are listed. */
export const topicUrl = (id: string) => `/topics/${id}/`;
