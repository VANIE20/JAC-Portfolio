import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PORTFOLIO, type CertificationItem } from '../../data/portfolio';
import {
  SCROLL_VIEWPORT,
  scrollStaggerContainerVariants,
  scrollStaggerItemVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { TechIcon } from '../ui/TechIcon';
import { CertificationVisualHeader } from '../ui/VisualArtwork';
import { ScrollBand, ScrollCardReveal } from '../ui/ScrollMotion';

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

  const techNameMap = new Map(
    PORTFOLIO.techStack.map((item) => [item.id, item.name]),
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={28}>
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
              inspect the certificate, competencies, and credential details.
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
              {visibleCerts.map((cert, index) => (
                <ScrollCardReveal key={cert.id} index={index} className="h-full">
                  <motion.article
                    variants={scrollStaggerItemVariants}
                    className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-surface shadow-card transition-colors ${
                      cert.isPlaceholder
                        ? 'border-dashed border-tier-placeholder-border'
                        : 'border-border-subtle hover:border-border-hover'
                    }`}
                  >
                  {!cert.isPlaceholder ? (
                    <button
                      type="button"
                      onClick={(event) =>
                        onSelectCertification(cert, event.currentTarget)
                      }
                      aria-label={`Inspect ${cert.title} certificate`}
                      className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tier-flagship-bg"
                    >
                      <CertificationVisualHeader
                        id={cert.id}
                        issuer={cert.issuer}
                        title={cert.title}
                        category={cert.category}
                        badgeImage={cert.badgeImage}
                        certificateImage={cert.certificateImage}
                        isPlaceholder={cert.isPlaceholder}
                      />
                    </button>
                  ) : (
                    <CertificationVisualHeader
                      id={cert.id}
                      issuer={cert.issuer}
                      title={cert.title}
                      category={cert.category}
                      badgeImage={cert.badgeImage}
                      certificateImage={cert.certificateImage}
                      isPlaceholder={cert.isPlaceholder}
                    />
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[12px] text-text-muted">
                          {cert.date}
                        </span>
                        {cert.isPlaceholder ? (
                          <PlaceholderHint
                            text="Editable Slot"
                            previewMode={previewMode}
                          />
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-tier-live-border/40 bg-tier-live-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-tier-live-tint-ink">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{cert.category ?? 'Verified'}</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-[1.0625rem] font-semibold leading-[1.35] tracking-[-0.015em] text-text-primary">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-tier-flagship-text">
                          {cert.issuer}
                        </p>
                      </div>

                      {(cert.skills.length > 0 ||
                        (cert.topics && cert.topics.length > 0)) && (
                        <ul
                          className="flex flex-wrap gap-1.5 pt-0.5"
                          aria-label={`${cert.title} covered competencies`}
                        >
                          {cert.skills.map((skillKey) => (
                            <li
                              key={skillKey}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-2 py-1 font-mono text-[11px] font-medium text-text-secondary"
                            >
                              <TechIcon name={skillKey} className="h-3.5 w-3.5" />
                              <span>{techNameMap.get(skillKey) ?? skillKey}</span>
                            </li>
                          ))}
                          {cert.topics?.map((topic) => (
                            <li
                              key={topic}
                              className="inline-flex items-center rounded-lg border border-border-subtle bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-text-secondary"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      )}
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
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3.5 py-1.5 text-sm font-semibold text-text-primary transition-colors hover:border-border-hover"
                      >
                        <span>
                          {cert.certificateImage
                            ? 'View Certificate'
                            : cert.referencePhotos?.length
                              ? 'View Reference'
                              : 'View Details'}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  </motion.article>
                </ScrollCardReveal>
              ))}
            </motion.div>
          )}
        </ScrollBand>
      </div>
    </section>
  );
}
