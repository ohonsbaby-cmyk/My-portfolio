# Charity Abohi — Product Designer Portfolio

A complete, production-ready static portfolio website for **Charity Abohi** — Product Designer, UI/UX Designer and Digital Experience Designer.

Built with plain **HTML, CSS and vanilla JavaScript** — no React, no build step, no npm install. Every piece of content is driven by one file (`content.js`).

---

## 1. Quick start

**Open it:** run the tiny local preview server (recommended — it behaves exactly like the live site):

```powershell
# from the project folder, Windows PowerShell
powershell -ExecutionPolicy Bypass -File .\tools\serve.ps1
# then open http://127.0.0.1:8765/
```

Double-clicking `index.html` also loads the site, but Chrome blocks self-hosted fonts and the web manifest on `file://` URLs, so the typography falls back to system fonts. Use the local server (or any static server such as `npx serve .`, VS Code "Live Server", etc.) while previewing. There is nothing to compile.

---

## 2. Files

### Everything the website needs (the deployable site)

| File / folder | What it is |
| --- | --- |
| `index.html` | Page shell, SEO/social meta tags, header, hero, section containers, modals |
| `styles.css` | Complete design system (colours, type, layout, components, responsive rules, print) |
| `script.js` | Renders every section from `content.js` + all interactions (menus, lightbox, dialogs, scroll-spy) |
| `content.js` | **Single source of truth** — all text, links, images and project data |
| `assets/fonts/` | Self-hosted Manrope + Inter (variable `.woff2`, latin subset) — no Google Fonts request |
| `assets/Charity-Abohi-CV.pdf` | Charity’s CV / résumé (one page, A4) — opened by every **Resume** link |
| `assets/img/` | Charity’s portrait (`charity-portrait.jpg`), logo/favicons, social share card (`og-image.jpg`); `portrait.svg` is the retired illustration placeholder |
| `assets/projects/` | Final optimised JPEGs for the six projects |
| `site.webmanifest` | App name, colours and icons for installing on a phone/desktop |
| `robots.txt` | Tells search engines the site can be indexed |
| `vercel.json` | Vercel config: clean URLs + security headers (ignored by other hosts) |
| `README.md` | This guide |

### Development-only (not needed by visitors)

| File / folder | What it is |
| --- | --- |
| `tools/serve.ps1` | Local static preview server used for testing |
| `tools/deploy-github.ps1` | Pushes the deployable files (everything listed above) as one commit to `ohonsbaby-cmyk/My-portfolio` through the GitHub REST API — no git needed; Vercel then redeploys automatically |
| `tools/source/` | Untouched Behance originals and working files used to produce the final JPEGs (~30 MB — safe to delete or keep out of your deployment) |
| `tools/process-assets.ps1` | Re-creates every final image in `assets/projects/` from `tools/source/` |
| `tools/make-sheets.ps1` | Builds contact-sheet previews of `tools/source/` originals (used while choosing crops) |
| `tools/rentease-cover.html` | Design source of the RentEase placeholder cover |
| `tools/og-card.html` | Design source of `assets/img/og-image.jpg` (1200×630 social card, uses `charity-portrait.jpg`) |
| `.openchamber/` | Screenshots captured during testing — not part of the site |

When you publish, you only need `index.html`, `styles.css`, `script.js`, `content.js`, `site.webmanifest`, `robots.txt` and `assets/`. Uploading the whole folder also works; the extra folders are simply never requested by the page.

---

## 3. Editing the site

Almost everything lives in **`content.js`**. Open it in any text editor, change the value between the quotes, save, refresh. The file is commented section by section and uses plain JavaScript objects (`window.PORTFOLIO = { … }`).

### Common tasks

| I want to change… | Edit this in `content.js` | Notes |
| --- | --- | --- |
| Name, roles, location, availability | `profile.name`, `profile.roles` | Header, hero, footer, résumé label and browser tab title update automatically |
| Email or phone | `profile.email`, `profile.phoneDisplay`, `profile.phoneHref` | Every email button updates, including the pre-filled subject/body (`profile.emailSubject`, `profile.emailBody`) |
| Behance / LinkedIn URLs | `profile.behance`, `profile.linkedin` | Used in hero, about, contact and footer |
| Hero headline | `profile.tagline` | Words after “That ” are highlighted in teal |
| Hero supporting copy & intro | `profile.heroCopy`, `profile.heroIntro` | |
| Availability card / stats strip | `profile.availability`, `heroStats[]` | Set `profile.openToWork: false` to hide the floating “Available for work” card |
| Skill ticker | `tickerItems[]` | |
| About section | `about` | `paragraphs[]`, `philosophy`, `pillars[]` (3 cards with icon names), `beyond[]` |
| Skills & tools | `skills.items[]`, `skills.tools[]`, `skills.toolsNote` | Skill cards use text only — there are deliberately no percentage bars. Tools accept `icon` names: `figma`, `figjam`, `canva`, or any icon from the built-in set (`search`, `pen`, etc. — see `ICONS` in `script.js`) |
| Design process | `process.steps[]` | Each step has `name`, `text`, `icon` (e.g. `compass`, `target`, `bulb`, `pen`, `badgeCheck`) |
| Projects | `projects[]` | Order in the array = order on the page. See below |
| Contact section | `contact.eyebrow`, `contact.heading`, `contact.text` | The words after “? ” are highlighted in teal |
| Résumé snapshot | `resume` | Shown in the “Resume at a glance” dialog when no PDF is linked |
| Footer tagline | `footer.tagline` | Copyright year is generated automatically |

> **Also in `index.html`:** the `<title>`, meta description, Open Graph/Twitter tags and the static hero text (used before JavaScript runs) are written there for SEO. Update them if you change the name, headline or positioning significantly. `script.js` rewrites the visible name, role, headline and browser title from `content.js` at load, so the page and the config never disagree.

### 3.1 The portrait

The hero shows Charity’s photo, `assets/img/charity-portrait.jpg` — a 4:5 crop (800×1000 px, ~125 KB) prepared from the updated photo she supplied in January 2027. `profile.portrait`, `profile.portraitAlt` and `profile.portraitIsPlaceholder: false` in `content.js` point to it, and the social card `assets/img/og-image.jpg` uses the same photo.

To use a different photo:

1. Save it over `assets/img/charity-portrait.jpg` (keep the filename; portrait crop about **4:5**, e.g. 800×1000 px, under ~200 KB) — or save under a new name and update `profile.portrait` in `content.js`.
2. Update `profile.portraitAlt` so it describes the new photo.
3. Optional: re-capture the social card from `tools/og-card.html` (§8).

The old illustrated placeholder (`assets/img/portrait.svg`) is no longer used; setting `portrait: "assets/img/portrait.svg"` and `portraitIsPlaceholder: true` would restore it.

### 3.2 RentEase cover (placeholder today)

The RentEase Behance case study has **no publicly viewable modules** (the project is age/owner-gated), so no real cover image could be downloaded. Its card uses a clearly labelled placeholder cover (`assets/projects/rentease/cover.jpg`, 1400×1050) with a visible “Placeholder cover” badge and the note “Concept visual — real cover on Behance”.

To swap in the real cover:

1. Save the cover as `assets/projects/rentease/cover.jpg` (recommended **4:3**, e.g. 1400×1050, under ~250 KB).
2. In `content.js` → `projects` → the `rentease` object:
   ```js
   coverRatio: "4 / 3",              // or the real image's ratio, e.g. "16 / 9"
   coverAlt: "Describe the real cover image",
   coverIsPlaceholder: false,
   placeholderNote: "",
   ```
3. Optional: add real screens to its `gallery: [ { src, label, alt, caption }, … ]`. When `gallery` is empty no “Preview Screens” button is shown; as soon as it has entries the button appears.

The other five projects use real covers: four captured from their public Behance case studies and Amrite Collections captured from its live website.

### 3.3 Add or swap project images

- Each project lives in `projects[]` with `id`, `name`, `subtitle`, `category`, `description`, `role`, `team`, `tools`, `cover`, `coverAlt`, `behanceUrl`, optional `recognition`, optional `extraMeta[]` and `gallery[]`. To link a project to a live website instead of Behance, set `url` (and optionally `linkLabel` / `linkSr` for the button text and screen-reader label) — see the `amrite` entry.
- **Cover:** overwrite `assets/projects/<id>/cover.jpg` (keep the filename) or change `cover` + `coverAlt` (+ `coverRatio`, `coverWidth`, `coverHeight` if it is not 808×632).
- **Gallery slides:** each entry is `{ src, label, alt, caption }`. `label` is the small uppercase tag, `caption` is the sentence under the image. Slides appear in the same order in the lightbox. The cover is not repeated automatically.
- **Alt text matters:** describe what is actually in the image (it is read by screen readers and shown if an image fails to load).
- **Image tips:** JPEG, sRGB, longest side 1200–1600 px, quality ~82–86, under ~250 KB. Gallery images open in a lightbox (`object-fit: contain`), so any ratio works; keep the cover close to 808:632 for a tidy grid (Amrite Collections uses 1440×900, 16:10).
- **Tools / team / role:** these are factual credits. Only list what the case study itself states; leave `tools: ""` to hide the row.

### 3.4 The CV / résumé PDF

Every **Resume** link (desktop nav, mobile menu and footer) opens `assets/Charity-Abohi-CV.pdf` in a new tab. The PDF is the exact file Charity supplied; it is wired up through `profile.resumeUrl` in `content.js`:

```js
resumeUrl: "assets/Charity-Abohi-CV.pdf"
```

- **To update the CV:** overwrite `assets/Charity-Abohi-CV.pdf` with the new PDF (keep the filename), or save under a new name and change `resumeUrl`.
- **To use a different path:** `resumeUrl` is relative to the site root (e.g. `"assets/my-cv.pdf"`).
- **Fallback dialog:** if `resumeUrl` is set back to `""`, the Resume links open the built-in “Resume at a glance” dialog instead, built from `content.js → resume` (kept in sync with the CV).

### 3.5 Replacing the logo

The logo is a simple “C” monogram on a navy-to-royal-blue rounded square. It exists in three places: the inline SVG in `index.html` (header + `assets/img/favicon.svg`), the PNG icons in `assets/img/` (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), and the social card `assets/img/og-image.jpg`. Replace those files (keeping the names/sizes) to rebrand; the header mark is the `.brand__mark` SVG in `index.html`.

### 3.6 Portrait / cover / share image: quick reference

| Asset | Size | File |
| --- | --- | --- |
| Portrait | 4:5 (800×1000) | `assets/img/charity-portrait.jpg` |
| CV / résumé | A4 PDF | `assets/Charity-Abohi-CV.pdf` |
| Project covers | 808×632 (ratio 808 / 632); RentEase 1400×1050; Amrite Collections 1440×900 | `assets/projects/<id>/cover.jpg` |
| Gallery screens | 1000–1400 px wide | `assets/projects/<id>/*.jpg` |
| Social share card | 1200×630 | `assets/img/og-image.jpg` |
| Favicons | 32, 180, 192, 512 px | `assets/img/` |

---

## 4. What is real, what is placeholder

Everything factual on this site was taken from Charity’s public **Behance** profile and case studies, her **LinkedIn** profile, the **CV and photos she supplied** (added December 2026 and January 2027), and the **Amrite Collections live website** she designed (added January 2027). Nothing was invented — no clients, metrics, awards or dates were added.

**Verified and real**

- Name, positioning, the three role titles, contact email, phone number, Behance and LinkedIn URLs.
- Portrait photo (`assets/img/charity-portrait.jpg`) and CV (`assets/Charity-Abohi-CV.pdf`) — both supplied by Charity. The CV content (3+ years’ experience; roles at Designcave, Analytica Haven, Tech4Dev and Vans Foundation Tech Stars; LL.B from Ambrose Alli University, 2011; certifications; skills and tools) is mirrored in the résumé fallback dialog.
- The five Behance case studies, in the requested order, with their exact Behance URLs:
  1. RentEase — Smart Rental Mobile App (`/gallery/250908787/…`)
  2. EcoLoop — Sustainable Waste Management (`/gallery/251094997/…`), including its “Top 15 Real-World Solutions — Women Techsters Fellowship” recognition
  3. Zavixo (`/gallery/259520559/…`)
  4. Tendali — AI-Powered Caregiving App (`/gallery/241814539/…`), including 14 weeks / 52 screens and team of 5
  5. Choprite — Nutritional App (`/gallery/222807581/…`)
  6. Amrite Collections — Luxury Jewellery & Accessories E-Commerce (`https://amritecollections.vercel.app/index.html`) — live website added January 2027; its card cover and lightbox screens are screenshots of the live site.
- Project names, short descriptions, categories, teams, tools and stats shown on the Behance cards are drawn from each Behance case study; Amrite Collections’ description and screens come from its live website. All projects show the role **Product Designer**.

**Placeholders (clearly labelled, easy to replace)**

| Item | Why | How to swap |
| --- | --- | --- |
| RentEase cover | Real cover/modules not publicly viewable (gated on Behance) | §3.2 |
| Logo monogram | Designed for this site from her initials (no logo file was supplied) | §3.5 |

The portrait and the CV are real files supplied by Charity — they are no longer placeholders. The résumé snapshot dialog still exists in the code, but only appears if `profile.resumeUrl` is cleared.

**Notes on images**

- Covers/screens for EcoLoop, Zavixo, Tendali and Choprite are real assets captured from the public Behance case studies, cropped and re-encoded to JPEG (`tools/process-assets.ps1` documents every crop). Tiny Behance UI text inside a screenshot may not be legible at thumbnail size — the lightbox shows the full-resolution version.
- Tendali’s cover was recomposed from the same real title artwork to avoid cutting a credits line in half; its full title slide is the first lightbox image.
- Behance’s RentEase page is behind an age/owner gate and returned no modules, so no real RentEase screens exist on this site.
- Charity’s portrait was resized from her supplied photo to a 4:5, 800×1000 JPEG with metadata stripped; the social share card was regenerated from `tools/og-card.html` using the same photo. The portrait and social card were refreshed in January 2027 with the updated photo she supplied.
- Amrite Collections’ cover (`assets/projects/amrite/cover.jpg`, 1440×900) and six gallery screens (`hero`, `categories`, `collections`, `product`, `story`, `mobile`) are screenshots of the live site at `https://amritecollections.vercel.app/index.html`, captured at desktop (1440×900) and mobile (390×844) widths.

---

## 5. Publishing the site

The site is pure static files, pushed to GitHub and deployed on Vercel:

- **Live site:** <https://charityabohi.vercel.app/>
- **Repository:** <https://github.com/ohonsbaby-cmyk/My-portfolio> — branch `main`
- **Vercel project:** `charityabohi` (team `empress-project`), connected to the repo

`vercel.json` is part of the repo and is read by every deployment (clean URLs + security headers).

### Option A — Vercel (already set up)

The repo is already imported into Vercel: **every push to `main` triggers a new production deployment automatically** (usually live in under a minute). Other branches get preview URLs.

To re-create the setup on another Vercel account: <https://vercel.com/new> → Import Git Repository → `ohonsbaby-cmyk/My-portfolio` → leave every setting at its default (Framework Preset **Other**, no build command, no output directory) → **Deploy**. Add a custom domain under Project → Settings → Domains (see §6).

### Option B — GitHub Pages (free, one toggle in the repo)

1. Open <https://github.com/ohonsbaby-cmyk/My-portfolio/settings/pages>.
2. Under **Build and deployment** choose Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → **Save**.
3. In about a minute the site is live at <https://ohonsbaby-cmyk.github.io/My-portfolio/>.
4. Updating = commit new files to `main` (or run `tools/deploy-github.ps1 -Repo My-portfolio`, below).

> The repo contains `.nojekyll`, so GitHub serves the files as-is without a Jekyll build. `vercel.json` is ignored by GitHub Pages and harmless there.

### Option C — Netlify Drop (fastest without connecting an account)

1. Go to <https://app.netlify.com/drop>.
2. Drag the **project folder** into the drop zone.
3. Netlify gives you a live `https://<random-name>.netlify.app` URL in seconds. Create a free account to keep it and rename the site, or connect it to GitHub for automatic deploys.

### Option D — Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages → Create → Pages** → connect the GitHub repo `My-portfolio` (or upload the folder).
2. Framework preset: **None**; build command: empty; output directory: `/`. Deploy.

### Publishing changes from this computer

`tools/deploy-github.ps1` uploads every deployable file (52 at the time of writing: the site root files plus `assets/**`) to `ohonsbaby-cmyk/My-portfolio` through the GitHub API — no git or build tools needed. It reads the GitHub token from the `GITHUB_TOKEN` environment variable if one is set, and otherwise from `tools/.env` (already set up on this computer):

```text
GITHUB_TOKEN=github_pat_...
```

`tools/.env` is ignored by git (see `.gitignore`), is never part of the uploaded files and must stay private — do not paste its contents into the site, a chat or a commit. The token is a fine-grained token for `ohonsbaby-cmyk/My-portfolio` with **Contents: Read and write** (add **Pages: Read and write** if you want the script to switch on GitHub Pages by itself).

After editing `content.js`, text or images, publish with:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\deploy-github.ps1 -Repo My-portfolio -Message "Update portfolio"
```

The script creates one commit on `main` (the first run seeds an empty repo automatically), tries to turn on GitHub Pages when the token allows it, prints the live URL, and never prints or stores the token. To rotate the token, create a new one on GitHub and replace the value in `tools/.env`.

After a successful push, Vercel picks up the new commit on `main` and redeploys <https://charityabohi.vercel.app/> automatically — wait about 30–60 seconds, then hard-refresh (`Ctrl+F5`). The deployment status is visible under the commit on GitHub (the “Vercel” check) or at <https://vercel.com/empress-project/charityabohi>.

---

## 6. Connecting your custom domain

Buy or use an existing domain (e.g. `charityabohi.com`) from any registrar (Namecheap, GoDaddy, Cloudflare Registrar, etc.).

**Step 1 — Add the domain in your host's dashboard**

- **Netlify:** Site configuration → Domain management → Add a domain → enter `charityabohi.com` (and `www.charityabohi.com`).
- **Vercel:** Project → Settings → Domains → Add.
- **GitHub Pages:** Settings → Pages → Custom domain → enter `www.charityabohi.com` (or the apex) → Save. This creates a `CNAME` file in the repo.
- **Cloudflare Pages:** Project → Custom domains → Set up a custom domain.

**Step 2 — Point DNS at your host** (in your registrar's DNS settings; typical records — always confirm the exact values shown in your host's dashboard, as they can change):

| Host | Apex domain `charityabohi.com` | `www` subdomain |
| --- | --- | --- |
| **Netlify** | `A` record → `75.2.60.5` (or use Netlify DNS) | `CNAME` → `your-site.netlify.app` |
| **Vercel** | `A` record → `76.76.21.21` | `CNAME` → `cname.vercel-dns.com` |
| **GitHub Pages** | four `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | `CNAME` → `<username>.github.io` |
| **Cloudflare Pages** | usually handled automatically when the domain is on Cloudflare DNS; otherwise `CNAME` / `ALIAS` → `<project>.pages.dev` (Cloudflare flattens CNAME at apex) | `CNAME` → `<project>.pages.dev` |

Remove any conflicting old `A`, `AAAA` or parking records. DNS changes can take from a few minutes up to 24–48 hours.

**Step 3 — HTTPS**

Once DNS resolves, each host issues a free TLS certificate automatically (Let's Encrypt). In Netlify/Vercel/Cloudflare, enable “Force HTTPS” / “Always use HTTPS”. GitHub Pages: tick **Enforce HTTPS** after the certificate is issued.

**Step 4 — Tell the page its final address**

The page currently points its canonical/Open Graph URLs at the Vercel address `https://charityabohi.vercel.app/`. If you connect a custom domain (e.g. `charityabohi.com`), update these four lines in `index.html` `<head>` to the new address and push again:

```html
<link rel="canonical" href="https://charityabohi.com/">
<meta property="og:url" content="https://charityabohi.com/">
<meta property="og:image" content="https://charityabohi.com/assets/img/og-image.jpg">
<meta name="twitter:image" content="https://charityabohi.com/assets/img/og-image.jpg">
```

Social platforms (LinkedIn, X, WhatsApp, Slack) need absolute URLs to show the preview card image.

The structured data (JSON-LD: `Person`, `ProfilePage`, `ItemList`) is generated at runtime from `content.js` and automatically uses whatever domain the page is served from, so it needs no editing.

---

## 7. Accessibility, performance & testing

**Built in**

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, one `h1`, logical heading order.
- Visible keyboard focus rings, full keyboard support in the lightbox (← → Home End Esc) and dialogs (native `<dialog>` with focus management, Esc and backdrop click to close), ARIA labels on icon buttons and live regions for the slide counter and copy-email toast.
- Colour pairings chosen for WCAG AA contrast on the navy/blue/teal palette; `prefers-reduced-motion` disables reveal/ticker/smooth-scroll motion; print stylesheet included.
- Fully responsive: tested at 1440×900, 768×1024 and 390×844. Desktop navigation becomes a dropdown menu at ≤ 980 px; layouts reflow at 900, 680, 600 and 420 px.
- Performance: no frameworks, no external requests, self-hosted variable fonts (~71 KB total), lazy-loaded below-the-fold images with explicit dimensions (no layout shift), ~3.9 MB total site weight.

**Tested during the build**

- Desktop 1440×900, tablet 768×1024, mobile 390×844: hero with the real portrait, projects, about, skills, process, contact, footer, Resume → CV PDF link, lightbox, mobile menu (open, link click, Esc, outside click). The résumé fallback dialog was tested before the CV was added.
- All five Behance project links, the Amrite Collections live-site link, the Behance profile and the LinkedIn profile open the correct pages; all `mailto:` buttons target `charitydesign12@gmail.com` with the pre-filled subject/body; `tel:` uses `+2348168884379`.
- Lightbox for every gallery (EcoLoop 3, Zavixo 4, Tendali 6, Choprite 6, Amrite Collections 6): open, next/prev, thumbnails, counter, Esc/backdrop close.
- Local HTML validated while rendered: no `undefined`, `NaN`, `[object Object]` or missing asset references; zero console errors; JSON-LD parses.
- December 2026 update: portrait photo, CV PDF, absolute canonical/OG URLs and regenerated social card added; verified locally and on the live Vercel deployment.
- January 2027 update: new portrait photo (and regenerated social card) and the Amrite Collections project (live-site link, cover and six gallery screens) added; verified locally and on the live Vercel deployment.

---

## 8. Developer tools (optional)

You never need these to run the site; they document how the images were produced.

| Tool | Purpose |
| --- | --- |
| `tools/serve.ps1 [-Port 8765] [-Root <folder>]` | Minimal local static server (Windows PowerShell, `HttpListener`) used for preview/testing |
| `tools/process-assets.ps1` | Rebuilds all site JPEGs in `assets/projects/` from `tools/source/` (cover crops, gallery crops, Tendali cover composition) |
| `tools/make-sheets.ps1` | Slices the tall Tendali original and builds labelled contact sheets in `tools/source/sheets/` for picking crops |
| `tools/rentease-cover.html` | The HTML mockup rendered to `assets/projects/rentease/cover.jpg` (1400×1050) — edit and re-capture if you want to restyle the placeholder |
| `tools/og-card.html` | The HTML design rendered to `assets/img/og-image.jpg` (1200×630) — edit and re-capture to update the social card |

**Re-capture HTML → PNG/JPG with headless Chrome or Edge:**

```powershell
& "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars `
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3500 `
  --user-data-dir="$env:TEMP\ca-chrome" --screenshot="og-raw.png" "file:///C:/path/to/tools/og-card.html"
```

Then open `og-raw.png` and export as JPEG, or use `System.Drawing` in PowerShell.

---

## 9. Troubleshooting

- **Edits don't show up:** hard-refresh (`Ctrl+F5`). The site has no build cache, but browsers cache CSS/JS/images.
- **Fonts look like a default system font:** you opened `index.html` directly (`file://`). Chrome blocks self-hosted fonts on `file://` URLs — preview through a local server (`tools/serve.ps1`) or the live site.
- **A project image is missing:** check the path is relative to the site root (`assets/projects/...`), case-sensitive on Netlify/Vercel/GitHub Pages (`cover.jpg` ≠ `Cover.JPG`).
- **Email button opens the wrong address:** change `profile.email` in `content.js` (all buttons update), and update the `<noscript>` fallback in `index.html`.
- **Hero headline out of sync in search results:** `index.html` `<title>`/meta description/OG tags contain the static text search engines and social bots read — update those by hand as well.
- **Social preview has no image:** `og:image` must be an absolute `https://…` URL (§6, Step 4).
- **Resume button opens a dialog instead of your PDF:** set `profile.resumeUrl` in `content.js` (§3.4).
- **"Placeholder cover" badge still on RentEase:** set `coverIsPlaceholder: false` and clear `placeholderNote` in `content.js` after swapping the image.
