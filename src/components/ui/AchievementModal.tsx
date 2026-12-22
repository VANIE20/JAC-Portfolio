import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import type { AchievementItem } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';

interface AchievementModalProps {
  achievement: AchievementItem | null;
  initialPhotoIndex?: number;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AchievementModal({
  achievement,
  initialPhotoIndex = 0,
  onClose,
}: AchievementModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [photoIndex, setPhotoIndex] = useState(initialPhotoIndex);

  const photos = achievement?.gallery ?? [];
  const hasMultiplePhotos = photos.length > 1;
  const activePhoto = photos[photoIndex] ?? photos[0];

  useEffect(() => {
    setPhotoIndex(initialPhotoIndex);
  }, [achievement, initialPhotoIndex]);

  useEffect(() => {
    if (!achievement) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (hasMultiplePhotos && event.key === 'ArrowRight') {
        event.preventDefault();
        setPhotoIndex((prev) => (prev + 1) % photos.length);
        return;
      }

      if (hasMultiplePhotos && event.key === 'ArrowLeft') {
        event.preventDefault();
        setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [achievement, hasMultiplePhotos, photos.length, onClose]);

  return (
    <AnimatePresence>
      {achievement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.1 : DURATIONS.ui,
              ease: EASE_CRISP,
            }}
            style={{ boxShadow: 'var(--shadow-modal)' }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-tier-featured-border/40 bg-tier-featured-tint px-2.5 py-0.5 font-mono text-[12px] font-semibold text-tier-featured-tint-ink">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{achievement.badge ?? achievement.year}</span>
                  </span>
                  <span className="font-mono text-[12px] text-text-muted">
                    {achievement.issuer}
                  </span>
                </div>
                <h2
                  id="achievement-modal-title"
                  className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl"
                >
                  {achievement.title}
                </h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
                  {achievement.date && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{achievement.date}</span>
                    </span>
                  )}
                  {achievement.venue && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{achievement.venue}</span>
                    </span>
                  )}
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close achievement showcase"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-text-primary transition-colors hover:border-border-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Gallery Viewer */}
            {activePhoto && (
              <div className="mt-5 space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-canvas">
                  <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={activePhoto.src}
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : DURATIONS.micro,
                          ease: EASE_CRISP,
                        }}
                        className="h-full w-full object-contain bg-canvas"
                      />
                    </AnimatePresence>
                  </div>

                  {hasMultiplePhotos && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex(
                            (prev) => (prev - 1 + photos.length) % photos.length,
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/85 text-text-primary backdrop-blur-md transition-colors hover:border-border-hover hover:bg-surface"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex((prev) => (prev + 1) % photos.length)
                        }
                        aria-label="Next photo"
                        className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/85 text-text-primary backdrop-blur-md transition-colors hover:border-border-hover hover:bg-surface"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </>
                  )}

                  <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface/90 px-4 py-2.5">
                    <p className="text-xs font-medium text-text-secondary">
                      {activePhoto.caption}
                    </p>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-text-muted">
                      {photoIndex + 1} / {photos.length}
                    </span>
                  </div>
                </div>

                {hasMultiplePhotos && (
                  <div
                    role="tablist"
                    aria-label="Photo gallery thumbnails"
                    className={`grid gap-2 ${
                      photos.length === 2
                        ? 'grid-cols-2'
                        : photos.length === 3
                          ? 'grid-cols-3'
                          : photos.length === 4
                            ? 'grid-cols-4'
                            : 'grid-cols-5'
                    }`}
                  >
                    {photos.map((photo, idx) => {
                      const isActive = idx === photoIndex;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                          onClick={() => setPhotoIndex(idx)}
                          className={`group relative aspect-[4/3] overflow-hidden rounded-lg border transition-all ${
                            isActive
                              ? 'border-tier-flagship-bg ring-2 ring-tier-flagship-bg/40'
                              : 'border-border-subtle opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Story & Credits */}
            <div className="mt-5 space-y-4">
              {achievement.detail && (
                <p className="text-justify text-[0.9375rem] leading-[1.7] hyphens-auto text-text-secondary">
                  {achievement.detail}
                </p>
              )}

              {achievement.awards && achievement.awards.length > 0 && (
                <div className="space-y-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    Certificates of Recognition
                  </span>
                  <ul className="flex flex-wrap gap-2">
                    {achievement.awards.map((awardLabel) => (
                      <li
                        key={awardLabel}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-tier-featured-border/40 bg-tier-featured-tint px-2.5 py-1 font-mono text-xs font-semibold text-tier-featured-tint-ink"
                      >
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{awardLabel}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {achievement.languages && achievement.languages.length > 0 && (
                <div className="space-y-2.5 rounded-xl border border-border-subtle bg-canvas p-4">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    Languages
                  </span>
                  <div
                    className="flex h-2.5 w-full overflow-hidden rounded-full bg-subtle"
                    role="img"
                    aria-label={achievement.languages
                      .map((lang) => `${lang.name} ${lang.percentage}%`)
                      .join(', ')}
                  >
                    {achievement.languages.map((lang, langIdx) => (
                      <span
                        key={lang.name}
                        title={`${lang.name} ${lang.percentage}%`}
                        style={{
                          width: `${lang.percentage}%`,
                          minWidth: lang.percentage > 0 ? '5px' : undefined,
                          backgroundColor: lang.color,
                        }}
                        className={
                          langIdx > 0 ? 'border-l border-canvas' : undefined
                        }
                      />
                    ))}
                  </div>
                  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {achievement.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 text-sm"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: lang.color }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <span className="font-semibold text-text-primary">
                          {lang.name}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-text-muted">
                          {lang.percentage}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {achievement.bullets && achievement.bullets.length > 0 && (
                <ul className="space-y-2 text-justify text-[0.9375rem] leading-[1.65] hyphens-auto text-text-secondary">
                  {achievement.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tier-flagship-bg"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {(achievement.team || achievement.coach) && (
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-border-subtle bg-canvas p-4 sm:grid-cols-2">
                  {achievement.team && (
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Team</span>
                      </span>
                      <p className="text-sm font-medium text-text-primary">
                        {achievement.team.join(' · ')}
                      </p>
                    </div>
                  )}
                  {achievement.coach && (
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                        Coach &amp; School
                      </span>
                      <p className="text-sm font-medium text-text-primary">
                        {achievement.coach} · UM Digos College
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
