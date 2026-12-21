import { Pencil } from 'lucide-react';

interface PlaceholderHintProps {
  text: string;
  previewMode: boolean;
  className?: string;
}

export function PlaceholderHint({
  text,
  previewMode,
  className = '',
}: PlaceholderHintProps) {
  if (previewMode) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border border-tier-placeholder-border/40 bg-tier-placeholder-tint px-2.5 py-0.5 font-mono text-[12px] font-medium text-tier-placeholder-tint-ink ${className}`}
    >
      <Pencil className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
