import { useState } from 'react';

interface ProjectLogoMarkProps {
  projectId: string;
  title: string;
  logoUrl?: string;
}

export function ProjectLogoMark({
  projectId,
  title,
  logoUrl,
}: ProjectLogoMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (logoUrl && !imgFailed) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface/90 p-1 shadow-card">
        <img
          src={logoUrl}
          alt={`${title} logo`}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface/90 shadow-card backdrop-blur-sm"
    >
      {projectId === 'rivalry' ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M5 4h8.5a4.5 4.5 0 0 1 0 9H9.5l5.5 7h-3.4l-5.1-6.7V20H5V4Zm2.6 2.5v4.1h5.6a2.05 2.05 0 1 0 0-4.1H7.6Z"
            fill="var(--tier-flagship-bg)"
          />
          <circle cx="19" cy="6" r="2" fill="var(--tier-live-dot)" />
        </svg>
      ) : projectId === 'terrain-lab' ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M3 18 9.2 8.2l3.8 5.2 2.9-3.6L21 18H3Z"
            stroke="var(--tier-flagship-text)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 18 11 11.5l3.5 6.5"
            stroke="var(--tier-featured-tint-ink)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      ) : projectId === 'perf-diagnostics-monitor' ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect
            x="3"
            y="4"
            width="18"
            height="14"
            rx="2.5"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <path
            d="M6 12h2.6l1.7-3.8 2.4 6.2 1.8-3.4H18"
            stroke="var(--tier-live-dot)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 21h6"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ) : projectId === 'sk-tourna' ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.2 7.5 9.4 4.3-1.2 7.5-4.8 7.5-9.4V6.2L12 3Z"
            stroke="var(--tier-flagship-text)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.2 11.1 14.3 15.4 9.8"
            stroke="var(--tier-live-dot)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect
            x="4"
            y="4"
            width="7"
            height="7"
            rx="1.5"
            stroke="var(--tier-placeholder-border)"
            strokeWidth="1.5"
          />
          <rect
            x="13"
            y="4"
            width="7"
            height="7"
            rx="1.5"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
          />
          <rect
            x="4"
            y="13"
            width="16"
            height="7"
            rx="1.5"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            strokeDasharray="2.5 2"
          />
        </svg>
      )}
    </span>
  );
}

interface ProjectVisualCoverProps {
  projectId: string;
  title: string;
  coverImage?: string;
  logoUrl?: string;
  isFlagship?: boolean;
  isPlaceholder?: boolean;
  previewMode?: boolean;
  compact?: boolean;
}

export function ProjectVisualCover({
  projectId,
  title,
  coverImage,
  logoUrl,
  isFlagship = false,
  isPlaceholder = false,
  previewMode = false,
  compact = false,
}: ProjectVisualCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const aspectClass = compact
    ? 'aspect-[21/9]'
    : isFlagship
      ? 'aspect-[16/9] lg:aspect-[21/8]'
      : 'aspect-[16/9]';

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-border-subtle bg-canvas ${aspectClass}`}
    >
      {coverImage && !imgFailed ? (
        <img
          src={coverImage}
          alt={`${title} visual preview`}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative h-full w-full overflow-hidden motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
        >
          {/* Subtle architectural studio grid */}
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, var(--border-hover) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />

          {projectId === 'rivalry' ? (
            <svg
              viewBox="0 0 640 260"
              className="relative h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="rivGlow" cx="68%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="var(--tier-flagship-bg)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="640" height="260" fill="url(#rivGlow)" />
              {/* Left bracket seeds */}
              <rect x="64" y="42" width="128" height="32" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="76" y="54" width="66" height="8" rx="4" fill="var(--text-primary)" fillOpacity="0.8" />
              <rect x="162" y="52" width="18" height="12" rx="4" fill="var(--tier-flagship-tint)" />

              <rect x="64" y="88" width="128" height="32" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="76" y="100" width="54" height="8" rx="4" fill="var(--text-muted)" fillOpacity="0.65" />

              <rect x="64" y="144" width="128" height="32" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="76" y="156" width="72" height="8" rx="4" fill="var(--text-primary)" fillOpacity="0.75" />

              <rect x="64" y="190" width="128" height="32" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="76" y="202" width="48" height="8" rx="4" fill="var(--text-muted)" fillOpacity="0.6" />

              {/* Bracket connectors */}
              <path d="M192 58h36v46h-36M228 81h34" stroke="var(--tier-flagship-text)" strokeWidth="1.6" />
              <path d="M192 160h36v46h-36M228 183h34" stroke="var(--border-hover)" strokeWidth="1.5" />

              {/* Semifinal cards */}
              <rect x="262" y="62" width="136" height="38" rx="9" fill="var(--bg-surface)" stroke="var(--tier-flagship-border)" strokeWidth="1.3" />
              <circle cx="278" cy="81" r="4" fill="var(--tier-live-dot)" />
              <rect x="290" y="77" width="76" height="8" rx="4" fill="var(--text-primary)" fillOpacity="0.9" />

              <rect x="262" y="164" width="136" height="38" rx="9" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="278" y="179" width="68" height="8" rx="4" fill="var(--text-secondary)" fillOpacity="0.7" />

              {/* Finals feeder */}
              <path d="M398 81h34v102h-34M432 132h32" stroke="var(--tier-flagship-bg)" strokeWidth="1.8" />

              {/* Grand Finals Highlight Card */}
              <rect x="464" y="102" width="124" height="60" rx="12" fill="var(--tier-flagship-tint)" stroke="var(--tier-flagship-bg)" strokeWidth="1.5" />
              <rect x="478" y="116" width="46" height="6" rx="3" fill="var(--tier-flagship-text)" />
              <rect x="478" y="130" width="88" height="10" rx="5" fill="var(--text-primary)" fillOpacity="0.9" />
              <rect x="478" y="146" width="56" height="6" rx="3" fill="var(--tier-live-dot)" />
            </svg>
          ) : projectId === 'terrain-lab' ? (
            <svg
              viewBox="0 0 480 270"
              className="relative h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="terrGlow" cx="50%" cy="48%" r="52%">
                  <stop offset="0%" stopColor="var(--tier-flagship-bg)" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="480" height="270" fill="url(#terrGlow)" />
              {/* Isometric procedural terrain wireframe */}
              <path
                d="M70 185 150 135 230 165 310 105 410 160"
                stroke="var(--tier-flagship-text)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M90 155 168 96 245 128 326 76 392 128"
                stroke="var(--tier-featured-tint-ink)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M112 212 186 168 258 192 342 142 420 186"
                stroke="var(--border-hover)"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M150 135 168 96 186 168M230 165 245 128 258 192M310 105 326 76 342 142"
                stroke="var(--border-hover)"
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
              {/* Elevation block base */}
              <path
                d="M70 185v26l188 32 162-57v-26"
                stroke="var(--border-subtle)"
                strokeWidth="1.4"
              />
              {/* Floating formula chip */}
              <rect x="292" y="24" width="154" height="30" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <circle cx="308" cy="39" r="3.5" fill="var(--tier-live-dot)" />
              <text
                x="320"
                y="43"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="monospace"
              >
                y = sin(x) * noise
              </text>
            </svg>
          ) : projectId === 'perf-diagnostics-monitor' ? (
            <svg
              viewBox="0 0 480 270"
              className="relative h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="perfGlow" cx="55%" cy="45%" r="52%">
                  <stop offset="0%" stopColor="var(--tier-live-dot)" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="480" height="270" fill="url(#perfGlow)" />
              {/* OSD Telemetry Card */}
              <rect x="48" y="38" width="384" height="194" rx="14" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.3" />
              <circle cx="72" cy="60" r="4" fill="var(--tier-live-dot)" />
              <rect x="86" y="56" width="96" height="8" rx="4" fill="var(--text-primary)" fillOpacity="0.85" />
              <rect x="332" y="52" width="76" height="16" rx="6" fill="var(--tier-live-tint)" />
              <text x="344" y="64" fill="var(--tier-live-tint-ink)" fontSize="10" fontFamily="monospace">
                144 FPS
              </text>

              {/* Metric boxes */}
              <rect x="68" y="82" width="104" height="44" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <text x="80" y="99" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">CPU TEMP</text>
              <text x="80" y="116" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="monospace">61°C</text>

              <rect x="186" y="82" width="104" height="44" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <text x="198" y="99" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">GPU LOAD</text>
              <text x="198" y="116" fill="var(--tier-flagship-text)" fontSize="14" fontWeight="700" fontFamily="monospace">74%</text>

              <rect x="304" y="82" width="104" height="44" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <text x="316" y="99" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">MODE</text>
              <text x="316" y="116" fill="var(--tier-featured-tint-ink)" fontSize="13" fontWeight="700" fontFamily="monospace">--tray</text>

              {/* Sparkline wave */}
              <path
                d="M68 198 L108 182 L148 188 L188 156 L228 168 L268 148 L308 160 L348 144 L408 152"
                stroke="var(--tier-live-dot)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M68 206 L108 196 L148 199 L188 184 L228 190 L268 176 L308 182 L348 172 L408 178"
                stroke="var(--tier-flagship-text)"
                strokeWidth="1.6"
                strokeOpacity="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : projectId === 'sk-tourna' ? (
            <svg
              viewBox="0 0 480 270"
              className="relative h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="skGlow" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="var(--tier-flagship-text)" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="480" height="270" fill="url(#skGlow)" />
              {/* Community portal scoreboard mockup */}
              <rect x="64" y="34" width="352" height="202" rx="14" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x="84" y="54" width="120" height="10" rx="5" fill="var(--text-primary)" fillOpacity="0.85" />
              <rect x="336" y="52" width="60" height="14" rx="7" fill="var(--tier-live-tint)" />

              {/* Matchup row 1 */}
              <rect x="84" y="84" width="312" height="54" rx="10" fill="var(--bg-canvas)" stroke="var(--tier-flagship-border)" />
              <circle cx="110" cy="111" r="12" fill="var(--tier-flagship-tint)" stroke="var(--tier-flagship-bg)" />
              <rect x="132" y="106" width="64" height="9" rx="4.5" fill="var(--text-primary)" fillOpacity="0.85" />
              <text x="228" y="116" fill="var(--tier-flagship-text)" fontSize="13" fontWeight="700" fontFamily="monospace">VS</text>
              <rect x="284" y="106" width="64" height="9" rx="4.5" fill="var(--text-secondary)" fillOpacity="0.8" />
              <circle cx="370" cy="111" r="12" fill="var(--bg-subtle)" stroke="var(--border-hover)" />

              {/* Matchup row 2 */}
              <rect x="84" y="152" width="312" height="54" rx="10" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <circle cx="110" cy="179" r="12" fill="var(--bg-subtle)" stroke="var(--border-hover)" />
              <rect x="132" y="174" width="58" height="9" rx="4.5" fill="var(--text-secondary)" fillOpacity="0.75" />
              <text x="228" y="184" fill="var(--text-muted)" fontSize="12" fontFamily="monospace">SAT</text>
              <rect x="284" y="174" width="60" height="9" rx="4.5" fill="var(--text-secondary)" fillOpacity="0.75" />
              <circle cx="370" cy="179" r="12" fill="var(--bg-subtle)" stroke="var(--border-hover)" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 480 270"
              className="relative h-full w-full"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Clean blueprint placeholder frame */}
              <rect
                x="68"
                y="46"
                width="344"
                height="178"
                rx="14"
                fill="var(--bg-surface)"
                stroke="var(--tier-placeholder-border)"
                strokeOpacity="0.55"
                strokeDasharray="6 5"
              />
              <rect x="96" y="74" width="132" height="12" rx="6" fill="var(--bg-subtle)" />
              <rect x="96" y="98" width="288" height="8" rx="4" fill="var(--bg-subtle)" />
              <rect x="96" y="116" width="224" height="8" rx="4" fill="var(--bg-subtle)" />
              <rect x="96" y="148" width="84" height="48" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <rect x="194" y="148" width="84" height="48" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
              <rect x="292" y="148" width="92" height="48" rx="8" fill="var(--bg-canvas)" stroke="var(--border-subtle)" />
            </svg>
          )}
        </div>
      )}

      {/* Project brand logo mark overlaid cleanly at bottom-left */}
      <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
        <ProjectLogoMark projectId={projectId} title={title} logoUrl={logoUrl} />
      </div>

      {/* Subtle blueprint caption only when placeholder & Preview Mode OFF */}
      {isPlaceholder && !previewMode && !coverImage && (
        <span className="absolute right-3 bottom-3 z-10 rounded-md border border-tier-placeholder-border/40 bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-tier-placeholder-tint-ink backdrop-blur-sm">
          Add coverImage in portfolio.ts
        </span>
      )}
    </div>
  );
}

interface ContributionLogoProps {
  id: string;
  target: string;
  logoUrl?: string;
}

export function ContributionLogo({
  id,
  target,
  logoUrl,
}: ContributionLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (logoUrl && !imgFailed) {
    return (
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-canvas p-1.5">
        <img
          src={logoUrl}
          alt={`${target} logo`}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-canvas"
    >
      {id.includes('ui') ? (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
          <rect x="4" y="5" width="20" height="6" rx="2" stroke="var(--tier-flagship-text)" strokeWidth="1.6" />
          <rect x="4" y="14" width="9" height="9" rx="2" stroke="var(--text-primary)" strokeWidth="1.5" />
          <rect x="15" y="14" width="9" height="9" rx="2" fill="var(--tier-flagship-tint)" stroke="var(--tier-flagship-bg)" strokeWidth="1.5" />
        </svg>
      ) : id.includes('tooling') ? (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
          <path d="M9 9 4 14l5 5M19 9l5 5-5 5" stroke="var(--text-primary)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 6 12 22" stroke="var(--tier-flagship-bg)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : id.includes('docs') ? (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
          <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H13v19H7.5A2.5 2.5 0 0 0 5 25.5v-19Z" stroke="var(--text-primary)" strokeWidth="1.5" />
          <path d="M23 6.5A2.5 2.5 0 0 0 20.5 4H15v19h5.5a2.5 2.5 0 0 1 2.5 2.5v-19Z" stroke="var(--tier-live-dot)" strokeWidth="1.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
          <circle cx="14" cy="8" r="3.5" stroke="var(--tier-flagship-text)" strokeWidth="1.6" />
          <circle cx="7" cy="19" r="3" stroke="var(--text-primary)" strokeWidth="1.5" />
          <circle cx="21" cy="19" r="3" stroke="var(--tier-live-dot)" strokeWidth="1.5" />
          <path d="M12 11 8.5 16.5M16 11l3.5 5.5M10 19h8" stroke="var(--border-hover)" strokeWidth="1.4" />
        </svg>
      )}
    </span>
  );
}

interface CertificationVisualHeaderProps {
  id: string;
  issuer: string;
  title?: string;
  category?: string;
  badgeImage?: string;
  certificateImage?: string;
  isPlaceholder?: boolean;
}

export function CertificationVisualHeader({
  id,
  issuer,
  title,
  category,
  badgeImage,
  certificateImage,
  isPlaceholder = false,
}: CertificationVisualHeaderProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [certImgFailed, setCertImgFailed] = useState(false);

  if (certificateImage && !certImgFailed) {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden border-b border-border-subtle bg-canvas p-4 sm:h-52">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <img
          src={certificateImage}
          alt={`${title ?? issuer} certificate`}
          decoding="async"
          onError={() => setCertImgFailed(true)}
          className="relative z-10 max-h-full max-w-full rounded-md border border-border-subtle bg-white object-contain shadow-md motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
    );
  }

  if (!isPlaceholder && id.includes('tesda')) {
    return (
      <div className="relative flex h-48 w-full flex-col items-center justify-center overflow-hidden border-b border-border-subtle bg-canvas px-6 py-5 sm:h-52">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, var(--tier-flagship-tint) 0%, transparent 68%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-tier-flagship-border/60 bg-surface shadow-card"
          >
            <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
              <path
                d="M18 4 7 8.5v8.2c0 6.8 4.6 12.1 11 14.3 6.4-2.2 11-7.5 11-14.3V8.5L18 4Z"
                fill="var(--tier-flagship-tint)"
                stroke="var(--tier-flagship-bg)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <rect
                x="13"
                y="12.5"
                width="10"
                height="8.5"
                rx="1.6"
                stroke="var(--text-primary)"
                strokeWidth="1.5"
              />
              <path
                d="M15.5 23.5h5M18 21v2.5"
                stroke="var(--tier-live-dot)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="18" cy="16.75" r="1.4" fill="var(--tier-flagship-bg)" />
            </svg>
          </span>
          <span className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-tier-flagship-text">
            TESDA · Philippines
          </span>
          <span className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-text-primary">
            NATIONAL CERTIFICATE II
          </span>
          <span className="mt-0.5 font-mono text-[11px] text-text-muted">
            Computer Systems Servicing (CSS)
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-20 w-full items-center justify-between overflow-hidden border-b border-border-subtle bg-canvas px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative z-10 flex items-center gap-3">
        {badgeImage && !imgFailed ? (
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-surface p-1.5">
            <img
              src={badgeImage}
              alt={`${issuer} badge`}
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface shadow-card"
          >
            {id.includes('react') ? (
              <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
                <circle cx="14" cy="14" r="2.2" fill="var(--tier-flagship-bg)" />
                <ellipse cx="14" cy="14" rx="10" ry="4" stroke="var(--tier-flagship-bg)" strokeWidth="1.5" />
                <ellipse cx="14" cy="14" rx="10" ry="4" stroke="var(--tier-flagship-text)" strokeWidth="1.5" transform="rotate(60 14 14)" />
                <ellipse cx="14" cy="14" rx="10" ry="4" stroke="var(--tier-flagship-text)" strokeWidth="1.5" transform="rotate(120 14 14)" />
              </svg>
            ) : id.includes('fullstack') ? (
              <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
                <ellipse cx="14" cy="8" rx="8" ry="3.2" stroke="var(--tier-live-dot)" strokeWidth="1.6" />
                <path d="M6 8v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V8" stroke="var(--text-primary)" strokeWidth="1.5" />
                <path d="M6 14v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-6" stroke="var(--tier-flagship-text)" strokeWidth="1.5" />
              </svg>
            ) : id.includes('testing') ? (
              <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
                <path d="M14 4 6 7.5v6.2c0 5.1 3.4 9.1 8 10.5 4.6-1.4 8-5.4 8-10.5V7.5L14 4Z" stroke="var(--tier-live-dot)" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="m10.5 14.3 2.4 2.4 4.8-5" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
                <path d="M8.5 19.5h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 9.6 10a4.5 4.5 0 0 0-1.1 9.5Z" stroke="var(--tier-flagship-bg)" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M11 15h6" stroke="var(--tier-featured-tint-ink)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </span>
        )}
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted">
          {category ?? 'Credential Badge'}
        </span>
      </div>
      <span
        aria-hidden="true"
        className="relative z-10 h-2 w-2 rounded-full bg-tier-live-dot"
      />
    </div>
  );
}

interface AchievementVisualBannerProps {
  id: string;
  title: string;
  imageUrl?: string;
}

export function AchievementVisualBanner({
  id,
  title,
  imageUrl,
}: AchievementVisualBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(imageUrl && !imgFailed);

  return (
    <div
      className={`relative mb-3 w-full overflow-hidden rounded-lg border border-border-subtle bg-surface ${
        showPhoto ? 'aspect-square' : 'aspect-[16/7]'
      }`}
    >
      {showPhoto ? (
        <img
          src={imageUrl}
          alt={`${title} visual`}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      ) : (
        <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, var(--border-hover) 1px, transparent 0)',
              backgroundSize: '14px 14px',
            }}
          />
          {id.includes('dean') ? (
            <svg viewBox="0 0 180 76" className="relative h-full w-full" fill="none">
              <circle cx="90" cy="38" r="22" fill="var(--tier-featured-tint)" stroke="var(--tier-featured-border)" strokeWidth="1.4" />
              <path d="m90 25 3.6 7.3 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2L90 25Z" stroke="var(--tier-featured-tint-ink)" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ) : id.includes('hackathon') ? (
            <svg viewBox="0 0 180 76" className="relative h-full w-full" fill="none">
              <rect x="46" y="42" width="26" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-hover)" />
              <rect x="77" y="24" width="26" height="40" rx="4" fill="var(--tier-flagship-tint)" stroke="var(--tier-flagship-bg)" />
              <rect x="108" y="48" width="26" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border-hover)" />
              <circle cx="90" cy="14" r="4" fill="var(--tier-featured-tint-ink)" />
            </svg>
          ) : (
            <svg viewBox="0 0 180 76" className="relative h-full w-full" fill="none">
              <path d="M90 14 66 24v16c0 12 10 21 24 25 14-4 24-13 24-25V24L90 14Z" fill="var(--bg-subtle)" stroke="var(--tier-flagship-text)" strokeWidth="1.5" />
              <path d="m81 38 6 6 12-13" stroke="var(--tier-live-dot)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}

interface OrganizationLogoProps {
  id: string;
  organization: string;
  logoUrl?: string;
}

export function OrganizationLogo({
  id,
  organization,
  logoUrl,
}: OrganizationLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (logoUrl && !imgFailed) {
    return (
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-canvas p-1.5">
        <img
          src={logoUrl}
          alt={`${organization} logo`}
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const initials = organization
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-bold tracking-[-0.02em] ${
        id.includes('intern')
          ? 'border-tier-flagship-border bg-tier-flagship-tint/50 text-tier-flagship-tint-ink'
          : 'border-border-subtle bg-canvas text-text-primary'
      }`}
    >
      {initials || 'OR'}
    </span>
  );
}
