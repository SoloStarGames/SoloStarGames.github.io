# Solo Star Games website

A static site (plain HTML, CSS and a little JS) for GitHub Pages. No build step.

| File | What it is |
| --- | --- |
| `content/` | **All the page text.** Edit these files to change what the site says |
| `index.html` | The page layout (no text to edit here) |
| `content.js` | Puts the text from `content/` into the page |
| `style.css` | Styles, using the brand colours and Fredoka from `../Branding` |
| `sky.js` | The twinkling star background and the footer year |
| `assets/` | Logo, icons, fonts and game art |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Editing the text

Each section of the page has its own file in `content/`:

| File | Section |
| --- | --- |
| `site.json` | Menu labels and footer name |
| `hero.json` | Tagline and button under the big logo |
| `games.json` | Games heading, and which game cards to show, in order |
| `games/<game>.json` | One game card: name, status, picture, description, facts, buttons |
| `about.json` | About heading and paragraphs |
| `contact.json` | Contact heading, text, email, social links, and `copied` (the message the email button shows after copying the address) |

The files are JSON, so keep the quotes and commas as they are: text goes between `"double quotes"`, and every item in a list except the last ends with a comma. To use a `"` inside a text, write `\"`. If a file breaks, the page shows a red bar at the top naming the file.

- **New paragraph**: add another `"..."` entry to `paragraphs` (about) or `description` (a game).
- **New game**: copy `games/sundown-laundromat.json` to a new file, edit it, put its art in `assets/games/<game>/`, and add the file name to the `games` list in `games.json`.
- **Button style**: `"style": "ghost"` makes the outlined button; leave it out for the solid blue one.

The browser tab title and the text shown when the link is shared (the `<title>` and `<meta>` lines at the top of `index.html`) stay in `index.html`, because search engines and link previews read them before any script runs.

## Before publishing, replace the placeholders

- **Email** (`contact.json`): `hello@solostargames.com` is a placeholder.
- **Social links** (`contact.json`): Steam, itch.io, Bluesky and Discord all point at `#`.
- **Store buttons** (`games/sundown-laundromat.json`): "Wishlist on Steam" points at the contact section until the store page exists.
- **Game facts** (`games/sundown-laundromat.json`): check genre, platforms and release.
- **Review sheets**: `assets/games/sundown/_preview_*.png` aren't used by the page, but anything in this folder gets published. Move them out before pushing if you don't want them public.

## Impressum and Datenschutz

`impressum.html` and `datenschutz.html` are plain HTML, not loaded from `content/`, so they stay readable even if JavaScript is off or a content file breaks. Both are linked from the footer of every page.

- Replace every `[bracketed placeholder]` (name, postal address, phone, your state's data protection authority, the date).
- The Umsatzsteuer section is commented out in `impressum.html` because no USt-IdNr. or W-IdNr. has been issued yet. Uncomment it when one arrives (a USt-IdNr. alone is enough).
- If you add a devlog or news, uncomment the "§ 18 Abs. 2 MStV" block in `impressum.html`.
- If you add a contact form, analytics, a YouTube video or a Steam widget, `datenschutz.html` must be extended first.

## Preview locally

```powershell
python -m http.server 8411 --directory website
```

Then open http://localhost:8411. Opening `index.html` by double-clicking it won't work: the browser blocks loading the `content/` files from disk, so the page shows no text. Always preview through the local server.

## Publish on GitHub Pages

1. Create an empty public repo on GitHub. Name it `<your-username>.github.io` to get the site at `https://<your-username>.github.io`, or any other name to get `https://<your-username>.github.io/<repo>`.
2. From this `website` folder:

   ```powershell
   git init -b main
   git add .
   git commit -m "Studio website"
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```

3. On GitHub: **Settings > Pages > Build and deployment > Source: Deploy from a branch**, branch `main`, folder `/ (root)`, Save. The site is live in a minute or two.

## Custom domain (optional)

Add the domain under **Settings > Pages > Custom domain**, then point DNS at GitHub Pages (a `CNAME` record to `<your-username>.github.io` for a subdomain like `www`, or GitHub's A records for the bare domain). Tick **Enforce HTTPS** once the certificate is issued.
