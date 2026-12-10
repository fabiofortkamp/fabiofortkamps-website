import { expect, it } from "vitest";

// Deliberately failing, to prove that CI and the Netlify build stop on a
// failing test (issue #2). Never merge this.
it("fails on purpose", () => {
  expect(1).toBe(2);
});
