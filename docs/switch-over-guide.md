# Switch-over guide: fabiofortkamp.com to Netlify

The steps for #10: move fabiofortkamp.com from the old WordPress.com blog to
this site on Netlify, and set up `fabio@` email forwarding at Namecheap. Why
the old blog stays on WordPress.com is in
`docs/adr/0001-old-blog-stays-on-wordpress-com.md`.

Each step was checked against the Netlify, Namecheap and WordPress.com docs
on 2026-12-18 (see [Sources](#sources)). Menus change, so if a screen doesn't
match, follow the linked page.

## The setup we are moving to

| Address                                                   | What it does                                          |
| --------------------------------------------------------- | ----------------------------------------------------- |
| `fabiofortkamp.com`                                       | The site. Netlify's primary domain.                   |
| `www.fabiofortkamp.com`                                   | Netlify redirects it to the bare domain.              |
| `fabiofortkamp-website.netlify.app`                       | Should redirect to the bare domain (check in step 5). |
| `fabiofortkamp.wordpress.com`                             | The old blog, now its primary address.                |
| Old post links, `/now/`, `/academia/`, `/siga/`, `/blog/` | `netlify.toml` sends them to the old blog.            |
| `/sobre/`                                                 | `netlify.toml` sends it to `/about/`.                 |
| `fabio@fabiofortkamp.com`                                 | Namecheap forwards it to Fabio's inbox.               |

The bare domain is primary. WordPress.com already redirects
`https://www.fabiofortkamp.com` to it with a 301, which browsers may remember,
so making `www` primary could send returning visitors round in a loop. Netlify
also refused to change the primary domain on 2026-12-31. The cost: Netlify
recommends a `www` primary with external DNS, because a bare primary domain
gets less out of its CDN.

## Before you start

- **The order matters.** Netlify sends old post links to
  `fabiofortkamp.wordpress.com`. If WordPress.com still treats
  fabiofortkamp.com as the blog's primary address, it sends those visitors
  straight back, and they loop. So step 3 comes before DNS moves in step 4,
  and the domain stays attached to WordPress.com until step 6.
- Changing the primary address on WordPress.com needs a paid plan, so keep
  the plan until step 6 is done.
- The redirects and `site` URL from #9 must be live on Netlify (merged to
  `main` and deployed).
- WordPress.com forwards one address, `fabio@` (noted on 2026-12-31). Step 4
  recreates it at Namecheap, so avoid switching while you expect mail there.
- Note down the domain's current DNS records, wherever they are managed now
  (WordPress.com if the domain uses its nameservers, else Namecheap's
  Advanced DNS). Switching nameservers in step 4 drops them, including any MX
  records for email.
  On 2026-12-31 there were only WordPress.com's defaults (A, MX, NS and a `*`
  CNAME), so there was nothing to carry over. Check again before switching.

## 1. WordPress.com: export the blog

1. In the blog's dashboard, go to **Tools → Export**.
2. Choose **All content**, then **Download Export File**. The XML file
   downloads to your computer. A very large blog arrives by email instead, as
   a `.zip` of XML files.
3. The file has the posts, pages, comments, categories and tags, but only
   links to the media. To keep the images too, follow WordPress.com's
   "export your media library" guide, linked from the export page.
4. Keep both somewhere safe, outside WordPress.com.

## 2. Netlify: add the domain

1. Open the site, then **Domain management → Add a domain → Add a domain you
   already own**.
2. Enter `fabiofortkamp.com` and choose an external DNS provider. Netlify adds
   `www.fabiofortkamp.com` as well; if it doesn't, add it as a domain alias.
3. Under **Domain management → Production domains**, check that
   `fabiofortkamp.com` is the primary domain. Netlify then redirects `www` to
   it.
4. Leave the **Pending DNS verification** note open: it shows the exact DNS
   values for step 4.

Nothing changes for visitors yet: DNS still points at WordPress.com.

## 3. WordPress.com: make `.wordpress.com` the primary address

1. In the Hosting Dashboard (my.wordpress.com), click the blog's title, then
   **Domains**.
2. Click **Change primary site address** (or **Change primary**), pick
   `fabiofortkamp.wordpress.com` in the **Primary site address** drop-down,
   and click **Change address**.
3. Keep fabiofortkamp.com attached. WordPress.com now redirects it to the
   `.wordpress.com` address, so old links keep working during the move.
4. Check: open an old post at
   `https://fabiofortkamp.wordpress.com/YYYY/MM/DD/<slug>/`. It must load
   without redirecting to fabiofortkamp.com.

## 4. Namecheap: DNS and email

Do the first two parts back to back: between switching to BasicDNS and
adding the Netlify records, the domain points nowhere.

### Switch to BasicDNS

1. In **Domain List**, click **Manage** next to fabiofortkamp.com.
2. In the **Nameservers** section, choose **Namecheap BasicDNS** and save with
   the checkmark.

### Point the domain at Netlify

1. Go to **Advanced DNS → Host Records**.
2. Delete any records Namecheap added for `@` or `www` (A, AAAA, CNAME or URL
   redirect records, such as a parking page): they conflict with the new
   ones.
3. **Add New Record** for each of these:

   | Type         | Host  | Value                               | TTL       |
   | ------------ | ----- | ----------------------------------- | --------- |
   | ALIAS record | `@`   | `apex-loadbalancer.netlify.com`     | 5 min     |
   | CNAME record | `www` | `fabiofortkamp-website.netlify.app` | Automatic |

   Use the values Netlify showed under **Pending DNS verification** if they
   differ. Netlify prefers the ALIAS record for the bare domain. Only if
   ALIAS isn't offered, use an A record to `75.2.60.5` instead, never both,
   and no AAAA record.

### Forward `fabio@`

1. In **Advanced DNS**, open the **Mail Settings** drop-down, choose **Email
   Forwarding** and save. Namecheap sets the MX records itself.
2. On the **Domain** tab, find **Redirect Email**, click **Add Forwarder**,
   and enter `fabio` as the alias and Fabio's inbox in **Forward to**.

Forwarding only receives mail: you can't send as `fabio@` through it. It
can't run alongside another email service on the same domain.

## 5. Wait, then check

DNS can take up to 48 hours to spread, and Netlify's HTTPS certificate only
comes after it has. Netlify retries the certificate every 10 minutes for the
first day, then hourly; its status is under **Domain management → HTTPS**.

Then check each of these (from a terminal, `curl -sI <url>` shows the status
and the `location` a redirect goes to):

- [ ] `https://fabiofortkamp.com/` loads the new site, with a valid
      certificate.
- [ ] `https://www.fabiofortkamp.com/` redirects to
      `https://fabiofortkamp.com/`, also in a browser that visited the old
      blog, without looping.
- [ ] An old post, `https://fabiofortkamp.com/YYYY/MM/DD/<slug>/`,
      redirects with a 301 to the same path on `fabiofortkamp.wordpress.com`,
      and that page loads without redirecting back.
- [ ] `https://fabiofortkamp.com/sobre/` redirects to `/about/`.
- [ ] `https://fabiofortkamp-website.netlify.app/` redirects to
      `https://fabiofortkamp.com/`. Netlify's docs don't say whether it
      does this by itself. If it doesn't, add a domain-level rule at the top
      of the redirects in `netlify.toml`, after checking it against Netlify's
      redirect docs. `src/lib/redirects.ts` doesn't model full-URL or
      `*` rules, so extend it before testing such a rule:

      ```toml
      [[redirects]]
        from = "https://fabiofortkamp-website.netlify.app/*"
        to = "https://fabiofortkamp.com/:splat"
        status = 301
        force = true
      ```

- [ ] A test email to `fabio@fabiofortkamp.com` arrives (allow about an
      hour after turning forwarding on).

If the certificate doesn't come: check the records with dnschecker.org (A or
ALIAS for the bare domain, CNAME for `www`), remove any AAAA records and extra
A records, make sure DNSSEC is off at Namecheap, and try letsdebug.net. Then
use **Provision certificate** under **Domain management → HTTPS**.

## 6. WordPress.com: remove fabiofortkamp.com

Only after every check in step 5 passes, and at least 48 hours after switching
nameservers in step 4. Before deleting, check on dnschecker.org that the NS, A
and MX records of fabiofortkamp.com show the new values everywhere.

1. In the Hosting Dashboard, go to **Domains** and click fabiofortkamp.com.
2. Under **Danger zone**, choose **Delete**. A connected domain has no
   "Detach"; deleting removes it from WordPress.com only, and it stays
   registered at Namecheap.
3. Check again that the new site, an old post link and `fabio@` still work,
   and that the Namecheap records from step 4 are unchanged.

Downgrading the paid WordPress.com plan is optional. Without a paid plan the
blog stays at `fabiofortkamp.wordpress.com`.

## Sources

Read on 2026-12-18.

- Netlify
  - [Redirect options](https://docs.netlify.com/manage/routing/redirects/redirect-options/)
  - [Assign a domain to a site](https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/)
  - [Add a domain alias](https://docs.netlify.com/manage/domains/configure-domains/add-a-domain-alias/)
  - [Manage multiple domains](https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains/)
  - [Configure external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
  - [HTTPS (SSL)](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)
  - [Troubleshoot SSL and HTTPS](https://docs.netlify.com/manage/domains/troubleshooting/troubleshoot-ssl-and-https/)
- Namecheap
  - [Use Namecheap BasicDNS](https://www.namecheap.com/support/knowledgebase/article.aspx/782/10/how-do-i-set-my-domain-to-use-namecheaps-default-dns-servers)
  - [Set up host records](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/)
  - [Create an ALIAS record](https://www.namecheap.com/support/knowledgebase/article.aspx/10128/2237/how-to-create-an-alias-record)
  - [Set up free email forwarding](https://www.namecheap.com/support/knowledgebase/article.aspx/308/2214/how-to-set-up-free-email-forwarding/)
- WordPress.com
  - [Export your content](https://wordpress.com/support/export/)
  - [Set a primary address](https://wordpress.com/support/domains/set-a-primary-address/)
  - [Connect an existing domain](https://wordpress.com/support/domains/connect-existing-domain/)
  - [Disconnect a domain from a site](https://wordpress.com/support/domains/disconnect-a-domain-from-a-site/)
