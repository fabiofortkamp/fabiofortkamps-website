// Stands in for `src/lib/text.ts` in page render tests:
// `vi.mock("../lib/text", () => import("../test/text-mock"))`.
// By default every text file and the CV exist; `useText` changes that.
import FixtureText from "./FixtureText.astro";

let present = { text: true, cv: true };

/** Which of the text files and the CV the pages find, until the next call. */
export const useText = (next: { text: boolean; cv: boolean }) => {
  present = next;
};

export const siteText = (_name: string) =>
  present.text ? FixtureText : undefined;

export const cvUrl = () => (present.cv ? "/cv.pdf" : undefined);
