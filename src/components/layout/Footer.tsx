import { ArrowUp } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-5 py-8 text-[13px] text-text-muted sm:px-8 lg:px-10">
        <p className="font-mono">
          © 2026 {PORTFOLIO.profile.name} · {PORTFOLIO.profile.shortInstitution}
        </p>
        <a
          href="#home"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-1 font-medium text-text-primary transition-colors hover:border-border-hover"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
