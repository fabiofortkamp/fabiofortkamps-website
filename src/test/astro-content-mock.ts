// Stands in for `astro:content` in page render tests:
// `vi.mock("astro:content", () => import("../test/astro-content-mock"))`.
import FixtureBody from "./FixtureBody.astro";
import { currentContent } from "./content-fixture";

type Name = keyof ReturnType<typeof currentContent>;

export const getCollection = async (name: Name) => currentContent()[name];

export const render = async () => ({ Content: FixtureBody, headings: [] });
