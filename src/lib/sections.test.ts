import { expect, it } from "vitest";
import { numberSections } from "./sections";

it("numbers the shown sections in order, skipping the hidden ones", () => {
  expect(
    numberSections({ featured: true, writing: false, topics: true }),
  ).toEqual({ featured: 1, topics: 2 });
});
