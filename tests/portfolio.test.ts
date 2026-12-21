import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  THEME_STORAGE_KEY,
  resolveInitialTheme,
} from '../src/lib/theme.ts';
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  TECH_CATEGORIES,
  filterProjects,
  filterTechStack,
} from '../src/data/portfolio.ts';

test('resolveInitialTheme honors persisted valid light or dark preference', () => {
  assert.equal(THEME_STORAGE_KEY, 'jhuvanie-theme');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
});

test('resolveInitialTheme falls back to system preference for missing or invalid values', () => {
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme('sepia', true), 'dark');
  assert.equal(resolveInitialTheme('', false), 'light');
});

test('portfolio data preserves real projects, flagship uniqueness, and editable draft slots', () => {
  assert.equal(PORTFOLIO.profile.name, 'Jhuvanie');
  assert.equal(
    PORTFOLIO.profile.institution,
    'University of Mindanao Digos City',
  );
  assert.equal(PORTFOLIO.profile.timezone, 'Asia/Manila');

  const shipped = PORTFOLIO.projects.filter((project) => !project.isPlaceholder);
  const placeholders = PORTFOLIO.projects.filter((project) => project.isPlaceholder);

  assert.equal(shipped.length, 4);
  assert.equal(placeholders.length, 2);

  const flagships = PORTFOLIO.projects.filter(
    (project) => project.tier === 'flagship',
  );
  assert.equal(flagships.length, 1);
  assert.equal(flagships[0]?.id, 'rivalry');

  for (const project of PORTFOLIO.projects) {
    assert.ok(project.title.trim().length > 0);
    assert.ok(project.highlights.length >= 3, `${project.id} needs >= 3 highlights`);
    assert.ok(
      project.architectureNote.trim().length > 0,
      `${project.id} needs an architectureNote`,
    );
    assert.ok(project.stack.length > 0, `${project.id} needs stack items`);
  }
});

test('techStack contains 27 items with React primary first and all 5 categories populated', () => {
  assert.equal(PORTFOLIO.techStack.length, 27);
  assert.equal(PORTFOLIO.techStack[0]?.id, 'react');
  assert.equal(PORTFOLIO.techStack[0]?.primary, true);

  const uniqueIds = new Set(PORTFOLIO.techStack.map((item) => item.id));
  assert.equal(uniqueIds.size, 27, 'All 27 techStack IDs must be unique');

  const expectedCategories = [
    'All',
    'Frontend',
    'Backend',
    'Mobile',
    'Database',
    'Tools',
  ];
  assert.deepEqual([...TECH_CATEGORIES], expectedCategories);

  assert.equal(filterTechStack(PORTFOLIO.techStack, 'All').length, 27);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Frontend').length, 8);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Backend').length, 5);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Mobile').length, 3);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Database').length, 4);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Tools').length, 7);
});

test('placeholder sections use strictly clean dummy entries with zero SEFMAS references', () => {
  assert.ok(PORTFOLIO.experience.length >= 3);
  assert.ok(PORTFOLIO.achievements.length >= 3);
  assert.ok(PORTFOLIO.certifications.length >= 4);
  assert.ok(PORTFOLIO.contributions.length >= 4);

  assert.ok(PORTFOLIO.experience.every((item) => item.isPlaceholder));
  assert.ok(PORTFOLIO.achievements.every((item) => item.isPlaceholder));
  assert.ok(PORTFOLIO.certifications.every((item) => item.isPlaceholder));
  assert.ok(PORTFOLIO.contributions.every((item) => item.isPlaceholder));

  const serialized = JSON.stringify({
    experience: PORTFOLIO.experience,
    achievements: PORTFOLIO.achievements,
    certifications: PORTFOLIO.certifications,
    contributions: PORTFOLIO.contributions,
  });
  assert.doesNotMatch(
    serialized,
    /sefmas/i,
    'Placeholder sections must not mention SEFMAS',
  );

  assert.deepEqual([...PORTFOLIO.contactTopics], [
    'Internship',
    'Project Collab',
    'Freelance',
    'General Inquiry',
  ]);
});

test('filterProjects hides placeholders in Preview Mode and yields empty state on Drafts', () => {
  assert.ok(PROJECT_CATEGORIES.includes('Drafts'));

  const allDefault = filterProjects(PORTFOLIO.projects, 'All', false);
  const allPreview = filterProjects(PORTFOLIO.projects, 'All', true);

  assert.equal(allDefault.length, 6);
  assert.equal(allPreview.length, 4);
  assert.ok(allPreview.every((project) => !project.isPlaceholder));

  const draftsDefault = filterProjects(PORTFOLIO.projects, 'Drafts', false);
  const draftsPreview = filterProjects(PORTFOLIO.projects, 'Drafts', true);

  assert.equal(draftsDefault.length, 2);
  assert.equal(draftsPreview.length, 0);

  const graphics = filterProjects(PORTFOLIO.projects, '3D & Graphics', true);
  assert.deepEqual(
    graphics.map((project) => project.id),
    ['terrain-lab'],
  );
});

test('CommandPalette-to-Modal handoff (Project & Certification) and Ctrl+K toggle preserve opener focus (QA-01)', () => {
  const paletteSource = readFileSync(
    new URL('../src/components/ui/CommandPalette.tsx', import.meta.url),
    'utf8',
  );
  const appSource = readFileSync(
    new URL('../src/App.tsx', import.meta.url),
    'utf8',
  );

  // CommandPalette must invoke item.onSelect() before onClose() so modal
  // handoff can claim paletteTriggerRef before onClose clears it and schedules rAF focus.
  const executeMatch = paletteSource.match(
    /const executeItem\s*=\s*\([^)]*\)\s*=>\s*\{([\s\S]*?)\};/,
  );
  assert.ok(executeMatch, 'CommandPalette should define executeItem');
  const executeBody = executeMatch[1];
  const selectIndex = executeBody.indexOf('item.onSelect()');
  const closeIndex = executeBody.indexOf('onClose()');
  assert.ok(
    selectIndex !== -1 && closeIndex !== -1 && selectIndex < closeIndex,
    'executeItem must run item.onSelect() before onClose()',
  );

  // App must hand off paletteTriggerRef when opening a project or certification from CommandPalette.
  assert.doesNotMatch(
    appSource,
    /onOpenProject=\{\(project\)\s*=>\s*handleOpenProject\(project\)\}/,
    'CommandPalette onOpenProject must pass the preserved palette trigger',
  );
  assert.match(
    appSource,
    /handleOpenProject\(project,\s*trigger\)/,
    'App must forward the captured palette trigger into handleOpenProject',
  );
  assert.match(
    appSource,
    /handleOpenCertification\(cert,\s*trigger\)/,
    'App must forward the captured palette trigger into handleOpenCertification',
  );

  // Ctrl+K toggle-close must call handleClosePalette() to restore opener focus.
  const keydownMatch = appSource.match(
    /const handleGlobalKeyDown[\s\S]*?\n\s*\};/,
  );
  assert.ok(keydownMatch, 'App should define handleGlobalKeyDown');
  assert.match(
    keydownMatch[0],
    /handleClosePalette\(\)/,
    'Ctrl+K toggle-close must invoke handleClosePalette() to restore focus',
  );
});

test('Header renders #mobile-nav-drawer out of document flow so scroll-spy and anchor jumps do not shift (QA-02)', () => {
  const headerSource = readFileSync(
    new URL('../src/components/layout/Header.tsx', import.meta.url),
    'utf8',
  );

  const drawerMatch = headerSource.match(
    /id="mobile-nav-drawer"[\s\S]*?className="([^"]+)"/,
  );
  assert.ok(drawerMatch, 'Header should render #mobile-nav-drawer with className');
  const classes = drawerMatch[1].split(/\s+/);

  for (const requiredClass of [
    'absolute',
    'inset-x-0',
    'top-full',
    'z-40',
    'max-h-[calc(100dvh-3.5rem)]',
    'overflow-y-auto',
    'shadow-modal',
  ]) {
    assert.ok(
      classes.includes(requiredClass),
      `#mobile-nav-drawer must include "${requiredClass}" to stay out of document flow`,
    );
  }
});

test('ProfilePortrait pre-decodes uploads offscreen and handles img onError fallback (QA-03)', () => {
  const portraitSource = readFileSync(
    new URL('../src/components/ui/ProfilePortrait.tsx', import.meta.url),
    'utf8',
  );

  // Offscreen image probe before committing blob URL
  assert.match(
    portraitSource,
    /new Image\(\)/,
    'ProfilePortrait must pre-decode candidate images offscreen via new Image()',
  );
  assert.match(
    portraitSource,
    /naturalWidth\s*>\s*0\s*&&[\s\S]*?naturalHeight\s*>\s*0/,
    'ProfilePortrait must check naturalWidth > 0 && naturalHeight > 0 before committing preview URL',
  );
  assert.match(
    portraitSource,
    /Could not decode that image file\. Please choose a valid PNG, JPEG, or WebP\./,
    'ProfilePortrait must surface an accessible decode error message on corrupt image bytes',
  );

  // Rendered <img> must handle onError to fall back cleanly to the monogram
  const imgTagMatch = portraitSource.match(/<img[\s\S]*?\/>/);
  assert.ok(imgTagMatch, 'ProfilePortrait should render an <img> element');
  assert.match(
    imgTagMatch[0],
    /onError=/,
    'Rendered portrait <img> must provide an onError fallback handler',
  );
});

test('ProjectCard and ContactSection gate hover translate utilities behind motion-safe: (QA-04)', () => {
  const projectCardSource = readFileSync(
    new URL('../src/components/ui/ProjectCard.tsx', import.meta.url),
    'utf8',
  );
  const contactSource = readFileSync(
    new URL('../src/components/sections/ContactSection.tsx', import.meta.url),
    'utf8',
  );

  for (const [label, source] of [
    ['ProjectCard', projectCardSource],
    ['ContactSection', contactSource],
  ] as const) {
    assert.doesNotMatch(
      source,
      /(?<!motion-safe:)group-hover:-?translate-/,
      `${label} must not use ungated group-hover:translate-* utilities`,
    );
    assert.match(
      source,
      /motion-safe:group-hover:-?translate-/,
      `${label} must gate hover translate utilities with motion-safe:`,
    );
    assert.match(
      source,
      /motion-reduce:transition-none/,
      `${label} must include motion-reduce:transition-none on hover-translated affordances`,
    );
  }
});
