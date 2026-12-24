# Putting this on the internet

**Currently chosen route: Cloudflare Pages.** See below. The Netlify and
GitHub Pages routes further down still work and are kept as alternatives.

---

## Route C — Cloudflare Workers (live; free, auto-deploys from GitHub)

**The site is live at https://personal-website.oninelol.workers.dev**

It runs on **Workers Builds**, not Cloudflare Pages. Cloudflare now steers new
Git-connected projects to Workers, and that is the path this project took. The
practical differences from Pages:

- The address is `*.workers.dev`, not `*.pages.dev`.
- The build settings live in `wrangler.jsonc` in the repository, not only in
  the dashboard.
- The analytics beacon has to be in the HTML. Pages injects it for you;
  Workers does not.

Requests to static assets are **free and unlimited** on Workers, on the free
plan included. The 100,000 requests/day free-plan limit applies to Worker
*script* invocations, and this site has none — it is assets only. There is no
cost here at any traffic level this site will see.

### Build settings

| Setting | Value |
| --- | --- |
| Build command | **(empty)** |
| Deploy command | **`npx wrangler deploy`** |
| Non-production branch deploy command | **`npx wrangler versions upload`** |
| Production branch | **main** |

### `wrangler.jsonc`

```jsonc
{
  "name": "personal-website",
  "compatibility_date": "2026-12-24",
  "assets": {
    "directory": "./public",
    "not_found_handling": "404-page"
  }
}
```

Three things about this file:

- **`name` is the Worker’s identity, not a label.** Changing it does not rename
  anything — it creates a *second* Worker at a different address and leaves this
  one running. To move to a different URL you would deploy under the new name
  and delete the old Worker by hand.
- **`directory` is what keeps the notes private.** It points at `public/`, so
  `EDIT-ME.md`, `DEPLOY.md` and `scripts/` are never uploaded. Verified against
  the live site: all three return 404.
- **`not_found_handling` is why the file exists at all.** Without a committed
  config Cloudflare generates one at build time, and the generated version
  omits this, so a wrong address showed Cloudflare’s generic 404 instead of the
  site’s own page.

### How future pushes update the site

1. Edit files on your Mac.
2. Commit and push to `main`.
3. Cloudflare builds and deploys. Live in roughly 30 seconds.

Pushes to other branches get a preview URL rather than touching the live site.

### Analytics

Cloudflare Web Analytics is wired up. The beacon sits once in every page, just
before `</body>`:

```html
<script defer src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token": "..."}'></script>
```

**Never add a second copy.** Two beacons on a page report every visit twice and
the counts silently double. If you add a new page, copy an existing page’s
closing scripts rather than writing the tag from memory.

The token is not a secret — it ships in the HTML and every visitor can read it.
It identifies which site a measurement belongs to. The dashboard is at
**Web Analytics** in the Cloudflare sidebar, visible only to you.

Read the numbers as a floor. Ad blockers stop the beacon, and for an
engineering portfolio the share of readers running one is well above average.

### Two behaviours worth knowing

- **`.html` is redirected out of the address bar.** `/projects.html` sends a
  redirect to `/projects`. Links keep their `.html` on purpose: strip it and
  pages stop opening when you double-click a file on your own Mac.
- **`404.html` is served for unknown addresses**, because of
  `not_found_handling` above.

---

## The other two routes

No coding, no terminal, no git.

---

## Route A — Netlify Drop (easiest; ~3 minutes)

You drag the folder onto a web page and it's live.

1. Open **https://app.netlify.com/drop** in your browser.
2. Open Finder and find the **`public`** folder inside `personal_website`
   (the full path is `/Users/alexzhong/personal_website/public`). It is the
   `public` folder you want, not the one above it — that one holds notes that
   are not part of the website.
3. Drag the **whole `public` folder** onto the dashed drop zone on that page.
   Drag the folder itself — not the files inside it, and not a zip. Every page
   has to go up together, or the links will lead nowhere.
4. Wait about 20 seconds. Netlify gives you a live URL like
   `https://thundering-marzipan-8a2f1c.netlify.app`. **That page is already
   public — anyone with the link can open it.**
5. Click **"Claim this site"** and make a free account (email or GitHub login).
   Do this within 24 hours or the site expires.

### Giving it a nicer address

Free subdomain — in Netlify: **Site configuration → Change site name**, and type
something like `alexzhong`. You get `alexzhong.netlify.app`.

Your own domain (e.g. `alexzhong.com`) — costs roughly $10–15/year:

1. Buy the domain at **Namecheap**, **Cloudflare Registrar**, or **Porkbun**.
2. In Netlify: **Domain management → Add a domain** → type the domain you bought.
3. Netlify shows you two or four **nameserver** addresses. Copy them.
4. At the registrar where you bought the domain, find **Nameservers** / **DNS**
   and replace what's there with Netlify's.
5. Wait. Usually 15 minutes, occasionally a full day. HTTPS turns itself on.

### Updating the site later

Edit the files on your Mac. Then in Netlify: **Deploys → Drag and drop your site
folder here**, and drag the folder in again. The new version replaces the old.

---

## Route B — GitHub Pages (free forever, keeps a history of every change)

Slightly more setup, but nothing expires and you get version history.

1. Make a free account at **https://github.com**.
2. Download **GitHub Desktop** from https://desktop.github.com — this is what
   saves you from the command line.
3. In GitHub Desktop: **File → New Repository**.
   - Name: `alexzhong.github.io` — use **your own** GitHub username, exactly,
     then `.github.io`. The name is what makes this work.
   - Local path: pick where it goes; it creates a new folder.
   - Click **Create Repository**.
4. In Finder, copy the **contents of `public/`** — every `.html` file plus
   the `css`, `js` and `assets` folders — into that new repository folder.
   GitHub Pages can only publish from the repository root or a folder named
   `docs`, so unlike Cloudflare it cannot be pointed at `public/` as it
   stands. Copying the contents up a level is the way around that.
5. Back in GitHub Desktop you'll see the files listed. Type anything in the
   **Summary** box, click **Commit to main**, then **Publish repository**.
   Untick **Keep this code private**.
6. On github.com, open the repository → **Settings → Pages**. Under *Source*
   choose **Deploy from a branch**, branch **main**, folder **/ (root)**, Save.
7. Wait 1–2 minutes, then visit **`https://yourusername.github.io`**.

To update: change files in that folder, then in GitHub Desktop write a summary,
**Commit to main**, **Push origin**. Live in about a minute.

---

## Which to pick

- **Just want it live today** → Netlify Drop.
- **Want it permanent and free, and don't mind 15 minutes of setup** → GitHub Pages.

Both give you free HTTPS. Both are genuinely free at this size.

---

## Before you publish — a short checklist

- [ ] Replaced every "Project Name", "University Name" and placeholder paragraph
- [ ] Degree line on the home page says your real degree and dates
- [ ] `you@example.com` changed to your real address
- [ ] Each project page filled in, or its row removed from `projects.html`
- [ ] `cv.html` filled in — it's the version people read
- [ ] `assets/resume.pdf` added, or the PDF link removed from the Résumé row and the CV page
- [ ] `assets/portrait.jpg` added, or the avatar circle removed
- [ ] `<title>` and the `og:` description say something true
- [ ] Clicked every nav link and every project row on the live site
- [ ] Opened it on your phone
- [ ] Decided whether your email should be public at all — it will be scraped.
      Swapping that row for a LinkedIn link is the usual alternative.
