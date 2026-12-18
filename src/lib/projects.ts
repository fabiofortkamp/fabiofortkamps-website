// Helpers over the entries of the `projects` content collection.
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
export const onTopic = <P extends Linked>(projects: P[], topic: string): P[] =>
  projects.filter((p) => p.data.topics.some((t) => t.id === topic));
