import { PORTFOLIO } from '../../data/portfolio';
import { PlaceholderHint } from '../ui/PlaceholderHint';

interface AboutSectionProps {
  previewMode: boolean;
}

export function AboutSection({ previewMode }: AboutSectionProps) {
  const timelineItems = previewMode
    ? PORTFOLIO.about.timeline.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.about.timeline;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            <h2
              id="about-heading"
              className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[1.875rem]"
            >
              About &amp; Education
            </h2>

            <div className="space-y-4 text-base leading-[1.65] text-text-secondary">
              {PORTFOLIO.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {(!PORTFOLIO.about.courseworkIsPlaceholder || !previewMode) && (
              <div className="space-y-2 rounded-lg border border-dashed border-tier-placeholder-border bg-surface p-4">
                <PlaceholderHint
                  text="Editable coursework & honors note"
                  previewMode={previewMode}
                />
                <p className="text-sm text-text-secondary">
                  {PORTFOLIO.about.courseworkNote}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-6 border-l border-border-subtle pl-6">
              {timelineItems.map((entry) => (
                <li key={`${entry.period}-${entry.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-canvas ${
                      entry.isPlaceholder
                        ? 'bg-tier-placeholder-border'
                        : 'bg-text-primary'
                    }`}
                  />
                  <div
                    className={`rounded-lg border bg-surface p-5 ${
                      entry.isPlaceholder
                        ? 'border-dashed border-tier-placeholder-border'
                        : 'border-border-subtle'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[12px] font-medium text-text-muted">
                        {entry.period}
                      </span>
                      <span className="font-mono text-[12px] text-text-muted">
                        {entry.org}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-text-primary">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-secondary">
                      {entry.detail}
                    </p>
                    {entry.isPlaceholder && (
                      <div className="mt-3">
                        <PlaceholderHint
                          text="Edit in src/data/portfolio.ts → about.timeline"
                          previewMode={previewMode}
                        />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
