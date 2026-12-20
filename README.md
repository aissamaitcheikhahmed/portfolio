# Aissam’s portfolio

Single-page React + TypeScript portfolio based on the approved Penpot Warm Studio design. Built with Vite, with self-hosted Space Grotesk, DM Sans and IBM Plex Mono fonts. Project screenshots and the English CV are served locally.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`src/main.tsx` contains the portfolio content and accessible screenshot gallery. `src/styles.css` defines the responsive layout, cream/orange palette and reduced-motion behavior. Public assets live in `public/`.

Deploy the repository’s `main` branch on Vercel using the Vite preset. The checked-in `vercel.json` sets the build command to `npm run build` and output directory to `dist`. No environment variables or backend services are required.

Canonical domain: https://aissamaca.be/. Redirect www to the canonical domain in Vercel. When changing the domain, update the canonical/Open Graph tags in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Cashera is an in-development project with a typographic cover; add an approved native screenshot to its project entry when available. Forcebit’s card describes the desktop application contribution, not authorship of the company website.
