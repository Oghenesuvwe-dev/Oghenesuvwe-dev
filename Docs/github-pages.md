# GitHub Pages deployment

## Target
- Repository: Oghenesuvwe-dev/Suvwe
- Production URL: https://oghenesuvwe-dev.github.io/Suvwe/
- Default branch: main
- Build output: dist/
- Hosting: GitHub Pages only

## Root cause of the existing failure
The 18 December 2026 Pages run used the default GitHub Pages/Jekyll builder and failed because it attempted to access a missing docs directory. Suvwe is a Vite/React application, not a Jekyll site. It must be built with npm and deployed as the dist artifact.

## Required repository setting
Open Settings → Pages → Build and deployment → Source and select GitHub Actions. Do not use Deploy from a branch or the /docs folder.

## Automated pipeline
The deploy-pages.yml workflow runs on pushes to main and manual dispatch. It uses npm ci, runs lint, builds Vite, verifies required output files, uploads dist and deploys using the official GitHub Pages actions. It requests contents: read, pages: write and id-token: write.

## Project-site asset paths
The website lives below /Suvwe/, not at the domain root. vite.config.ts therefore sets base: '/Suvwe/'. Public assets must use import.meta.env.BASE_URL or Vite-managed imports. Root-relative /icons/... paths will resolve incorrectly.

## Release verification
1. Confirm workflow lint and build pass.
2. Confirm dist contains index.html, favicon.svg and profile.png.
3. Confirm deploy job succeeds and environment URL is the target above.
4. Check styles, profile image, icons, CV, navigation, theme toggle, project links and mobile layout.
5. Hard-refresh and confirm assets load below /Suvwe/.

## Hosting boundary
Netlify is not part of this deployment. Do not restore netlify.toml, Netlify badges, deploy hooks or Netlify environment configuration. GitHub Pages serves the static build; Actions builds and deploys it.

## Runtime dependencies
The activity widget uses the public GitHub API and the CV uses a remote document embed. Both are external runtime dependencies; the portfolio should remain usable if either is unavailable.