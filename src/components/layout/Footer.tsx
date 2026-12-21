import { PORTFOLIO } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-5 py-8 text-[13px] text-text-muted sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono">
          © 2026 {PORTFOLIO.profile.name} · {PORTFOLIO.profile.shortInstitution}
        </p>
        <p>Built with React, TypeScript &amp; Framer Motion</p>
        <p className="font-mono">Press Ctrl+K to navigate</p>
      </div>
    </footer>
  );
}
