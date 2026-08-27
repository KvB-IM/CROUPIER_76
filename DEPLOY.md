# CROUPIER — deploy to Vercel on croupier76.com

Static site. No build step, no dependencies, no backend. Just files.

---

## 1. Deploy to Vercel

**Option A — Vercel dashboard (no command line)**

Vercel's dashboard needs a Git repo, so if you want the pure drag-and-drop route use Option C instead.

**Option B — Vercel CLI (fastest, ~60 seconds)**

Unzip this folder, then from inside it:

```
npm i -g vercel
vercel login
vercel --prod
```

Accept the defaults when it asks. When it asks for the output/root directory, press Enter — the site lives at the root.

Important: log in as the account that owns the team where you want this to live. The token wired into my session only has permission to read, not to create deployments, which is why I can't push it for you.

**Option C — GitHub (best long term)**

1. Create a new empty repo on GitHub, e.g. `croupier76`
2. Upload these files (drag the unzipped contents into GitHub's web uploader)
3. In Vercel: Add New → Project → import that repo
4. Framework Preset: **Other**. Build Command: **leave empty**. Output Directory: **leave empty**
5. Deploy

After this, any edit you push to GitHub redeploys the site automatically.

---

## 2. Attach croupier76.com

In Vercel: your project → **Settings → Domains → Add**.

Add both:

- `croupier76.com`
- `www.croupier76.com`

Set `croupier76.com` as the primary and let `www` redirect to it.

---

## 3. Point GoDaddy DNS at Vercel

In GoDaddy: **My Products → croupier76.com → DNS → Manage Zones**.

Delete GoDaddy's default parking records first — there is usually an `A` record on `@` pointing at a GoDaddy IP and a `CNAME` on `www` pointing to their parked page. Both must go.

Then add:

| Type  | Name | Value                  | TTL      |
| ----- | ---- | ---------------------- | -------- |
| A     | @    | `76.76.21.21`          | 600      |
| CNAME | www  | `cname.vercel-dns.com` | 600      |

Save. Vercel will show "Valid Configuration" within a few minutes, usually under ten. It issues the SSL certificate automatically once DNS resolves — don't buy an SSL certificate from GoDaddy.

If Vercel shows you different values than the ones above, use Vercel's — they occasionally rotate the anycast IP.

---

## 4. Confirm it's right

- `https://croupier76.com` loads with a padlock
- `https://www.croupier76.com` redirects to the bare domain
- `https://croupier76.com/robots.txt` and `/sitemap.xml` both load
- Paste the URL into a Facebook post composer or an iMessage — the social preview card should show the boat, the title, and the price

---

## What's in here

```
index.html      the entire site, one page
styles.css      all styling
main.js         scroll reveals, lightbox, mobile nav
favicon.svg     tab icon
img/            36 gallery photos + 10 lifestyle/hero images, WebP, 2 sizes each
vercel.json     caching + security headers, clean URLs
robots.txt      allows all crawlers, points to sitemap
sitemap.xml     single-page sitemap
```

Fonts load from Google Fonts and Fontshare over CDN. Nothing else is external.

---

## Editing later

`index.html` is plain HTML — the price, phone number, and specs are all readable text you can change in any editor. The phone number appears in several places as `+18434857711` (call and text links) and as `843-485-7711` (visible text). Search and replace both if it ever changes.

---

## Two things to do after it's live

1. **Submit to Google.** Search Console → add `croupier76.com` → submit the sitemap. This is how you start outranking the stale third-party listings that still show the wrong price.
2. **Update the stale listings** to point here. Any broker page still showing $525,000 or a "Sold" status is costing you inbound.
