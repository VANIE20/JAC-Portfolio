import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_SECTIONS, PORTFOLIO } from '../../data/portfolio';
import type { Theme } from '../../lib/theme';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { ScrollProgress } from './ScrollProgress';

interface HeaderProps {
  theme: Theme;
  previewMode: boolean;
  activeSection: string;
  onToggleTheme: () => void;
  onTogglePreview: () => void;
  onOpenPalette: () => void;
}

export function Header({
  theme,
  previewMode,
  activeSection,
  onToggleTheme,
  onTogglePreview,
  onOpenPalette,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-tier-flagship-bg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-tier-flagship-ink"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-3 px-5 sm:px-8 lg:h-16 lg:px-10">
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-[-0.03em] text-text-primary"
          >
            {PORTFOLIO.profile.name}
            <span className="text-tier-flagship-text">.</span>
          </a>
          <span className="hidden rounded-lg border border-pastel-sky-border bg-pastel-sky-bg/60 px-2 py-0.5 font-mono text-[12px] font-medium text-pastel-sky-ink xl:inline-flex">
            {PORTFOLIO.profile.shortInstitution}
          </span>
        </div>

        <nav
          aria-label="Primary"
          className="ml-auto mr-4 hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-text-primary'
                    : 'font-medium text-text-secondary hover:text-text-primary'
                }`}
              >
                <span>{section.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-tier-flagship-text"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary lg:min-h-[36px] lg:min-w-0 lg:px-2.5"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <kbd className="hidden rounded bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-text-muted xl:inline">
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
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors lg:min-h-[36px] lg:min-w-0 lg:px-2.5 ${
              previewMode
                ? 'border-tier-flagship-bg bg-tier-flagship-tint text-tier-flagship-tint-ink'
                : 'border-border-subtle bg-surface text-text-secondary hover:border-border-hover hover:text-text-primary'
            }`}
          >
            {previewMode ? (
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">Preview</span>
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
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-primary transition-colors hover:border-border-hover lg:min-h-[36px] lg:min-w-[36px]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-primary transition-colors hover:border-border-hover lg:hidden"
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
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-t border-border-subtle bg-surface px-5 py-4 shadow-modal lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-pastel-sky-bg text-pastel-sky-ink font-semibold'
                        : 'text-text-primary hover:bg-subtle'
                    }`}
                  >
                    <span>{section.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-tier-flagship-text"
                      />
                    )}
                  </a>
                );
              })}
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
