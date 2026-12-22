import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_SECTIONS, PORTFOLIO } from '../../data/portfolio';
import type { Theme } from '../../lib/theme';
import { DURATIONS, EASE_CRISP, SPRING_TIGHT } from '../../lib/motion';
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
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATIONS.reveal, ease: EASE_CRISP }}
      style={{ backgroundColor: 'var(--header-bg)' }}
      className="sticky top-0 z-40 border-b border-border-subtle backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-tier-flagship-bg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-tier-flagship-ink"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-2 px-5 sm:px-8 lg:h-16 lg:px-10">
        <a
          href="#home"
          className="shrink-0 font-display text-xl leading-none font-bold tracking-[0.055em] text-text-primary uppercase sm:text-2xl"
        >
          {PORTFOLIO.profile.name}
        </a>

        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            const isContacts = section.id === 'contacts';

            if (isContacts) {
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-semibold tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'border-tier-flagship-bg bg-tier-flagship-bg text-tier-flagship-ink shadow-card'
                      : 'border-tier-flagship-border bg-tier-flagship-tint text-tier-flagship-tint-ink hover:border-tier-flagship-bg hover:bg-tier-flagship-bg hover:text-tier-flagship-ink'
                  }`}
                >
                  <span>{section.label}</span>
                </a>
              );
            }

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors ${
                  isActive
                    ? 'font-semibold text-text-primary'
                    : 'font-medium text-text-secondary hover:text-text-primary'
                }`}
              >
                <span>{section.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'header-active-nav'}
                    transition={SPRING_TIGHT}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-tier-flagship-text"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <span
          aria-hidden="true"
          className="mx-3 hidden h-4 w-px bg-[var(--header-divider)] lg:inline-block"
        />

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Search & jump (Ctrl+K)"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-subtle hover:text-text-primary lg:h-9 lg:w-9 lg:min-h-0 lg:min-w-0"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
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
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-colors lg:h-9 lg:w-9 lg:min-h-0 lg:min-w-0 ${
              previewMode
                ? 'bg-tier-flagship-tint text-tier-flagship-tint-ink'
                : 'text-text-secondary hover:bg-subtle hover:text-text-primary'
            }`}
          >
            {previewMode ? (
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            id="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            title={
              theme === 'dark'
                ? 'Switch to Light Studio'
                : 'Switch to Dark Studio'
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-subtle hover:text-text-primary lg:h-9 lg:w-9 lg:min-h-0 lg:min-w-0"
          >
            <motion.span
              key={theme}
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { rotate: theme === 'dark' ? -90 : 90, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: DURATIONS.reveal, ease: EASE_CRISP }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.span>
          </button>

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-text-primary transition-colors hover:bg-subtle lg:hidden"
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
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-y border-border-subtle bg-surface px-5 py-4 shadow-modal lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                const isContacts = section.id === 'contacts';
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium transition-colors ${
                      isContacts
                        ? isActive
                          ? 'bg-tier-flagship-bg font-semibold text-tier-flagship-ink'
                          : 'border border-tier-flagship-border/60 bg-tier-flagship-tint font-semibold text-tier-flagship-tint-ink'
                        : isActive
                          ? 'bg-subtle font-semibold text-text-primary'
                          : 'text-text-secondary hover:bg-subtle/70 hover:text-text-primary'
                    }`}
                  >
                    <span>{section.label}</span>
                    {isActive && !isContacts && (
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
              <span>Theme: {theme === 'dark' ? 'Dark Studio' : 'Light Studio'}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
    </motion.header>
  );
}
