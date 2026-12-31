// Fixture content for page render tests, shaped like the entries
// `getCollection` returns. `astro-content-mock.ts` serves it in place of
// `astro:content`; a test can swap it with `useContent`.

const ref = (collection: string, id: string) => ({ collection, id });
const refs = (collection: string, ids: string[]) =>
  ids.map((id) => ref(collection, id));

const topic = (id: string, title: string) => ({
  id,
  collection: "topics",
  data: { title },
});

type Status = "active" | "finished" | "archived";

const project = (
  id: string,
  title: string,
  status: Status,
  extra: Partial<{
    featured: boolean;
    parent: string;
    related: string[];
    topics: string[];
    stack: string[];
    endDate: string;
    links: Record<string, string>;
    outputs: { type: string; title: string; date: Date; url?: string }[];
  }> = {},
) => ({
  id,
  collection: "projects",
  data: {
    title,
    summary: `${title} in one sentence.`,
    role: "Author",
    status,
    startDate: new Date("2022-01-01"),
    endDate: extra.endDate === undefined ? undefined : new Date(extra.endDate),
    stack: extra.stack ?? ["Python"],
    links: extra.links ?? {},
    featured: extra.featured ?? false,
    parent:
      extra.parent === undefined ? undefined : ref("projects", extra.parent),
    related: refs("projects", extra.related ?? []),
    topics: refs("topics", extra.topics ?? []),
    outputs: extra.outputs ?? [],
  },
});

const post = (
  id: string,
  title: string,
  date: string,
  extra: Partial<{
    topics: string[];
    projects: string[];
    series: string;
    position: number;
  }> = {},
) => ({
  id,
  collection: "posts",
  data: {
    title,
    date: new Date(date),
    description: `What ${title} is about.`,
    topics: refs("topics", extra.topics ?? []),
    projects: refs("projects", extra.projects ?? []),
    series:
      extra.series === undefined ? undefined : ref("series", extra.series),
    position: extra.position,
    draft: false,
  },
});

/** A small site with every kind of entry and link. */
export const fullContent = () => ({
  topics: [
    topic("magnetism", "Magnetism"),
    topic("web", "Web development"),
    topic("unused", "Unused topic"),
  ],
  projects: [
    project("postdoc", "My DTU Postdoc", "finished", {
      featured: true,
      endDate: "2025-06-30",
      topics: ["magnetism"],
      stack: ["Python", "MATLAB"],
      outputs: [
        {
          type: "paper",
          title: "Packings of magnetic nanoparticles",
          date: new Date("2026-02-01"),
          url: "https://doi.org/10.1000/packings",
        },
        {
          type: "talk",
          title: "A conference talk",
          date: new Date("2024-05-01"),
          url: "https://example.org/talk",
        },
        {
          type: "paper",
          title: "A paper with no public copy",
          date: new Date("2023-07-01"),
        },
      ],
    }),
    project("packgen", "packgen", "finished", {
      parent: "postdoc",
      endDate: "2024-12-31",
      links: { repo: "https://github.com/example/packgen" },
    }),
    project("nereid", "Nereid", "active", {
      featured: true,
      related: ["website"],
      topics: ["web"],
      stack: ["TypeScript", "TinyBase"],
    }),
    project("website", "This website", "active", {
      topics: ["web"],
      links: { site: "https://example.org" },
    }),
    project("old-tool", "Old tool", "archived", { endDate: "2020-01-01" }),
  ],
  posts: [
    post("why-rebuild", "Why I rebuilt my website", "2026-12-01", {
      topics: ["web"],
      projects: ["website"],
      series: "building",
      position: 1,
    }),
    post("the-look", "Choosing the look", "2026-12-10", {
      topics: ["web"],
      projects: ["website"],
      series: "building",
      position: 2,
    }),
    post("packing-notes", "Notes on packing particles", "2025-03-07", {
      topics: ["magnetism"],
      projects: ["postdoc"],
    }),
  ],
  series: [
    {
      id: "building",
      collection: "series",
      data: {
        title: "Building this website",
        description: "How the site was planned and built.",
        projects: refs("projects", ["website"]),
      },
    },
  ],
});

/** A site with no content at all. */
export const emptyContent = () => ({
  topics: [],
  projects: [],
  posts: [],
  series: [],
});

type Content = ReturnType<typeof fullContent>;

let current: Content = fullContent();

/** Serve `content` to the pages until the next call. */
export const useContent = (content: Content) => {
  current = content;
};

/** The content the mock `getCollection` serves. */
export const currentContent = () => current;
