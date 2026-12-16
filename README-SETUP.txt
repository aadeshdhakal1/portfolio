Aadesh Dhakal Portfolio — Animated Flower Background
===================================================

WHAT CHANGED
- Replaced only the homepage hero background with the bundled 3D animated flower experience.
- Kept the original hero heading, typing text, navigation, portfolio sections, styles, images and vendor scripts.
- The flower is loaded from the local file `language-of-love-full.html`; it is included in this package.
- Added a dark fallback background behind the animation.

RUN LOCALLY
1. Extract this ZIP while preserving the `portfolio-master` folder structure.
2. Open `portfolio-master/index.html` in a modern browser (Chrome, Edge or Firefox).
3. For the most reliable WebGL/module behaviour, run a local static server from inside `portfolio-master`, for example:
   - Python: `python -m http.server 8000`
   - Then open `http://localhost:8000`

DEPLOY
- Upload the CONTENTS of `portfolio-master` to the website document root (often `public_html`), not the outer ZIP.
- Keep `language-of-love-full.html`, `assets/`, `forms/`, and the other original HTML files in their relative locations.
- Do not upload only `index.html`: the site needs the included assets and vendor files.
- Keep the existing CNAME file if deploying to GitHub Pages.

NOTES
- The 3D background requires a browser with WebGL support. On unsupported devices, the dark fallback background remains visible and the original hero text still works.
- The existing contact form may require PHP support on the hosting server.
