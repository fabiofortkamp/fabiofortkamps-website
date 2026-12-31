// Helpers over the entries of the `projects` content collection.
import { relatedProjects } from "./content-rules";
import type { Status } from "./content-rules";

/** The parts of a Project entry these helpers read. */
export interface Project {
  id: string;
  data: {
    status: Status;
    startDate: Date;
    endDate?: Date;
  };
}

const statusOrder: Status[] = ["active", "finished", "archived"];

/** The Projects grouped as Active, then Finished, then Archived, without empty groups. */
export const byStatus = <P extends Project>(
  projects: P[],
): { status: Status; projects: P[] }[] =>
  statusOrder
    .map((status) => ({
      status,
      projects: projects.filter((p) => p.data.status === status),
    }))
    .filter((group) => group.projects.length > 0);

const statusHeadings: Record<Status, string> = {
  active: "Active",
  finished: "Finished",
  archived: "Archived",
};

/** The heading of a Status group on the Projects page. */
export const statusHeading = (status: Status): string => statusHeadings[status];

/** The years a Project ran, such as `2022–2025`, `2024` or `2026–now`. */
export const yearSpan = ({ data }: Project): string => {
  const start = data.startDate.getUTCFullYear();
  if (data.endDate === undefined) return `${start}–now`;
  const end = data.endDate.getUTCFullYear();
  return start === end ? `${start}` : `${start}–${end}`;
};

/** The parts of a Project entry the link helpers read. */
interface Linked {
  id: string;
  data: { parent?: { id: string }; topics: { id: string }[] };
}

/** The Projects built as part of the Project `id`. */
export const childrenOf = <P extends Linked>(projects: P[], id: string): P[] =>
  projects.filter((p) => p.data.parent?.id === id);

/** The Projects on `topic`. */
export const projectsOnTopic = <P extends Linked>(
  projects: P[],
  topic: string,
): P[] => projects.filter((p) => p.data.topics.some((t) => t.id === topic));

/** Keep collection order for both the cards and the table. */
export const partitionProjects = <P extends { data: { featured: boolean } }>(
  projects: P[],
) => ({
  featured: projects.filter((p) => p.data.featured),
  others: projects.filter((p) => !p.data.featured),
});

/** Resolve a Post or Series' Projects in collection order. */
export const referencedProjects = <P extends { id: string }>(
  projects: P[],
  references: { id: string }[],
) => projects.filter((p) => references.some((ref) => ref.id === p.id));

/** Resolve links after loadContent has checked every reference. */
export function projectRelations<
  P extends Linked & { data: { related: { id: string }[] } },
>(projects: P[]) {
  const links = projects.map(({ id, data }) => ({
    id,
    related: data.related.map((r) => r.id),
  }));
  const entries = new Map(projects.map((p) => [p.id, p]));
  const byId = (id: string) => entries.get(id)!;
  return (project: P) => ({
    parent: project.data.parent && byId(project.data.parent.id),
    children: childrenOf(projects, project.id),
    related: relatedProjects(links, project.id).map(byId),
  });
}

/** The kinds of link a Project can have, in the order its page lists them. */
const linkKinds = ["repo", "site", "docs"] as const;

/** A Project's links, in the order its page lists them. */
export const projectLinks = (
  links: Partial<Record<(typeof linkKinds)[number], string>>,
) =>
  linkKinds.flatMap((kind) => {
    const url = links[kind];
    return url === undefined ? [] : [{ kind, url }];
  });
