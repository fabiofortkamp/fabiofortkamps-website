// Small helpers for the header navigation and the footer's profile list.

const withoutTrailingSlash = (path: string) => path.replace(/(.)\/$/, "$1");

/** Whether a nav link's href is the page at `pathname`. */
export const isCurrentPage = (href: string, pathname: string) =>
  withoutTrailingSlash(href) === withoutTrailingSlash(pathname);

/** A profile URL without its scheme or `www.`, for display. */
export const shortUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "");
