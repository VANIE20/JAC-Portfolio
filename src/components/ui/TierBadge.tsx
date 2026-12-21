import type { ImportanceTier } from '../../data/portfolio';

interface TierBadgeProps {
  tier: ImportanceTier;
  label?: string;
}

const DEFAULT_LABELS: Record<Exclude<ImportanceTier, 'standard'>, string> = {
  flagship: 'Flagship',
  live: 'Available',
  featured: 'Featured',
  placeholder: 'Editable Slot',
};

export function TierBadge({ tier, label }: TierBadgeProps) {
  if (tier === 'standard') {
    return null;
  }

  const text = label ?? DEFAULT_LABELS[tier];

  if (tier === 'live') {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-tier-live-border bg-tier-live-tint px-3 py-1 font-mono text-[13px] font-medium text-tier-live-tint-ink">
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-tier-live-dot"
          aria-hidden="true"
        />
        <span>{text}</span>
      </span>
    );
  }

  const styles: Record<'flagship' | 'featured' | 'placeholder', string> = {
    flagship:
      'bg-tier-flagship-tint text-tier-flagship-tint-ink border border-tier-flagship-border',
    featured:
      'bg-tier-featured-tint text-tier-featured-tint-ink border border-tier-featured-border/40',
    placeholder:
      'bg-tier-placeholder-tint text-tier-placeholder-tint-ink border border-tier-placeholder-border/40',
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg px-2.5 py-0.5 font-mono text-[12px] font-medium tracking-[0.01em] ${styles[tier]}`}
    >
      {text}
    </span>
  );
}
