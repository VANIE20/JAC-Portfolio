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
  filterProjects,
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

test('CommandPalette-to-ProjectModal handoff and Ctrl+K toggle preserve opener focus (QA-01)', () => {
  const paletteSource = readFileSync(
    new URL('../src/components/ui/CommandPalette.tsx', import.meta.url),
    'utf8',
  );
  const appSource = readFileSync(
    new URL('../src/App.tsx', import.meta.url),
    'utf8',
  );

  // CommandPalette must invoke item.onSelect() before onClose() so project modal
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

  // App must hand off paletteTriggerRef when opening a project from CommandPalette
  // rather than calling handleOpenProject(project) with no trigger.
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
