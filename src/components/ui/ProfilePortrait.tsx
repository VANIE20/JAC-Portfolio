import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { RotateCcw, Upload } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

interface ProfilePortraitProps {
  previewMode: boolean;
}

const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const DECODE_ERROR_MESSAGE =
  'Could not decode that image file. Please choose a valid PNG, JPEG, or WebP.';

export function ProfilePortrait({ previewMode }: ProfilePortraitProps) {
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [staticAvatarFailed, setStaticAvatarFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const decodeRequestIdRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      decodeRequestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    };
  }, [localPreviewUrl]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input value so re-selecting the same file still fires onChange.
    event.target.value = '';
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      decodeRequestIdRef.current += 1;
      setUploadError('Please select a PNG, JPEG, or WebP image.');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      decodeRequestIdRef.current += 1;
      setUploadError('Image must be 5 MB or smaller.');
      return;
    }

    const candidateUrl = URL.createObjectURL(file);
    const requestId = ++decodeRequestIdRef.current;
    const probe = new Image();
    const isStale = () =>
      !isMountedRef.current || decodeRequestIdRef.current !== requestId;

    probe.onload = () => {
      if (isStale()) {
        URL.revokeObjectURL(candidateUrl);
        return;
      }
      if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
        setUploadError(null);
        setLocalPreviewUrl(candidateUrl);
      } else {
        URL.revokeObjectURL(candidateUrl);
        setUploadError(DECODE_ERROR_MESSAGE);
      }
    };

    probe.onerror = () => {
      URL.revokeObjectURL(candidateUrl);
      if (isStale()) return;
      setUploadError(DECODE_ERROR_MESSAGE);
    };

    probe.src = candidateUrl;
  };

  const handleReset = () => {
    decodeRequestIdRef.current += 1;
    setUploadError(null);
    setLocalPreviewUrl(null);
  };

  const handleImageError = () => {
    if (localPreviewUrl) {
      setLocalPreviewUrl(null);
      setUploadError(DECODE_ERROR_MESSAGE);
    } else {
      setStaticAvatarFailed(true);
    }
  };

  const activeSrc =
    localPreviewUrl ?? (staticAvatarFailed ? null : PORTFOLIO.profile.avatarUrl);

  return (
    <figure className="mx-auto w-full max-w-[300px] rounded-[22px] border border-pastel-sky-border bg-surface p-3 shadow-card md:ml-auto md:mr-0 md:max-w-[280px] lg:max-w-[360px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-pastel-sky-bg">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={PORTFOLIO.profile.avatarAlt}
            decoding="async"
            onError={handleImageError}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
            style={{
              backgroundImage:
                'linear-gradient(155deg, var(--pastel-sky-bg) 0%, var(--pastel-sage-bg) 100%)',
            }}
          >
            {/* Subtle architectural hairlines strictly inside empty fallback */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'linear-gradient(to right, var(--pastel-sky-border) 1px, transparent 1px), linear-gradient(to bottom, var(--pastel-sky-border) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-pastel-sky-border bg-surface/90 shadow-card">
                <span className="font-display text-4xl font-bold tracking-[-0.04em] text-text-primary">
                  J<span className="text-tier-flagship-text">.</span>
                </span>
              </div>
              {!previewMode && (
                <p className="max-w-[22ch] rounded-lg border border-pastel-sky-border bg-surface/85 px-3 py-1.5 font-mono text-[12px] text-text-muted">
                  Add photo in src/data/portfolio.ts
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-2 px-1 pt-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-text-primary">
            {PORTFOLIO.profile.name}
          </p>
          <p className="truncate font-mono text-[12px] text-text-muted">
            {PORTFOLIO.profile.handle} · {PORTFOLIO.profile.roleTag}
          </p>
        </div>

        {!previewMode && (
          <div className="flex shrink-0 items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              aria-label="Preview local portrait photo"
              className="sr-only"
            />
            {localPreviewUrl && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset portrait preview"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-subtle bg-canvas px-2.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-pastel-sky-border bg-pastel-sky-bg px-2.5 text-xs font-semibold text-pastel-sky-ink transition-colors hover:border-tier-flagship-bg"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Photo</span>
            </button>
          </div>
        )}
      </figcaption>

      {!previewMode && uploadError && (
        <p
          role="alert"
          className="mt-2 rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 text-xs font-medium text-tier-error-ink"
        >
          {uploadError}
        </p>
      )}
    </figure>
  );
}
