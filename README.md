# Samadhan — Unified IT Portal (Static demo)

This is a small static single-page application (SPA) demo: `index.html` with extracted `style.css` and `script.js` for readability. It requires no build step and is ready to serve from any static host (GitHub Pages, Netlify, Vercel, S3, IIS, etc.).

## What’s in this folder
- `index.html` — the SPA entry point (loads Tailwind, Google Fonts, Font Awesome via CDN).
- `style.css` — external stylesheet extracted from the original inline CSS.
- `script.js` — application JavaScript (render functions, chat simulation, navigation).

## Prerequisites
- Any modern browser for testing.
- For local testing: Python (3.x) or Node.js (optional) to run a simple static server.

## Run locally (PowerShell)
Open PowerShell in this folder (`c:\Users\DE\Desktop\projects\SIH\SAMADHAN`) and run one of the following:

Using Python:
```powershell
# run from the SAMADHAN folder
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Using Node (serve):
```powershell
# if you have npm installed
npx serve -s . -l 8000
# then open http://localhost:8000 in your browser
```

Notes: if you run the server from the project root instead of the `SAMADHAN` folder, open `http://localhost:8000/SAMADHAN/`.

## Quick verification checklist
1. Open the page in a browser and inspect the landing page renders.
2. Open DevTools (F12) → Console: confirm no errors.
3. Click "Get Started (Login)" → Dashboard should render.
4. Start Chat, send a message, ensure AI responses appear and toasts show.
5. Submit a new ticket from the form and check it appears under "My Tickets".

If you see console errors, copy them here and I’ll help debug.

## Deployment options
- GitHub Pages (quick):
  1. Commit this folder to a repository.
  2. In GitHub > Settings > Pages, select branch `main` (or `gh-pages`) and `/(root)` or `/(docs)` depending on layout.
  3. If this project is at the repository root, the site will be available shortly at `https://<your-user>.github.io/<repo>/`.

- Netlify (drag & drop):
  - Drag the `SAMADHAN` folder (or just the three files) to Netlify Drop and it will be hosted immediately.
  - No `_redirects` needed because this SPA uses in-page navigation (no pushState deep routes).

- Vercel: connect your GitHub repo and deploy as a static site (auto-detects static). No additional config required for this simple demo.

- S3 / IIS: upload the three files to any static host and set `index.html` as the default document.

## Notes & Recommendations
- This project uses CDN-hosted Tailwind, Google Fonts and Font Awesome. If your environment blocks CDNs, styles/icons may fail to load.
- The SPA uses inline event handlers (onclick) and template string rendering for views. This is fine for the demo; for production you may want to:
  - Move to module-based JS and avoid global event handlers.
  - Add accessibility improvements (focus management, ARIA labels).
  - Add Content Security Policy (CSP) considerations if you remove inline handlers.

## Cleanup
If you previously ran quick smoke tests, you may have temporary files (e.g., `tmp_index.html`) — these are removed. Keep only `index.html`, `style.css`, and `script.js` in this folder for a tidy repo.

## Want me to do any of the following?
- Add a `.gitignore` (recommended) and a small `README` commit message.
- Add a `_redirects` file for Netlify (not required here but useful if you change to pushState routing later).
- Add an automated headless smoke-test (Puppeteer) to capture console logs.

If you want any of those, tell me which and I’ll add it.
