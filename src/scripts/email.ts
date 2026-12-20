// Assembles the email address in the browser, so it never appears in the
// HTML. EmailLink.astro renders the link with the address in two parts.

/** The parts of a link element `revealEmail` reads and sets. */
interface EmailLink {
  dataset: { emailUser?: string; emailDomain?: string };
  href: string;
  textContent: string | null;
}

/** Points the link at the address its data attributes spell out. */
export const revealEmail = (link: EmailLink) => {
  const { emailUser, emailDomain } = link.dataset;
  if (!emailUser || !emailDomain) return;
  const address = `${emailUser}@${emailDomain}`;
  link.href = `mailto:${address}`;
  link.textContent = address;
};

if (typeof document !== "undefined") {
  document
    .querySelectorAll<HTMLAnchorElement>("a[data-email-user]")
    .forEach(revealEmail);
}
