// The publications on the About page, built from the Outputs of all Projects.

/** The parts of an Output the publication list reads. */
interface Output {
  type: string;
  title: string;
  date: Date;
  url: string;
}

/** The Output types that count as publications. */
const publicationTypes = ["paper", "thesis"];

/** Every paper and thesis, with the id of its Project, newest first. */
export const publications = <O extends Output>(
  projects: { id: string; data: { outputs: O[] } }[],
): (O & { project: string })[] =>
  projects
    .flatMap(({ id, data }) =>
      data.outputs
        .filter((output) => publicationTypes.includes(output.type))
        .map((output) => ({ ...output, project: id })),
    )
    .sort((a, b) => b.date.getTime() - a.date.getTime());
