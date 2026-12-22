import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { preload } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';

const MIN_INTRO_MS = 850;
const MAX_WAIT_MS = 5000;

function collectCriticalAssets(): string[] {
  const urls = new Set<string>();
  if (PORTFOLIO.profile.avatarUrl) urls.add(PORTFOLIO.profile.avatarUrl);
  urls.add('/profile-icons/ph.svg');

  for (const project of PORTFOLIO.projects) {
    if (!project.isPlaceholder && project.coverImage) {
      urls.add(project.coverImage);
    }
  }
  for (const achievement of PORTFOLIO.achievements) {
    if (!achievement.isPlaceholder && achievement.imageUrl) {
      urls.add(achievement.imageUrl);
    }
  }
  for (const cert of PORTFOLIO.certifications) {
    if (cert.isPlaceholder) continue;
    if (cert.certificateImage) urls.add(cert.certificateImage);
    if (cert.badgeImage) urls.add(cert.badgeImage);
  }

  return Array.from(urls);
}

function preloadAndDecodeImage(src: string, pool: HTMLImageElement[]): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    pool.push(img);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const decodeThenFinish = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    img.onload = decodeThenFinish;
    img.onerror = finish;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      decodeThenFinish();
    }
  });
}

function letters(text: string) {
  return Array.from(text, (letter, index) => (
    <span key={index} data-letter={letter.toUpperCase()} className="inline-block">
      {letter}
    </span>
  ));
}

// Measure the real glyphs without splitting the dashboard's selectable text.
function letterTargets(selector: string) {
  const range = document.createRange();
  const targets = new Map<string, DOMRect[]>();
  for (const element of document.querySelectorAll(selector)) {
    for (const node of element.childNodes) {
      if (!(node instanceof Text)) continue;
      for (let i = 0; i < node.length; i++) {
        const key = node.data[i].toUpperCase();
        if (!/[A-Z]/.test(key)) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (
          !rect.width || rect.top < 0 || rect.bottom > window.innerHeight ||
          rect.left < 0 || rect.right > window.innerWidth
        ) continue;
        if (!targets.has(key)) targets.set(key, []);
        targets.get(key)!.push(rect);
      }
    }
  }
  return targets;
}

function isInViewport(element: HTMLElement | null): element is HTMLElement {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.top >= 0 &&
    rect.bottom <= window.innerHeight &&
    rect.left >= 0 &&
    rect.right <= window.innerWidth
  );
}

function mergeLetters(
  intro: HTMLElement,
  name: HTMLElement | null,
  heroVisible: boolean,
  finish: () => void,
) {
  // Ignore the entrance transforms for one synchronous measurement, before paint.
  document.documentElement.classList.add('measure-intro');
  let greeting, dashboard;
  try {
    greeting = heroVisible
      ? letterTargets('#hero-name')
      : letterTargets('header a[href="#home"]');
    dashboard = letterTargets(
      heroVisible
        ? '#hero-heading span, header nav a, header nav a span, #home p, #home a, #home a span, #home dt'
        : 'header nav a, header nav a span, main h2, main h3, main p, main a, main a span, main button, main dt',
    );
  } finally {
    document.documentElement.classList.remove('measure-intro');
  }

  const animations: Animation[] = [];
  const spans = intro.querySelectorAll<HTMLElement>('[data-letter]');
  const starts = Array.from(spans, (span) => span.getBoundingClientRect());
  const travel = 800;
  const stagger = 10;
  spans.forEach((span, i) => {
    const isName = span.parentElement?.hasAttribute('data-name');
    const target = (isName ? greeting : dashboard).get(span.dataset.letter!)?.shift();
    const start = starts[i];
    const x = target ? target.left + target.width / 2 - start.left - start.width / 2 : 0;
    const y = target ? target.top + target.height / 2 - start.top - start.height / 2 : -16;
    // Keep small letters from ballooning over the large hero headline.
    const scale = isName
      ? heroVisible || !target
        ? 1
        : Math.min(target.height, 26) / start.height
      : target
        ? Math.min(target.height, 22) / start.height
        : 1;
    const delay = i * stagger;
    animations.push(
      span.animate(
        [{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(${scale})` }],
        { duration: travel, delay, easing: 'cubic-bezier(.42,0,.18,1)', fill: 'both' },
      ),
      span.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: isName ? 140 : 350, delay: delay + (isName ? 708 : 450), fill: 'both' },
      ),
    );
  });
  const backdrop = intro.querySelector('[data-backdrop]')!.animate(
    [{ opacity: 1 }, { opacity: 0.92, offset: 0.35 }, { opacity: 0, offset: 0.85 }, { opacity: 0 }],
    { duration: travel + (spans.length - 1) * stagger, fill: 'both' },
  );
  backdrop.onfinish = finish;
  animations.push(backdrop);
  if (name) {
    animations.push(
      name.animate([{ opacity: 0 }, { opacity: 1 }], {
        delay: 815, duration: 140, fill: 'both',
      }),
    );
  }
  return () => animations.forEach((animation) => animation.cancel());
}

export function IntroLoader({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'loading' | 'merging' | 'done'>('loading');
  const [progress, setProgress] = useState(0.08);
  const [ready, setReady] = useState(false);
  const intro = useRef<HTMLDivElement>(null);
  const mergeStartedRef = useRef(false);
  const done = shouldReduceMotion || phase === 'done';
  const merging = phase === 'merging' && !done;
  const dismiss = () => setPhase('done');

  useEffect(() => {
    if (done) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPhase('done');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [done]);

  // Sync loading bar with actual font readiness and decoded critical images.
  useEffect(() => {
    if (done || phase !== 'loading') return;

    let cancelled = false;
    const assets = collectCriticalAssets();
    const totalTasks = assets.length + 1; // critical images + document.fonts.ready
    let completed = 0;
    let assetsReady = false;
    let minElapsed = false;
    const decodedPool: HTMLImageElement[] = [];

    const checkReady = () => {
      if (cancelled) return;
      if (assetsReady && minElapsed) {
        setProgress(1);
        setReady(true);
      }
    };

    const bump = () => {
      if (cancelled) return;
      completed += 1;
      setProgress(Math.max(0.08, completed / totalTasks));
    };

    const fontsTask = document.fonts?.ready
      ? document.fonts.ready.then(bump, bump)
      : Promise.resolve().then(bump);

    const imageTasks = assets.map((src) =>
      preloadAndDecodeImage(src, decodedPool).then(bump),
    );

    void Promise.all([fontsTask, ...imageTasks]).then(() => {
      assetsReady = true;
      checkReady();
    });

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      checkReady();
    }, MIN_INTRO_MS);

    const maxTimer = window.setTimeout(() => {
      if (cancelled) return;
      setProgress(1);
      setReady(true);
    }, MAX_WAIT_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [done, phase]);

  // Failsafe in case a backgrounded tab delays Framer Motion's onAnimationComplete.
  useEffect(() => {
    if (!ready || done || phase !== 'loading') return;
    const failsafe = window.setTimeout(() => {
      if (!mergeStartedRef.current) {
        mergeStartedRef.current = true;
        startTransition(() => setPhase('merging'));
      }
    }, 900);
    return () => window.clearTimeout(failsafe);
  }, [ready, done, phase]);

  useLayoutEffect(() => {
    if (!merging || !intro.current) return;
    if (!Element.prototype.animate) {
      setPhase('done');
      return;
    }
    const heroName = document.getElementById('hero-name');
    const heroVisible = isInViewport(heroName);
    const nameTarget = heroVisible
      ? heroName
      : document.querySelector<HTMLElement>('header a[href="#home"]');
    const finish = () => setPhase('done');
    const startScrollY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startScrollY) > 16) finish();
    };
    const cancel = mergeLetters(intro.current, nameTarget, heroVisible, finish);
    window.addEventListener('resize', finish);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancel();
      window.removeEventListener('resize', finish);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [merging]);

  if (!done && PORTFOLIO.profile.avatarUrl) {
    preload(PORTFOLIO.profile.avatarUrl, { as: 'image', fetchPriority: 'high' });
  }

  const displayProgress = ready ? 1 : Math.min(0.94, Math.max(0.08, progress));

  return (
    <>
      <div className="contents" inert={!done}>
        {(done || merging) && children}
      </div>
      {!done && (
        <div ref={intro} className="fixed inset-0 z-[70] grid place-items-center overflow-hidden px-6 text-text-primary">
          <div data-backdrop className="absolute inset-0 bg-canvas" />
          <motion.div
            role="status"
            aria-label={`Welcome to ${PORTFOLIO.profile.name} Portfolio. Loading`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATIONS.reveal, ease: EASE_CRISP }}
            className="relative text-center"
          >
            <p aria-hidden="true" className="font-serif text-[clamp(3.25rem,14vw,5.25rem)] leading-none tracking-[-0.045em] italic">
              {letters('Welcome')}
            </p>
            <p aria-hidden="true" className="mt-4 text-[12px] font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
              <span data-name>{letters(PORTFOLIO.profile.name)}</span>{' '}
              <span className="text-text-muted">{letters('Portfolio')}</span>
            </p>
            <div aria-hidden="true" className={`mx-auto mt-8 h-0.5 w-44 overflow-hidden rounded-full bg-border-subtle transition-opacity sm:w-52 ${merging ? 'opacity-0' : ''}`}>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: displayProgress }}
                transition={{ duration: ready ? 0.28 : 0.22, ease: 'easeOut' }}
                onAnimationComplete={() => {
                  if (ready && !mergeStartedRef.current) {
                    mergeStartedRef.current = true;
                    startTransition(() => setPhase('merging'));
                  }
                }}
                className="h-full origin-left rounded-full bg-tier-flagship-bg"
              />
            </div>
            <p aria-hidden="true" className="mt-3 text-xs tracking-wide text-text-muted">
              {letters('Loading')}
              <span
                className={`ml-1.5 font-mono tabular-nums transition-opacity duration-200 ${merging ? 'opacity-0' : ''}`}
              >
                {Math.round(displayProgress * 100)}%
              </span>
            </p>
          </motion.div>
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-5 bottom-5 cursor-pointer rounded-full px-4 py-3 text-xs font-medium text-text-muted transition-colors hover:text-text-primary sm:right-8"
          >
            Skip Intro
          </button>
        </div>
      )}
    </>
  );
}
