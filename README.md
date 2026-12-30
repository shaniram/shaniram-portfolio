# Shaniram Hemram — Personal Portfolio

Personal portfolio website for **Shaniram Hemram** — English Language Professional, Freelancer, and Internet Safety Evaluator (`M.A. in English`, University of Gour Banga).

- **Live site (Cloud Run):** https://shaniram-hemram-portfolio-175083214440.asia-southeast1.run.app
- **Design:** Warm off-white editorial layout with serif display typography, deep archival teal accents, embedded portrait, static SVG plates, interactive detail modal, printable CV (`Print / Save Resume`), and responsive mobile layout.

## Structure

- `index.html` — Self-contained portfolio page (all copy, work areas, skills, languages, experience, education, certifications, and contact info live in the `PORTFOLIO_DATA` object inside `<script>`).
- `server.js` — Minimal zero-dependency Node.js HTTP server (`PORT` env var, defaults to `8080`) for Cloud Run deployment.
- `package.json` — Node metadata and `npm start` script.
- `.gcloudignore` — Excludes local/dev files during Cloud Run source deploys.

## Updating Content

Edit the `PORTFOLIO_DATA` object inside `index.html` to update your headline, bio, work areas, experience, education, certifications, languages, email, phone, or address.

## Running Locally

Requires Node.js 22+:

```bash
npm start
```

Then open `http://localhost:8080`.

You can also open `index.html` directly in any web browser, or enable **GitHub Pages** (`Settings → Pages → Deploy from branch: main / (root)`) to host it directly from GitHub.
