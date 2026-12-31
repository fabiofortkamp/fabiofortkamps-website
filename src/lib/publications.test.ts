import { expect, it } from "vitest";
import { publications, type OutputType } from "./publications";

const output = (type: OutputType, title: string, date: string) => ({
  type,
  title,
  date: new Date(date),
  url: `https://example.org/${title}`,
});

it("lists the papers and theses of every Project, newest first", () => {
  const projects = [
    {
      id: "phd",
      data: {
        outputs: [
          output("thesis", "Thesis", "2019-03-01"),
          output("talk", "A talk", "2018-05-01"),
          output("dataset", "A dataset", "2019-04-01"),
        ],
      },
    },
    { id: "nereid", data: { outputs: [] } },
    {
      id: "postdoc",
      data: { outputs: [output("paper", "Paper", "2026-02-01")] },
    },
  ];

  expect(
    publications(projects).map(({ title, project }) => [title, project]),
  ).toEqual([
    ["Paper", "postdoc"],
    ["Thesis", "phd"],
  ]);
});
