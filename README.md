# Jhuvanie — Student Developer Portfolio

Personal developer portfolio for **Jhuvanie** (University of Mindanao Digos City), built with **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React**.

## Highlights

- **Monochrome + Semantic Hierarchy:** Crisp Light (`#FAFAFA`/`#FFFFFF`) and Dark (`#09090B`/`#111114`) themes with zero-FOUC inline `<head>` bootstrap (`localStorage` key `jhuvanie-theme` + system fallback) and 4 WCAG-verified semantic accent tiers.
- **Single Editable Data Source:** Update profile details, links, education, skills, and projects in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Preview Mode:** Toggle **Preview** in the header (or via `Ctrl+K`) to hide editable placeholder slots and hints for a recruiter-ready view.
- **Interactive & Accessible:** Asymmetric 12-column bento project showcase, `layoutId` filter & skill tabs, focus-trapped case-study modal, `Ctrl+K` / `Cmd+K` command palette, one-click email copy, and validated static contact form.

## Scripts

```bash
npm install
npm run dev        # Start Vite dev server
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run test       # Node unit tests for theme resolution & portfolio invariants
npm run build      # Typecheck + production Vite bundle
npm run preview    # Preview built bundle locally
```
