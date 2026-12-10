// The rules content must follow for the site to build, checked over plain
// facts (ids instead of Astro entries) so they can be unit-tested.

export type Status = "active" | "finished" | "archived";

/** What the rules need to know about a Project. */
export interface ProjectFacts {
  id: string;
  status: Status;
  endDate?: Date;
  parent?: string;
  related: string[];
  topics: string[];
}

/** What the rules need to know about a Post. */
export interface PostFacts {
  id: string;
  topics: string[];
  projects: string[];
  series?: string;
  position?: number;
}

/** What the rules need to know about a Series. */
export interface SeriesFacts {
  id: string;
  projects: string[];
}

/** Every Topic, Project, Post and Series, by id. */
export interface ContentFacts {
  topics: string[];
  projects: ProjectFacts[];
  posts: PostFacts[];
  series: SeriesFacts[];
}

/** A reference to another entry, as Astro's `reference()` parses it. */
interface Ref {
  id: string;
}

/** The parts of the collection entries the rules read. */
export interface ContentEntries {
  topics: { id: string }[];
  projects: {
    id: string;
    data: {
      status: Status;
      endDate?: Date;
      parent?: Ref;
      related: Ref[];
      topics: Ref[];
    };
  }[];
  posts: {
    id: string;
    data: {
      topics: Ref[];
      projects: Ref[];
      series?: Ref;
      position?: number;
    };
  }[];
  series: { id: string; data: { projects: Ref[] } }[];
}

const ids = (refs: Ref[]) => refs.map((ref) => ref.id);

/** The facts the rules check, read from the collection entries. */
export const factsFrom = (entries: ContentEntries): ContentFacts => ({
  topics: ids(entries.topics),
  projects: entries.projects.map(({ id, data }) => ({
    id,
    status: data.status,
    endDate: data.endDate,
    parent: data.parent?.id,
    related: ids(data.related),
    topics: ids(data.topics),
  })),
  posts: entries.posts.map(({ id, data }) => ({
    id,
    topics: ids(data.topics),
    projects: ids(data.projects),
    series: data.series?.id,
    position: data.position,
  })),
  series: entries.series.map(({ id, data }) => ({
    id,
    projects: ids(data.projects),
  })),
});

/** Every broken rule, as a sentence naming the offending entry. */
export const contentProblems = (facts: ContentFacts): string[] => [
  ...missingReferences(facts),
  ...parentLoops(facts.projects),
  ...parentAndRelated(facts.projects),
  ...relatedDeclaredTwice(facts.projects),
  ...seriesPositions(facts.posts),
  ...missingEndDates(facts.projects),
];

/**
 * The Projects related to `id`: those it declares and those that declare it,
 * since a related link is declared once and shown on both.
 */
export const relatedProjects = (
  projects: Pick<ProjectFacts, "id" | "related">[],
  id: string,
): string[] => [
  ...new Set([
    ...(projects.find((p) => p.id === id)?.related ?? []),
    ...projects.filter((p) => p.related.includes(id)).map((p) => p.id),
  ]),
];

function missingReferences({
  topics,
  projects,
  posts,
  series,
}: ContentFacts): string[] {
  const topicIds = new Set(topics);
  const projectIds = new Set(projects.map((p) => p.id));
  const seriesIds = new Set(series.map((s) => s.id));

  const missing = (
    owner: string,
    label: string,
    kind: string,
    ids: Set<string>,
    refs: (string | undefined)[],
  ) =>
    refs
      .filter((ref): ref is string => ref !== undefined && !ids.has(ref))
      .map((ref) => `${owner}: ${label} "${ref}" is not a ${kind}`);

  return [
    ...projects.flatMap((p) => {
      const owner = `Project "${p.id}"`;
      return [
        ...missing(owner, "parent", "Project", projectIds, [p.parent]),
        ...missing(owner, "related", "Project", projectIds, p.related),
        ...missing(owner, "Topic", "Topic", topicIds, p.topics),
      ];
    }),
    ...posts.flatMap((p) => {
      const owner = `Post "${p.id}"`;
      return [
        ...missing(owner, "Topic", "Topic", topicIds, p.topics),
        ...missing(owner, "Project", "Project", projectIds, p.projects),
        ...missing(owner, "Series", "Series", seriesIds, [p.series]),
      ];
    }),
    ...series.flatMap((s) =>
      missing(`Series "${s.id}"`, "Project", "Project", projectIds, s.projects),
    ),
  ];
}

function parentLoops(projects: ProjectFacts[]): string[] {
  const parentOf = new Map(projects.map((p) => [p.id, p.parent]));
  const reported = new Set<string>();
  const problems: string[] = [];

  for (const { id } of projects) {
    const path: string[] = [];
    let current: string | undefined = id;
    while (current !== undefined && !path.includes(current)) {
      path.push(current);
      current = parentOf.get(current);
    }
    if (current === undefined) continue;

    const loop = path.slice(path.indexOf(current));
    const key = [...loop].sort().join(" ");
    if (reported.has(key)) continue;
    reported.add(key);
    problems.push(`Parent loop: ${[...loop, current].join(" → ")}`);
  }
  return problems;
}

function parentAndRelated(projects: ProjectFacts[]): string[] {
  const relatedOf = new Map(projects.map((p) => [p.id, p.related]));
  return projects
    .filter(
      ({ id, parent, related }) =>
        parent !== undefined &&
        (related.includes(parent) || relatedOf.get(parent)?.includes(id)),
    )
    .map(
      ({ id, parent }) =>
        `Projects "${id}" and "${parent}" are linked as both parent and related`,
    );
}

function relatedDeclaredTwice(projects: ProjectFacts[]): string[] {
  const declared = new Set<string>();
  const problems: string[] = [];

  for (const { id, related } of projects) {
    for (const other of related) {
      if (other === id) {
        problems.push(`Project "${id}" is related to itself`);
        continue;
      }
      const [first, second] = [id, other].sort();
      const pair = `"${first}" and "${second}"`;
      if (declared.has(pair)) {
        problems.push(
          `Projects ${pair} are related more than once: declare it on one of them`,
        );
      }
      declared.add(pair);
    }
  }
  return problems;
}

function seriesPositions(posts: PostFacts[]): string[] {
  const holder = new Map<string, string>();
  const problems: string[] = [];

  for (const { id, series, position } of posts) {
    if (series === undefined && position === undefined) continue;
    if (position === undefined) {
      problems.push(
        `Post "${id}" is in Series "${series}" but has no position`,
      );
      continue;
    }
    if (series === undefined) {
      problems.push(`Post "${id}" has a position but no Series`);
      continue;
    }
    const slot = `${series}\u0000${position}`;
    const other = holder.get(slot);
    if (other !== undefined) {
      problems.push(
        `Posts "${other}" and "${id}" are both part ${position} of Series "${series}"`,
      );
    } else {
      holder.set(slot, id);
    }
  }
  return problems;
}

const missingEndDates = (projects: ProjectFacts[]): string[] =>
  projects
    .filter(
      ({ status, endDate }) => status !== "active" && endDate === undefined,
    )
    .map(
      ({ id, status }) => `Project "${id}" is ${status} but has no end date`,
    );
