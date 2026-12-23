# Daniel Diaz-Rivera · Portfolio

A static site with no build step, built like a game front end: a main menu with a live preview, sub-screens entered with a wipe, Back / Esc to return. Open `index.html` through any web server, or push to a GitHub Pages repo.

## Editing content

All text, projects, documents and links live in `content.js`.

- **Add a project:** add an entry to `projects` (`tier` 1 = featured, 2 = major, 3 = supporting) and a matching entry in `caseStudies`.
- **Add a production document:** add an entry to `docs` with a `phase` (`plan`, `track`, `quality`) and an `href` to the file.
- **Change the menu status line or the experience preview:** edit `person.now` and `timeline`.
- **Menu options and their preview panels:** `MENU` and `stageFor()` in `app.js`.

Case-study blocks are typed (`text`, `points`, `patch`, `video`, `sprints`, `pipeline`, `gallery`, `decisions`, `goals`, `docs`, `quote`). Copy an existing block to add one. A block's `kicker` becomes its label in the chapter strip at the top of the case study.

## Colours

The base palette in `styles.css` (`:root`) matches the Resume: brown ground `#5b4d44`, cream paper `#fff8f1`, ink `#1a1a1a`, plus a gold highlight `#e9c46a`. Each project has its own game palette in a `body[data-theme='<project id>']` block, applied on the level-select screen and that project's case study. Add a block with the same variables when you add a project.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: top bar, screen container, wipe, drawer and quick brief |
| `styles.css` | Design tokens and all styles |
| `app.js` | Renders content, routing (`#projects`, `#production`, `#experience`, `#about`, `#contact`, `#work-<id>`), interactions |
| `sfx.js` | Synthesized UI sound, off by default (M toggles) |
| `assets/` | Images (WebP), video (MP4), resume PDF |

## Run locally

```
python3 -m http.server 8000
```

## Deploy to GitHub Pages

The site lives in the public repo `DanDiazRivera.github.io`. In **Settings > Pages**, set the source to *Deploy from a branch*, branch `main`, folder `/ (root)`. Every push to `main` republishes https://dandiazrivera.github.io within a minute or two.

## Search and sharing

- `index.html` carries the title, description, canonical URL, Open Graph and Twitter tags, and Person structured data.
- `robots.txt` and `sitemap.xml` point search engines at the site. After the first deploy, add the site in Google Search Console and submit `sitemap.xml`.
- `assets/img/og-card.jpg` (1200x630) is the preview image shown when the link is shared.
- If a custom domain is added, replace `https://dandiazrivera.github.io` in `index.html`, `robots.txt` and `sitemap.xml`, and add a `CNAME` file containing the domain.

## Resume

Replace `assets/DiazRivera_Resume.pdf` (keep the file name) and regenerate `assets/img/resume-thumb.webp` from its first page. Resume links open the PDF in the browser's viewer, which works on desktop and mobile.
