// Small helpers for the header navigation and the footer's profile list.

const withoutTrailingSlash = (path: string) => path.replace(/(.)\/$/, "$1");

/** Whether a nav link's href is the page at `pathname`. */
export const isCurrentPage = (href: string, pathname: string) =>
  withoutTrailingSlash(href) === withoutTrailingSlash(pathname);

/** A profile URL without its scheme or `www.`, for display. */
export const shortUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "");

/** Which of the menu's pages have something to show. */
export interface MenuSections {
  projects: boolean;
  writing: boolean;
  about: boolean;
}

/** The top menu's links, without those whose pages would be empty. */
export const menuLinks = (sections: MenuSections) =>
  [
    { href: "/", label: "home", show: true },
    { href: "/projects/", label: "projects", show: sections.projects },
    { href: "/writing/", label: "writing", show: sections.writing },
    { href: "/about/", label: "about", show: sections.about },
  ]
    .filter(({ show }) => show)
    .map(({ href, label }) => ({ href, label }));
