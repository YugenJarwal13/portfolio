# Yugen Jarwal, portfolio

Plain HTML, CSS and JavaScript. Nothing to install and nothing to build. Open `index.html` to preview it.

## Put it online

First push this folder to a GitHub repository, with `index.html` at the top level.

**Vercel**
1. Add New, then Project, and import the repository.
2. Framework preset: Other. Leave the build command and output directory empty.
3. Deploy.

**Render**
1. New, then Static Site, and pick the repository.
2. Leave the build command empty. Publish directory: `.`
3. Create the site. (`render.yaml` holds the same settings if you prefer a Blueprint.)

## After the first deploy

The site address, `https://yugenjarwal.tech`, is already set in the `canonical`, `og:url` and `og:image` lines of `index.html`. LinkedIn and WhatsApp use them for the preview picture. If the domain changes, update those three lines.

## Change things

| To change | Edit |
|---|---|
| Any text or link | `index.html` |
| Colours | the lists at the top of `style.css` |
| Resume | replace `assets/Yugen_Jarwal_Resume.pdf`, keeping the name |
| Photo | `assets/yugen-jarwal.webp` and `assets/yugen-jarwal-600.webp` (transparent background) |

## Motion

- The opening, scroll effects, turning sky and rocket cursor live in `script.js` and `style.css`.
- The sky runs 180 times faster than real time. Change `SPEED` in `script.js`. Visitors can pause it.
- Visitors whose device asks for reduced motion get a still page. Phones and tablets keep their normal touch behaviour.

## GitHub and LeetCode figures

Both panels show saved figures first, then replace them with live ones. If a source is down, the saved figures stay, with their date.

- **GitHub:** repositories and languages come from GitHub's public API. The contribution calendar comes from a free public service (github-contributions-api.jogruber.de), because GitHub has no open source for it.
- **LeetCode:** LeetCode does not let other websites read a profile directly, so the page asks two free public services, one after the other.

The addresses and the saved figures are in `script.js`.

## Credits

Typeface: Mona Sans (SIL Open Font License). Star data: d3-celestial (BSD). Both licences are in `licenses/`. Contact logos: Simple Icons (CC0).
