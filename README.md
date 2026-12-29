# Marconi

A theme for [Basecoat](https://basecoatui.com). Basecoat is the component library; Marconi sets the colors, type and edges, and adds the parts a personal app's screens are made of.

Building an app with it? Read [docs.md](docs.md).

## Use it

Load Basecoat, then Marconi. From jsDelivr, pinned to a version:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/akalsey/marconi@v0.10.1/marconi.css">
<script src="https://cdn.jsdelivr.net/gh/akalsey/marconi@v0.10.1/marconi.js"></script>
```

Or copy `marconi.css`, `marconi.js` and `fonts/` into the app, side by side. With Tailwind, import it after Basecoat:

```css
@import "tailwindcss";
@import "basecoat-css";
@import "./marconi.css";
```

For dark mode, put `class="dark"` on `html`.

To point a coding agent at it, put this in the app's `CLAUDE.md` or `AGENTS.md`:

```
The UI is Basecoat with the Marconi theme. Before UI work, read https://github.com/akalsey/marconi/blob/main/docs.md
```

## Change it

1. Edit `tokens.json` for values, or `src/marconi.css` for rules.
2. Run `npm run build`. It needs Node and nothing else. It stops if a color change makes text too faint to read.
3. Open `check.html` and the pages in `screens/`, and look them over in light and dark.
4. For a release, raise the version in `package.json`, build, commit, and tag it: `git tag v0.10.1 && git push --tags`.

Never edit `marconi.css` directly. The build overwrites it.

`screens/` has a sample of each kind of screen, to copy from. These pages fetch Basecoat 1.4.5 from a CDN.

## Licenses

MIT. The fonts and icons carry their own: `fonts/OFL.txt` and `icons/LICENSE.txt`. Keep them with the files.
