import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO, type CertificationItem } from '../../data/portfolio';
import {
  SCROLL_VIEWPORT,
  scrollStaggerContainerVariants,
  scrollStaggerItemVariants,
  sectionRevealVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { TechIcon } from '../ui/TechIcon';
import { CertificationVisualHeader } from '../ui/VisualArtwork';

interface CertificationsSectionProps {
  previewMode: boolean;
  onSelectCertification: (
    cert: CertificationItem,
    trigger: HTMLElement | null,
  ) => void;
}

export function CertificationsSection({
  previewMode,
  onSelectCertification,
}: CertificationsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleCerts = previewMode
    ? PORTFOLIO.certifications.filter((cert) => !cert.isPlaceholder)
    : PORTFOLIO.certifications;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={sectionRevealVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
        >
          <div className="mb-10 lg:mb-12">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              Credentials
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Certifications
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-base text-text-secondary">
              Technical courses and verified credentials—select any card to
              inspect covered skills and credential details.
            </p>
          </div>

          {visibleCerts.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-1.5">
                <p className="font-display text-lg font-semibold text-text-primary">
                  Verified certifications coming soon
                </p>
                <p className="max-w-[60ch] text-sm leading-[1.6] text-text-secondary">
                  Verified certifications will appear here as completed — see
                  Projects for live technical proof.
                </p>
              </div>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:border-border-hover"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <motion.div
              variants={scrollStaggerContainerVariants}
              initial={shouldReduceMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {visibleCerts.map((cert) => (
                <motion.article
                  key={cert.id}
                  variants={scrollStaggerItemVariants}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-surface shadow-card transition-colors ${
                    cert.isPlaceholder
                      ? 'border-dashed border-tier-placeholder-border'
                      : 'border-border-subtle hover:border-border-hover'
                  }`}
                >
                  <CertificationVisualHeader
                    id={cert.id}
                    issuer={cert.issuer}
                    badgeImage={cert.badgeImage}
                  />

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[13px] text-text-muted">
                          {cert.date}
                        </span>
                        {cert.isPlaceholder && (
                          <PlaceholderHint
                            text="Editable Slot"
                            previewMode={previewMode}
                          />
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-text-secondary">
                          {cert.issuer}
                        </p>
                      </div>

                      <ul
                        className="flex flex-wrap gap-1.5"
                        aria-label={`${cert.title} covered skills`}
                      >
                        {cert.skills.map((skillKey) => (
                          <li
                            key={skillKey}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-2 py-1 font-mono text-[11px] font-medium text-text-secondary"
                          >
                            <TechIcon name={skillKey} className="h-3.5 w-3.5" />
                            <span>{skillKey}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                      <span className="font-mono text-[12px] text-text-muted">
                        ID: {cert.credentialId}
                      </span>

                      <button
                        type="button"
                        onClick={(event) =>
                          onSelectCertification(cert, event.currentTarget)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3.5 py-1.5 text-sm font-semibold text-text-primary transition-colors hover:border-border-hover"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
