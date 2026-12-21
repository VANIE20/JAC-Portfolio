import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PORTFOLIO, type CertificationItem } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { PlaceholderHint } from './PlaceholderHint';
import { TechIcon } from './TechIcon';

interface CertificationModalProps {
  certification: CertificationItem | null;
  previewMode: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CertificationModal({
  certification,
  previewMode,
  onClose,
}: CertificationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [photoIndex, setPhotoIndex] = useState(0);

  const referencePhotos = certification?.referencePhotos ?? [];
  const hasReferencePhotos = referencePhotos.length > 0;
  const activePhoto = referencePhotos[photoIndex] ?? referencePhotos[0];

  useEffect(() => {
    setPhotoIndex(0);
  }, [certification?.id]);

  useEffect(() => {
    if (!certification) return;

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

      if (referencePhotos.length > 1 && event.key === 'ArrowRight') {
        event.preventDefault();
        setPhotoIndex((prev) => (prev + 1) % referencePhotos.length);
        return;
      }

      if (referencePhotos.length > 1 && event.key === 'ArrowLeft') {
        event.preventDefault();
        setPhotoIndex(
          (prev) => (prev - 1 + referencePhotos.length) % referencePhotos.length,
        );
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
  }, [certification, onClose, referencePhotos.length]);

  const techNameMap = new Map(
    PORTFOLIO.techStack.map((item) => [item.id, item.name]),
  );

  return (
    <AnimatePresence>
      {certification && (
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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certification-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.98 }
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
            className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 ${
              certification.certificateImage || hasReferencePhotos
                ? 'max-w-2xl'
                : 'max-w-xl'
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-text-primary">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[13px] text-text-muted">
                    {certification.date} · {certification.credentialId}
                  </span>
                </div>
                <h2
                  id="certification-modal-title"
                  className="text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl"
                >
                  {certification.title}
                </h2>
                <p className="text-sm font-medium text-tier-flagship-text">
                  {certification.issuer}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certification details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-text-primary transition-colors hover:border-border-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {certification.isPlaceholder && (
                <PlaceholderHint
                  text={`Edit in src/data/portfolio.ts → id: "${certification.id}"`}
                  previewMode={previewMode}
                />
              )}

              {certification.certificateImage && (
                <div className="overflow-hidden rounded-xl border border-border-subtle bg-white p-3">
                  <img
                    src={certification.certificateImage}
                    alt={`${certification.title} official certificate`}
                    decoding="async"
                    className="mx-auto max-h-[52vh] w-full rounded-md bg-white object-contain"
                  />
                </div>
              )}

              {hasReferencePhotos && activePhoto && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      <Images className="h-3.5 w-3.5 text-tier-flagship-text" aria-hidden="true" />
                      <span>Assessment Reference Photos</span>
                    </h3>
                    <span className="font-mono text-[12px] text-text-muted">
                      {photoIndex + 1} / {referencePhotos.length}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-border-subtle bg-canvas">
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-black/40">
                      <img
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        decoding="async"
                        className="h-full w-full object-contain"
                      />

                      {referencePhotos.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setPhotoIndex(
                                (prev) =>
                                  (prev - 1 + referencePhotos.length) %
                                  referencePhotos.length,
                              )
                            }
                            aria-label="Previous reference photo"
                            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/85 text-text-primary backdrop-blur-md transition-colors hover:border-border-hover hover:bg-surface"
                          >
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPhotoIndex(
                                (prev) => (prev + 1) % referencePhotos.length,
                              )
                            }
                            aria-label="Next reference photo"
                            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/85 text-text-primary backdrop-blur-md transition-colors hover:border-border-hover hover:bg-surface"
                          >
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="border-t border-border-subtle px-4 py-2.5">
                      <p className="text-xs text-text-secondary sm:text-sm">
                        {activePhoto.caption}
                      </p>
                    </div>
                  </div>

                  {referencePhotos.length > 1 && (
                    <div
                      role="tablist"
                      aria-label="Assessment reference photo thumbnails"
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {referencePhotos.map((photo, idx) => {
                        const selected = idx === photoIndex;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-label={`View reference photo ${idx + 1}: ${photo.caption}`}
                            onClick={() => setPhotoIndex(idx)}
                            className={`overflow-hidden rounded-lg border bg-canvas transition-all ${
                              selected
                                ? 'border-tier-flagship-bg ring-2 ring-tier-flagship-bg/35'
                                : 'border-border-subtle opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/9] w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <p className="text-justify text-base leading-[1.65] hyphens-auto text-text-secondary">
                {certification.summary}
              </p>

              {(certification.skills.length > 0 ||
                (certification.topics && certification.topics.length > 0)) && (
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[13px] font-medium uppercase tracking-[0.04em] text-text-muted">
                    {certification.skills.length > 0
                      ? 'Skills Covered'
                      : 'Core Competencies'}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {certification.skills.map((skillKey) => (
                      <li
                        key={skillKey}
                        className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-canvas px-3 py-1.5 text-sm font-medium text-text-primary"
                      >
                        <TechIcon name={skillKey} className="h-4 w-4" />
                        <span>{techNameMap.get(skillKey) ?? skillKey}</span>
                      </li>
                    ))}
                    {certification.topics?.map((topic) => (
                      <li
                        key={topic}
                        className="inline-flex items-center rounded-lg border border-border-subtle bg-canvas px-3 py-1.5 text-sm font-medium text-text-primary"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <span className="font-mono text-[13px] text-text-muted">
                  ID: {certification.credentialId}
                </span>

                {certification.verifyUrl && !certification.isPlaceholder ? (
                  <a
                    href={certification.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : !certification.isPlaceholder ? (
                  <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-tier-live-border/40 bg-tier-live-tint px-3 py-2 font-mono text-[13px] font-medium text-tier-live-tint-ink">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{certification.category ?? 'Verified Credential'}</span>
                  </span>
                ) : (
                  <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-subtle px-3 py-2 font-mono text-[13px] text-text-muted">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verification URL pending</span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
