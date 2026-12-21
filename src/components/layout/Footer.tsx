import { ArrowUp } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-pastel-sky-border/70 bg-pastel-sky-bg/25">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-5 py-8 text-[13px] text-text-muted sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p className="font-mono">
          © 2026 {PORTFOLIO.profile.name} · {PORTFOLIO.profile.shortInstitution}
        </p>
        <p>Built with React, TypeScript &amp; Framer Motion</p>
        <div className="flex items-center gap-4">
          <span className="font-mono">Ctrl+K to navigate</span>
          <a
            href="#home"
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-1 font-medium text-text-primary transition-colors hover:border-border-hover"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
