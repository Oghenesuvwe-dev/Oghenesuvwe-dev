# Suvwe portfolio — execution blueprint

## Objective
Operate the existing React + TypeScript + Vite portfolio exclusively on GitHub Pages at https://oghenesuvwe-dev.github.io/Suvwe/.

## Architecture
```mermaid
flowchart TD
  A[Source on main] --> B[GitHub Actions]
  B --> C[npm ci]
  C --> D[Lint and Vite build]
  D --> E[dist artifact]
  E --> F[GitHub Pages]
  F --> G[Public portfolio URL]
  H[GitHub profile and project repositories] --> G
  I[LinkedIn / Credly / X / Email] --> G
```

## Delivery phases
1. Hosting migration: configure Vite project base, Pages workflow, metadata and asset paths; remove Netlify deployment configuration.
2. Professional content: present clear engineering positioning, selected work, experience, skills, verified credentials and contact channels.
3. Activity reporting: align portfolio chart with profile chart scope and privacy policy; distinguish commits from pushes, PRs and issues; keep restricted/collaborative repository identities private.
4. Quality and release: lint, production build, artifact checks, Pages deployment, URL and responsive-browser verification.
5. Operations: document ownership, deployment path, external dependencies and rollback through Git history.

## Quality gates
- All generated assets resolve below /Suvwe/.
- No required runtime asset points to the domain root.
- Navigation, theme switch, CV, profiles and project links work on mobile and desktop.
- Site degrades gracefully if GitHub API activity or external CV hosting is unavailable.
- No secrets, private repository metadata or unverified claims appear publicly.
- Deploy only from main with least-privilege Pages permissions.

## Boundaries
GitHub Pages serves static assets only. Dynamic server features require a separate backend and are outside this migration. The activity widget is not a deployment health check.