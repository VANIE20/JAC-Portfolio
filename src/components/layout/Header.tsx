import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import type { Theme } from '../../lib/theme';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { ScrollProgress } from './ScrollProgress';

interface HeaderProps {
  theme: Theme;
  previewMode: boolean;
  onToggleTheme: () => void;
  onTogglePreview: () => void;
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Header({
  theme,
  previewMode,
  onToggleTheme,
  onTogglePreview,
  onOpenPalette,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      style={{ backgroundColor: 'var(--header-bg)' }}
      className="sticky top-0 z-40 border-b border-border-subtle backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-tier-flagship-bg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-tier-flagship-ink"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 px-5 sm:px-8 md:h-16">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-[-0.03em] text-text-primary"
          >
            {PORTFOLIO.profile.name}
            <span className="text-tier-flagship-text">.</span>
          </a>
          <span className="hidden rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[12px] text-text-muted lg:inline-flex">
            {PORTFOLIO.profile.shortInstitution}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border border-border-subtle bg-surface px-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary md:min-h-[36px] md:min-w-0 md:px-3"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden font-mono text-[12px] md:inline lg:hidden">
              ⌘K
            </span>
            <kbd className="hidden rounded bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-text-muted lg:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onTogglePreview}
            aria-pressed={previewMode}
            aria-label={
              previewMode
                ? 'Disable recruiter preview mode'
                : 'Enable recruiter preview mode'
            }
            title={
              previewMode
                ? 'Preview Mode ON — placeholders hidden'
                : 'Preview Mode OFF — click to hide editable placeholders'
            }
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border px-2.5 text-sm font-medium transition-colors md:min-h-[36px] md:min-w-0 md:px-3 ${
              previewMode
                ? 'border-tier-flagship-bg bg-tier-flagship-tint text-tier-flagship-tint-ink'
                : 'border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary'
            }`}
          >
            {previewMode ? (
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden md:inline">Preview</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border-subtle bg-surface text-text-primary transition-colors hover:border-border-strong md:min-h-[36px] md:min-w-[36px]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border-subtle bg-surface text-text-primary transition-colors hover:border-border-strong md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : DURATIONS.micro,
              ease: EASE_CRISP,
            }}
            className="border-t border-border-subtle bg-surface px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-text-primary transition-colors hover:bg-subtle"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-subtle pt-3 font-mono text-[12px] text-text-muted">
              <span>Preview Mode: {previewMode ? 'ON' : 'OFF'}</span>
              <span>Theme: {theme === 'dark' ? 'Dark' : 'Light'}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
    </header>
  );
}
