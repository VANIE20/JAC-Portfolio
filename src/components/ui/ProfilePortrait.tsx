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
    <figure className="group relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-end md:ml-auto md:mr-0 md:w-[112%] md:max-w-none lg:-ml-12 lg:w-[540px]">
      {/* Radial Studio Spotlight Backdrop — closest-side avoids any hard rectangular box edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-20 -top-16 bottom-0"
        style={{
          background:
            'radial-gradient(closest-side at 50% 48%, var(--studio-spot-core) 0%, var(--studio-spot-mid) 52%, transparent 100%)',
        }}
      />

      {/* Seamless Borderless Portrait Stage */}
      <div className="relative z-10 aspect-[24/25] w-full overflow-hidden">
        {activeSrc ? (
          <>
            <img
              src={activeSrc}
              alt={PORTFOLIO.profile.avatarAlt}
              decoding="async"
              onError={handleImageError}
              className="h-full w-full object-cover object-top drop-shadow-[0_18px_36px_rgba(0,0,0,0.28)]"
            />
            {/* Subtle bottom-edge floor melt so the cropped suit blends smoothly into the hero divider */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
              style={{
                background:
                  'linear-gradient(to top, var(--studio-vignette-base) 0%, transparent 100%)',
              }}
            />
          </>
        ) : (
          <div className="relative flex h-full w-full items-end justify-center text-text-primary">
            <svg
              viewBox="0 0 320 400"
              fill="none"
              aria-hidden="true"
              className="h-full w-full"
            >
              <path
                d="M160 88c-33 0-58 26-58 60 0 35 24 66 58 66s58-31 58-66c0-34-25-60-58-60Zm0 144c-64 0-118 39-134 102l-10 66h288l-10-66c-16-63-70-102-134-102Z"
                fill="currentColor"
                className="opacity-[0.07]"
              />
              <path
                d="M160 88.5c-32.7 0-57.5 25.8-57.5 59.5 0 34.7 23.8 65.5 57.5 65.5s57.5-30.8 57.5-65.5c0-33.7-24.8-59.5-57.5-59.5Zm0 144c-63.7 0-117.5 38.8-133.5 101.6L16.6 399.5h286.8l-9.9-65.4C277.5 271.3 223.7 232.5 160 232.5Z"
                stroke="currentColor"
                strokeWidth="1"
                className="opacity-[0.16]"
              />
            </svg>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[22%] font-display text-3xl font-bold tracking-[-0.04em] text-text-muted/70"
            >
              J<span className="text-tier-flagship-text">.</span>
            </span>
          </div>
        )}

        {!previewMode && (
          <div
            className={`absolute right-3 bottom-3 z-20 flex items-center gap-1.5 transition-opacity duration-200 ${
              activeSrc && !localPreviewUrl
                ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
                : 'opacity-100'
            }`}
          >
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
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-border-subtle bg-surface/85 px-3 text-[11px] font-medium text-text-secondary backdrop-blur-md transition-colors hover:border-border-hover hover:text-text-primary"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border-subtle bg-surface/85 px-3 text-[11px] font-medium text-text-secondary backdrop-blur-md transition-colors hover:border-border-hover hover:text-text-primary"
            >
              <Upload className="h-3 w-3" aria-hidden="true" />
              <span>Preview Photo</span>
            </button>
          </div>
        )}
      </div>

      {!previewMode && uploadError && (
        <p
          role="alert"
          className="relative z-20 mt-2 mb-3 w-full rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 text-xs font-medium text-tier-error-ink"
        >
          {uploadError}
        </p>
      )}
    </figure>
  );
}
