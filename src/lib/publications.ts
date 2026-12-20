// The Publications on the About page: the paper and thesis Outputs of all
// Projects.

/** The kinds of Output, as in the `projects` schema. */
export type OutputType = "thesis" | "paper" | "talk" | "poster" | "dataset";

/** The parts of an Output the Publication list reads. */
export interface Output {
  type: OutputType;
  title: string;
  date: Date;
  url?: string;
}

/** The parts of a Project entry the Publication list reads. */
export interface ProjectWithOutputs<O extends Output = Output> {
  id: string;
  data: { outputs: O[] };
}

/** The Output types that count as Publications. */
const publicationTypes: OutputType[] = ["paper", "thesis"];

/** Every paper and thesis, with the id of its Project, newest first. */
export const publications = <O extends Output>(
  projects: ProjectWithOutputs<O>[],
): (O & { project: string })[] =>
  projects
    .flatMap(({ id, data }) =>
      data.outputs
        .filter((output) => publicationTypes.includes(output.type))
        .map((output) => ({ ...output, project: id })),
    )
    .sort((a, b) => b.date.getTime() - a.date.getTime());
