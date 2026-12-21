# Jhuvanie — Student Developer Portfolio (v3)

Personal developer portfolio for **Jhuvanie** (University of Mindanao Digos City), built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React**.

## Highlights

- **Dark Studio Minimalist Default + Crisp Light Studio Toggle:** Matte charcoal Dark Studio (`#141414`/`#1B1B1D`) default with zero-FOUC inline `<head>` bootstrap (`localStorage` key `jhuvanie-theme`) and crisp Light Studio (`#F7F7F5`/`#FFFFFF`) toggle, calibrated to 34/34 WCAG 2.1 AA/AAA contrast pairs with restrained Vivid Sky/Cobalt, Emerald, Amber, and Rose semantic signals.
- **Airy Top-Right 7-Section Scroll-Spy Header:** Full-width sticky header with `JHUVANIE.` wordmark on the left, 7 scroll-spy navigation links (`Home`, `About`, `Experience`, `Certifications`, `Contributions`, `Projects`, `Contacts`), a vertical hairline divider, 3 borderless icon controls (`Ctrl+K`, Preview Mode, Theme Toggle), and an out-of-flow mobile drawer (`QA-02`).
- **Full-Stage Editorial Hero & Seamless Studio Portrait:** Bold uppercase 800-weight hero display (`HI, I'M JHUVANIE` / `I'M A REACT DEVELOPER.`), crisp outlined `VIEW MY PROJECTS` CTA, and a borderless bottom-anchored portrait illuminated by a radial studio spotlight and dual vignette blend with client-only preview upload and offscreen decode guard (`QA-03`).
- **React-First 27-Icon Tech Stack & Single Editable Data Source:** 27 self-contained inline SVG technology brand marks (React primary first) with interactive category filters. Update all student details, links, and draft entries in [`src/data/portfolio.ts`](src/data/portfolio.ts) and toggle Preview Mode to hide placeholders cleanly.
- **Accessible Modals, Command Palette & Elevated Contacts:** Asymmetric bento project showcase with case-study modal, certification detail modal, `Ctrl+K` / `Cmd+K` command palette with preserved opener focus (`QA-01`), live `Asia/Manila` clock, one-click email copy, and validated topic-pill contact form.

## Scripts

```bash
npm install
npm run dev        # Start Vite dev server
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run test       # Node unit & regression tests for theme, data & QA contracts
npm run build      # Typecheck + production Vite bundle
npm run preview    # Preview built bundle locally
```
