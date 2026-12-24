# Putting this on the internet

**Currently chosen route: Cloudflare Pages.** See below. The Netlify and
GitHub Pages routes further down still work and are kept as alternatives.

---

## Route C — Cloudflare Pages (chosen; free, auto-deploys from GitHub)

The repository is already on GitHub at
**https://github.com/Oninelol/Personal-Website**, production branch **main**.
Cloudflare Pages watches that branch and rebuilds whenever you push.

### Build settings

This site has **no build system** — no `package.json`, no bundler, no
generator. It is hand-written HTML, CSS and one JavaScript file. So the
build settings are deliberately empty, and that is correct, not an oversight:

| Setting | Value |
| --- | --- |
| Framework preset | **None** |
| Build command | **(leave completely empty)** |
| Build output directory | **public** |
| Root directory | **/** (leave default) |
| Production branch | **main** |
| Environment variables | none |

If Cloudflare asks for a Node version or install command, leave both unset.
Giving it a build command would make the deploy fail, since there is nothing
to run.

### Project name

The project name decides the free address. **`alexzz`** gives
`https://alexzz.pages.dev`. Project names are globally unique across all
Cloudflare accounts, so the name is only confirmed free at the moment you
create it.

### How future pushes update the site

1. Edit files on your Mac.
2. Commit and push to `main` (GitHub Desktop: *Commit to main*, then *Push origin*).
3. Cloudflare sees the push and deploys. Live in roughly 30 seconds, since
   there is no build step to run.

Pushes to any **other** branch, and pull requests, get their own preview URL
instead of touching the live site. That is a free way to look at a change
before it goes public.

### Analytics — do not paste the script in by hand

Turn it on in the dashboard: **Workers & Pages → the project → Metrics →
enable Web Analytics**. Cloudflare injects the measuring snippet itself on the
next deployment, so **after enabling it you must redeploy** — *Deployments →
Retry deployment*, or push any commit — before numbers start arriving.

Pasting the beacon `<script>` into the HTML as well is the one real mistake
available here: the page would then report every visit twice, and the counts
would quietly be double. There is deliberately **no** analytics tag anywhere in
this repository. Keep it that way.

### Two behaviours worth knowing

- **Cloudflare rewrites `.html` out of the address bar.** A request for
  `/projects.html` is redirected to `/projects`. Every internal link in this
  site is written as `projects.html`, so each click costs one extra redirect.
  Nothing breaks, and old links keep working. The links are left with their
  `.html` on purpose: strip it and the pages stop opening correctly when you
  double-click a file on your own Mac, which is worse than a redirect nobody
  can perceive.
- **`404.html` is picked up automatically.** A wrong address shows the site’s
  own styled page rather than a generic Cloudflare one.

### What is served, and what is not

The build output directory is **`public`**, not the repository root. Only what
is inside `public/` reaches the internet:

```
personal_website/
├─ public/          ← served at alexzz.pages.dev
│  ├─ *.html
│  ├─ css/  js/  assets/
└─ DEPLOY.md       ← never served
   EDIT-ME.md      ← never served
   scripts/        ← never served
```

This is why the output directory matters more than it looks: anything you drop
in the repository root later — notes, drafts, a scratch file — is automatically
not published. You do not have to remember to exclude it. Previously the root
*was* the output directory, which would have put `EDIT-ME.md` and its list of
unfinished placeholders on the public web.

One leftover: `public/assets/README.txt` is a one-line author note that still
sits inside the served tree, because it describes that folder. It says only
where to put the portrait and the PDF. Delete it if you would rather it were
not there.

These files are published and unused by any page: `assets/circuit-left.svg`,
`assets/circuit-right.svg`, `assets/circuit-chip.svg`,
`scripts/generate_circuits.py`, `assets/README.txt`. About 21 KB in total.
Harmless, and kept in case the circuit design is ever revived.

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
