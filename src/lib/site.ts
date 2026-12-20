// What the site has to show, for the parts on every page: the top menu
// hides entries whose pages would be empty, the footer the feed and the
// colophon.
import type { MenuSections } from "../components/nav";
import { loadContent } from "./content";
import { publications, type ProjectWithOutputs } from "./publications";
import { cvUrl, siteText } from "./text";

/** Whether the About page has anything to show. */
export const aboutHasContent = (projects: ProjectWithOutputs[]) =>
  siteText("about-story") !== undefined ||
  siteText("experience") !== undefined ||
  cvUrl() !== undefined ||
  publications(projects).length > 0;

/** Which of the menu's pages have something to show. */
export async function siteSections(): Promise<MenuSections> {
  const { projects, posts } = await loadContent();
  return {
    projects: projects.length > 0,
    writing: posts.length > 0,
    about: aboutHasContent(projects),
  };
}

/** Whether the Colophon has text: once `src/text/colophon.md` exists. */
export const colophonHasContent = () => siteText("colophon") !== undefined;

/** The Colophon's one path, built only once it has text. */
export const colophonPaths = () =>
  colophonHasContent() ? [{ params: { colophon: "colophon" }, props: {} }] : [];
