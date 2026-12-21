# Jhuvanie — Student Developer Portfolio (v2)

Personal developer portfolio for **Jhuvanie** (University of Mindanao Digos City), built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React**.

## Highlights

- **Soft Sky & Sage Editorial Canvas + Bright Semantic Highlights:** Calm Light (`#F7FAFC`/`#FFFFFF`) and Deep Slate-Sky Dark (`#0B1117`/`#111923`) themes with zero-FOUC inline `<head>` bootstrap (`localStorage` key `jhuvanie-theme` + system fallback) and WCAG AA/AAA verified Vivid Cobalt, Emerald, Amber, and Rose semantic accents.
- **Top-Right 7-Section Scroll-Spy Header:** Full-width sticky header covering `Home`, `About`, `Experience`, `Certifications`, `Contributions`, `Projects`, and `Contacts` with `IntersectionObserver` scroll-spy and a `44×44px` mobile navigation drawer.
- **Editorial Profile Portrait & React-First 27-Icon Tech Stack:** Dedicated `4:5` portrait card with client-only local photo preview upload (hidden in Preview Mode) and 27 self-contained inline SVG technology brand marks with interactive category filters.
- **Single Editable Data Source & Preview Mode:** Update profile details, portrait URL, links, experience, achievements, certifications, contributions, and projects in [`src/data/portfolio.ts`](src/data/portfolio.ts). Toggle **Preview** in the header (or via `Ctrl+K`) to hide all placeholder slots and hints for a recruiter-ready view.
- **Accessible Modals & Command Palette:** Asymmetric 12-column bento project showcase with case-study modal, certification detail modal, `Ctrl+K` / `Cmd+K` command palette with preserved opener focus (`QA-01`), live `Asia/Manila` clock, one-click email copy, and validated topic-pill contact form.

## Scripts

```bash
npm install
npm run dev        # Start Vite dev server
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run test       # Node unit tests for theme resolution & v2 portfolio invariants
npm run build      # Typecheck + production Vite bundle
npm run preview    # Preview built bundle locally
```
