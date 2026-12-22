import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import {
  THEME_STORAGE_KEY,
  resolveInitialTheme,
} from '../src/lib/theme.ts';
import {
  NAV_SECTIONS,
  PORTFOLIO,
  PROJECT_CATEGORIES,
  TECH_CATEGORIES,
  computeAge,
  filterProjects,
  filterTechStack,
} from '../src/data/portfolio.ts';

test('resolveInitialTheme honors persisted valid light or dark preference', () => {
  assert.equal(THEME_STORAGE_KEY, 'jhuvanie-theme');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
});

test('resolveInitialTheme defaults to Dark Studio for missing or invalid values', () => {
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'dark');
  assert.equal(resolveInitialTheme('sepia', true), 'dark');
  assert.equal(resolveInitialTheme('sepia', false), 'dark');
  assert.equal(resolveInitialTheme('', false), 'dark');
});

test('Theme reveal respects reduced motion and the header shows the name without punctuation', () => {
  const header = readFileSync(new URL('../src/components/layout/Header.tsx', import.meta.url), 'utf8');
  const hook = readFileSync(new URL('../src/lib/useTheme.ts', import.meta.url), 'utf8');
  assert.match(header, /href="#home"[^>]*>\s*\{PORTFOLIO.profile.name\}\s*<\/a>/);
  assert.match(hook, /!document.startViewTransition[\s\S]*prefers-reduced-motion: reduce/);
});

test('v3 Studio-Minimalist stylesheets retire all legacy pastel-* tokens', () => {
  const tokensCss = readFileSync(
    new URL('../src/styles/tokens.css', import.meta.url),
    'utf8',
  );
  const indexCss = readFileSync(
    new URL('../src/styles/index.css', import.meta.url),
    'utf8',
  );

  assert.doesNotMatch(
    tokensCss,
    /pastel-/,
    'src/styles/tokens.css must not contain legacy pastel-* tokens',
  );
  assert.doesNotMatch(
    indexCss,
    /pastel-/,
    'src/styles/index.css must not contain legacy pastel-* tokens',
  );
  assert.match(
    tokensCss,
    /:root,\s*\r?\n\[data-theme="dark"\]/,
    'src/styles/tokens.css must define Dark Studio as :root default',
  );
  assert.match(
    tokensCss,
    /--bg-canvas:\s*#141414/i,
    'Dark Studio canvas must be matte charcoal #141414',
  );
  assert.match(
    tokensCss,
    /--bg-canvas:\s*#F7F7F5/i,
    'Light Studio canvas must be crisp matte paper #F7F7F5',
  );
});

test('portfolio data preserves real projects, flagship uniqueness, and editable draft slots', () => {
  assert.equal(PORTFOLIO.profile.name, 'Jhuvanie');
  assert.equal(PORTFOLIO.profile.fullName, 'Jhuvanie A. Cagampang');
  assert.equal(PORTFOLIO.profile.heroLine1, "I'M A FULL STACK");
  assert.equal(PORTFOLIO.profile.heroLine2, 'DEVELOPER');
  assert.equal(PORTFOLIO.profile.availability.active, false);
  assert.equal(PORTFOLIO.profile.country, 'Philippines');
  assert.equal(PORTFOLIO.profile.city, 'Matanao, Davao del Sur');
  assert.equal(PORTFOLIO.profile.highSchool, 'Matanao National High School');
  assert.equal(PORTFOLIO.profile.smsHref, 'sms:+639655297933');
  assert.equal(PORTFOLIO.profile.emailIsPlaceholder, false);
  assert.equal(PORTFOLIO.profile.socials.length, 6);
  assert.ok(PORTFOLIO.profile.socials.every((s) => !s.isPlaceholder));
  assert.equal(computeAge(2003, 11, 20, new Date(2026, 10, 19)), 22);
  assert.equal(computeAge(2003, 11, 20, new Date(2026, 10, 20)), 23);
  assert.equal(
    PORTFOLIO.profile.institution,
    'University of Mindanao Digos City',
  );
  assert.equal(PORTFOLIO.profile.timezone, 'Asia/Manila');
  assert.match(PORTFOLIO.about.whoIAm, /BSIT/i);
  assert.match(PORTFOLIO.about.whoIAm, /computer networking/i);
  assert.doesNotMatch(PORTFOLIO.about.whoIAm, /Digos|Matanao/i);
  assert.ok(!PORTFOLIO.about.focusPillars.includes('Windows Systems'));
  assert.ok(PORTFOLIO.about.focusPillars.includes('Computer Networking'));

  const shipped = PORTFOLIO.projects.filter((project) => !project.isPlaceholder);
  const placeholders = PORTFOLIO.projects.filter((project) => project.isPlaceholder);

  assert.equal(shipped.length, 5);
  assert.equal(placeholders.length, 2);

  const sigla = PORTFOLIO.projects.find((project) => project.id === 'sigla-gymko');
  assert.ok(sigla, 'SIGLA deployed project must exist');
  assert.equal(sigla.group, 'deployed');
  assert.equal(sigla.tier, 'standard');
  assert.equal(sigla.deployedAt, 'MMA Fitness Gym');
  assert.equal(sigla.deployedDate, 'December 17, 2026');
  assert.equal(sigla.coverImage, '/SIGLA.webp');
  assert.equal(sigla.team?.length, 3);
  assert.equal(sigla.gallery?.length, 4);
  assert.deepEqual(
    sigla.languages?.map((l) => [l.name, l.percentage]),
    [
      ['JavaScript', 51.3],
      ['PHP', 30.4],
      ['C#', 10.3],
      ['CSS', 4.1],
      ['PowerShell', 3.6],
      ['C++', 0.3],
    ],
  );

  const personalShipped = shipped.filter((p) => p.group === 'personal-school');
  assert.deepEqual(
    personalShipped.map((p) => p.id),
    ['rivalry', 'eduwallet', 'perf-diagnostics-monitor', 'sk-tourna'],
  );
  assert.equal(personalShipped[0]?.coverImage, '/Rivalry.webp');
  assert.deepEqual(
    personalShipped[0]?.languages?.map((l) => [l.name, l.percentage]),
    [
      ['TypeScript', 49.7],
      ['CSS', 49.5],
      ['Other', 0.8],
    ],
  );
  assert.equal(personalShipped[1]?.coverImage, '/projects/eduwallet/cover.webp');
  assert.equal(personalShipped[1]?.category, 'Mobile Apps');
  assert.equal(personalShipped[1]?.team?.length, 3);
  assert.equal(personalShipped[1]?.gallery?.length, 7);
  assert.deepEqual(
    personalShipped[1]?.languages?.map((l) => [l.name, l.percentage]),
    [
      ['TypeScript', 97.2],
      ['PLpgSQL', 2.8],
    ],
  );
  assert.equal(personalShipped[2]?.coverImage, '/PDM.webp');
  assert.deepEqual(
    personalShipped[2]?.languages?.map((l) => [l.name, l.percentage]),
    [
      ['C#', 74.7],
      ['PowerShell', 16.6],
      ['Python', 7.9],
      ['Other', 0.8],
    ],
  );
  assert.equal(personalShipped[3]?.coverImage, '/SK-Tourna.webp');
  assert.deepEqual(
    personalShipped[3]?.languages?.map((l) => [l.name, l.percentage]),
    [
      ['JavaScript', 65.5],
      ['CSS', 34.2],
      ['HTML', 0.3],
    ],
  );

  const indexHtml = readFileSync(
    new URL('../index.html', import.meta.url),
    'utf8',
  );
  assert.doesNotMatch(
    JSON.stringify(PORTFOLIO) + indexHtml,
    /\b3D\b|terrain-lab|Terrain Lab/i,
    'Portfolio data and index.html must not contain 3D tools or Terrain Lab copy',
  );

  const flagships = PORTFOLIO.projects.filter(
    (project) => project.tier === 'flagship',
  );
  assert.equal(flagships.length, 0, 'Flagship badge removed per owner preference');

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

test('techStack contains 35 items (including DB/Cloud & Orca/AI LLMs, excluding Playwright/Postman) with React primary first', () => {
  assert.equal(PORTFOLIO.techStack.length, 35);
  assert.equal(PORTFOLIO.techStack[0]?.id, 'react');
  assert.equal(PORTFOLIO.techStack[0]?.primary, true);

  const uniqueIds = new Set(PORTFOLIO.techStack.map((item) => item.id));
  assert.equal(uniqueIds.size, 35, 'All 35 techStack IDs must be unique');

  const expectedCategories = [
    'All',
    'Frontend',
    'Backend',
    'Mobile',
    'Database',
    'Tools',
  ];
  assert.deepEqual([...TECH_CATEGORIES], expectedCategories);

  assert.equal(filterTechStack(PORTFOLIO.techStack, 'All').length, 35);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Frontend').length, 8);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Backend').length, 5);
  assert.equal(filterTechStack(PORTFOLIO.techStack, 'Mobile').length, 3);
  const databases = filterTechStack(PORTFOLIO.techStack, 'Database');
  assert.equal(databases.length, 9);
  for (const id of ['supabase', 'cloudflare', 'firebase', 'mariadb', 'xampp']) {
    assert.ok(
      databases.some((item) => item.id === id),
      `Database category must include ${id}`,
    );
  }
  const tools = filterTechStack(PORTFOLIO.techStack, 'Tools');
  assert.equal(tools.length, 10);
  for (const id of ['orca', 'gemini', 'codex', 'claude', 'copilot']) {
    assert.ok(
      tools.some((item) => item.id === id),
      `Tools category must include ${id}`,
    );
  }
  for (const removed of ['playwright', 'postman']) {
    assert.ok(
      !PORTFOLIO.techStack.some((item) => item.id === removed),
      `techStack must not include removed tool ${removed}`,
    );
  }
});

test('experience, achievements, and certifications include verified entries while placeholder sections remain clean (zero SEFMAS)', () => {
  assert.ok(PORTFOLIO.experience.length >= 3);
  assert.ok(PORTFOLIO.achievements.length >= 3);
  assert.ok(PORTFOLIO.certifications.length >= 4);
  assert.ok(PORTFOLIO.contributions.length >= 4);

  const dasureco = PORTFOLIO.experience.find(
    (item) => item.id === 'exp-dasureco-ojt',
  );
  assert.ok(dasureco, 'DASURECO OJT experience entry must exist');
  assert.equal(dasureco.isPlaceholder, false);
  assert.match(dasureco.organization, /DASURECO/i);
  assert.equal(dasureco.gallery?.length, 5);
  assert.match(dasureco.badge ?? '', /Best in Immersion/i);

  const olympiad = PORTFOLIO.achievements.find(
    (item) => item.id === 'ach-it-olympiad-2026',
  );
  assert.ok(olympiad, 'IT Olympiad 2026 Champion achievement must exist');
  assert.equal(olympiad.isPlaceholder, false);
  assert.equal(olympiad.venue, 'Ateneo de Davao University');
  assert.equal(olympiad.date, 'October 16, 2026');
  assert.equal(olympiad.gallery?.length, 5);
  assert.ok(olympiad.team?.includes('Andrei Rafael Cataluña'));
  assert.ok(olympiad.team?.includes('Jireh Bernales'));
  assert.equal(olympiad.coach, 'John Raven Manulat');

  const bestImmersion = PORTFOLIO.achievements.find(
    (item) => item.id === 'ach-best-in-immersion-ict-css',
  );
  assert.ok(bestImmersion, 'Best in Immersion ICT/CSS achievement must exist');
  assert.equal(bestImmersion.isPlaceholder, false);
  assert.equal(
    bestImmersion.imageUrl,
    '/achievements/best-in-immersion-ict-css.webp',
  );
  assert.equal(bestImmersion.gallery?.length, 2);
  assert.ok(bestImmersion.awards?.includes('With Honors'));

  const computerLiteracy = PORTFOLIO.achievements.find(
    (item) => item.id === 'ach-computer-literacy-2024',
  );
  assert.ok(
    computerLiteracy,
    '18th Computer Literacy Training 4x Best in Category achievement must exist',
  );
  assert.equal(computerLiteracy.isPlaceholder, false);
  assert.equal(computerLiteracy.date, 'June 29, 2024');
  assert.equal(computerLiteracy.gallery?.length, 5);
  assert.equal(computerLiteracy.awards?.length, 4);
  assert.ok(computerLiteracy.awards?.includes('Best in Web Design'));

  const aiCert = PORTFOLIO.certifications.find(
    (item) => item.id === 'cert-ched-ai-literacy-2026',
  );
  assert.ok(aiCert, 'CHED ACHIEVE AI Literacy certification must exist');
  assert.equal(aiCert.isPlaceholder, false);
  assert.equal(aiCert.credentialId, '730NVAZK0NGGL');
  assert.equal(aiCert.date, 'September 14, 2026');
  assert.equal(
    aiCert.certificateImage,
    '/certifications/ched-achieve-ai-literacy-2026.webp',
  );

  const tesdaCert = PORTFOLIO.certifications.find(
    (item) => item.id === 'cert-tesda-css-ncii',
  );
  assert.ok(tesdaCert, 'TESDA NC II CSS certification must exist');
  assert.equal(tesdaCert.isPlaceholder, false);
  assert.match(tesdaCert.title, /National Certificate II/i);
  assert.match(tesdaCert.title, /Computer Systems Servicing/i);
  assert.match(tesdaCert.issuer, /TESDA/i);
  assert.equal(tesdaCert.badgeImage, '/certifications/tesda-logo.svg');
  assert.equal(tesdaCert.referencePhotos?.length, 2);

  const windhalos = PORTFOLIO.contributions.find(
    (item) => item.id === 'contrib-windhalos',
  );
  assert.ok(windhalos, 'Merged Windhalos contribution must exist');
  assert.equal(windhalos.isPlaceholder, false);
  assert.equal(windhalos.category, 'Game Dev');
  assert.equal(windhalos.year, '2026');
  assert.equal(windhalos.gallery?.length, 10);
  assert.ok((windhalos.bullets?.length ?? 0) >= 6);
  assert.equal(windhalos.href, undefined, 'Windhalos repo link removed per owner preference');
  assert.deepEqual(
    windhalos.languages?.map((l) => [l.name, l.percentage]),
    [
      ['GDScript', 80.8],
      ['Shell', 5.1],
      ['Python', 4.6],
      ['GDShader', 4.6],
      ['JavaScript', 4.1],
      ['PowerShell', 0.4],
      ['Other', 0.4],
    ],
  );

  const matanao = PORTFOLIO.contributions.find(
    (item) => item.id === 'contrib-mutya-ng-matanao-2023',
  );
  assert.ok(matanao, 'Mutya ng Matanao 2023 contribution must exist');
  assert.equal(matanao.isPlaceholder, false);
  assert.equal(matanao.category, 'Community');
  assert.equal(matanao.year, '2023');
  assert.equal(matanao.gallery?.length, 3);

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

  assert.equal(allDefault.length, 7);
  assert.equal(allPreview.length, 5);
  assert.ok(allPreview.every((project) => !project.isPlaceholder));

  const mobileApps = filterProjects(PORTFOLIO.projects, 'Mobile Apps', true);
  assert.deepEqual(
    mobileApps.map((project) => project.id),
    ['eduwallet'],
  );

  const draftsDefault = filterProjects(PORTFOLIO.projects, 'Drafts', false);
  const draftsPreview = filterProjects(PORTFOLIO.projects, 'Drafts', true);

  assert.equal(draftsDefault.length, 2);
  assert.equal(draftsPreview.length, 0);

  const systems = filterProjects(PORTFOLIO.projects, 'Systems', true);
  assert.deepEqual(
    systems.map((project) => project.id),
    ['perf-diagnostics-monitor'],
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
  const imgTagMatch = portraitSource.match(/<img\s+src=\{activeSrc\}[^>]*\/>/);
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

test('Recruiter Preview Mode hides placeholder email, mailto, and social destinations across Contact, Hero, and CommandPalette (QA-V3-01)', () => {
  const contactSource = readFileSync(
    new URL('../src/components/sections/ContactSection.tsx', import.meta.url),
    'utf8',
  );
  const heroSource = readFileSync(
    new URL('../src/components/sections/HeroSection.tsx', import.meta.url),
    'utf8',
  );
  const paletteSource = readFileSync(
    new URL('../src/components/ui/CommandPalette.tsx', import.meta.url),
    'utf8',
  );

  const contactNormalized = contactSource.replace(/\s+/g, ' ');

  // ContactSection must gate placeholder email display and placeholder socials in Preview Mode (form intentionally removed)
  assert.match(
    contactNormalized,
    /previewMode && PORTFOLIO\.profile\.emailIsPlaceholder/,
    'ContactSection must check previewMode && PORTFOLIO.profile.emailIsPlaceholder',
  );
  assert.match(
    contactNormalized,
    /Direct email will be published once contact details are finalized\./,
    'ContactSection must render the recruiter-safe direct email notice in Preview Mode',
  );
  assert.doesNotMatch(
    contactNormalized,
    /<form\b/,
    'ContactSection should spotlight direct contacts and channels without the inquiry form',
  );
  assert.match(
    contactNormalized,
    /PORTFOLIO\.profile\.socials\.filter\(\s*\([^)]*\)\s*=>\s*![a-zA-Z0-9_]+\.isPlaceholder\s*\)/,
    'ContactSection must filter out placeholder socials when previewMode is active',
  );
  assert.match(
    contactNormalized,
    /Public social profiles and resume link are being finalized\./,
    'ContactSection must render the recruiter-safe channels notice when no public socials are available',
  );

  assert.doesNotMatch(
    heroSource,
    /Get in Touch|Copy Email|onCopyEmail|PORTFOLIO\.profile\.email/,
    'Hero should omit the secondary contact actions in both modes',
  );

  // CommandPalette must omit Copy Contact Email when previewMode && PORTFOLIO.profile.emailIsPlaceholder
  assert.match(
    paletteSource,
    /previewMode\s*&&\s*PORTFOLIO\.profile\.emailIsPlaceholder/,
    'CommandPalette must omit Copy Contact Email action when previewMode && PORTFOLIO.profile.emailIsPlaceholder',
  );
});

test('AboutSection Tech Stack tiles stack the Primary badge below the label and loop in 2 rows when All is active (QA-V3-02)', () => {
  const aboutSource = readFileSync(
    new URL('../src/components/sections/AboutSection.tsx', import.meta.url),
    'utf8',
  );
  const tokensCss = readFileSync(
    new URL('../src/styles/tokens.css', import.meta.url),
    'utf8',
  );

  const normalizedAbout = aboutSource.replace(/\s+/g, ' ');

  assert.match(
    normalizedAbout,
    /<TechIcon name=\{tech\.id\} className="[^"]*h-\[22px\][^"]*w-\[22px\][^"]*"/,
    'Tech Stack tile must keep the 22x22px TechIcon',
  );
  assert.match(
    normalizedAbout,
    /className="[^"]*\bflex\b[^"]*\bmin-w-0\b[^"]*\bflex-col\b[^"]*"[\s\S]*?\{tech\.name\}[\s\S]*?<\/div>/,
    'Tech Stack tile must wrap tech.name inside a flex min-w-0 flex-col container',
  );
  assert.doesNotMatch(
    normalizedAbout,
    /<span>Primary<\/span>/,
    'Tech Stack tile must omit the Primary badge per owner preference',
  );
  assert.match(
    normalizedAbout,
    /visibleTech\.length > 10/,
    'Any Tech Stack view exceeding 2 desktop rows (> 10 items, including All and Tools) must switch to the 2-row loop',
  );
  assert.match(
    normalizedAbout,
    /tech-marquee-left[\s\S]*?tech-marquee-right/,
    'Tech Stack 2-row loop must render opposing marquee rows',
  );
  assert.doesNotMatch(
    normalizedAbout,
    /2-row continuous loop/,
    'Tech Stack marquee helper caption text should stay removed',
  );
  assert.match(
    tokensCss,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.tech-marquee-track[\s\S]*?animation:\s*none/,
    'Tech marquee must stop looping cleanly under prefers-reduced-motion: reduce',
  );
});

test('Hero uses balanced centered spacing, closest-side portrait spotlight, and scroll animations + section visuals exist', () => {
  const heroSource = readFileSync(
    new URL('../src/components/sections/HeroSection.tsx', import.meta.url),
    'utf8',
  );
  const portraitSource = readFileSync(
    new URL('../src/components/ui/ProfilePortrait.tsx', import.meta.url),
    'utf8',
  );
  const projectCardSource = readFileSync(
    new URL('../src/components/ui/ProjectCard.tsx', import.meta.url),
    'utf8',
  );
  const contribSource = readFileSync(
    new URL('../src/components/sections/ContributionsSection.tsx', import.meta.url),
    'utf8',
  );
  const certsSource = readFileSync(
    new URL('../src/components/sections/CertificationsSection.tsx', import.meta.url),
    'utf8',
  );
  const expSource = readFileSync(
    new URL('../src/components/sections/ExperienceSection.tsx', import.meta.url),
    'utf8',
  );

  // Hero must not push content all the way down an unconstrained 100svh screen
  assert.doesNotMatch(
    heroSource,
    /lg:min-h-\[calc\(100svh-4rem\)\]\s+lg:items-end/,
    'Hero should center content in a clamped stage height instead of pushing copy to the bottom edge',
  );
  assert.match(heroSource, /useScroll\(/, 'Hero should wire smooth scroll parallax');

  // Portrait spotlight must use closest-side so radial falloff never clips into a square box edge
  assert.match(
    portraitSource,
    /closest-side/,
    'ProfilePortrait radial spotlight should use closest-side for seamless falloff',
  );

  const personalInfoSource = readFileSync(
    new URL('../src/components/ui/PersonalInfoModal.tsx', import.meta.url),
    'utf8',
  );
  assert.doesNotMatch(
    personalInfoSource,
    /birthdate\.label|Age &amp; Birthday/,
    'PersonalInfoModal must display age without exposing the exact birthday date',
  );

  // Bespoke visual artwork & logo marks integrated across Projects, Certifications & Achievements; ContributionLogo stays removed
  assert.match(projectCardSource, /<ProjectVisualCover/, 'ProjectCard must render ProjectVisualCover');
  assert.match(
    projectCardSource,
    /<button[\s\S]*?onClick=\{\(event\)\s*=>\s*\{[\s\S]*?onSelect\(project,\s*event\.currentTarget\)[\s\S]*?<span>Open Case Study<\/span>/,
    'ProjectCard Open Case Study must be an explicit clickable button above the card overlay',
  );
  assert.doesNotMatch(contribSource, /<ContributionLogo/, 'ContributionsSection must keep ContributionLogo boxes removed');
  assert.match(certsSource, /<CertificationVisualHeader/, 'CertificationsSection must render CertificationVisualHeader');
  assert.match(expSource, /<AchievementVisualBanner/, 'ExperienceSection must render AchievementVisualBanner');
  assert.match(
    expSource,
    /const showTimeline = visibleExperience\.length > 1/,
    'ExperienceSection must hide timeline rail, dot, and left padding when only one entry is visible',
  );
});

test('Bi-directional ScrollMotion binds continuously to scroll progress and respects reduced motion', () => {
  const scrollMotionSource = readFileSync(
    new URL('../src/components/ui/ScrollMotion.tsx', import.meta.url),
    'utf8',
  );
  const appSource = readFileSync(
    new URL('../src/App.tsx', import.meta.url),
    'utf8',
  );

  assert.match(scrollMotionSource, /useReducedMotion\(\)/, 'ScrollMotion must respect useReducedMotion()');
  assert.match(scrollMotionSource, /useScroll\(/, 'ScrollMotion must bind animations continuously to scrollYProgress');
  assert.doesNotMatch(appSource, /ScrollCompass/, 'Floating ScrollCompass pill should stay removed for clean minimalism');
});

test('Welcome intro delays the portfolio entrance until completion or dismissal', () => {
  const mainSource = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8');
  const loaderSource = readFileSync(
    new URL('../src/components/ui/IntroLoader.tsx', import.meta.url),
    'utf8',
  );
  assert.match(mainSource, /<IntroLoader>\s*<App \/>\s*<\/IntroLoader>/);
  assert.match(loaderSource, /onAnimationComplete=\{[\s\S]*?setPhase\('merging'\)/);
  assert.match(loaderSource, /document\.fonts/, 'IntroLoader must wait for document.fonts readiness');
  assert.match(loaderSource, /img\.decode\(/, 'IntroLoader must decode critical images before revealing');
  assert.match(loaderSource, /MAX_WAIT_MS/, 'IntroLoader must enforce a safety timeout cap for slow networks');
  const heroSource = readFileSync(
    new URL('../src/components/sections/HeroSection.tsx', import.meta.url),
    'utf8',
  );
  assert.match(loaderSource, /letters\('Welcome'\)[\s\S]*letters\(PORTFOLIO.profile.name\)[\s\S]*letters\('Portfolio'\)[\s\S]*letters\('Loading'\)/);
  assert.match(loaderSource, /letterTargets\('#hero-name'\)/);
  assert.match(heroSource, /id="hero-name">\{PORTFOLIO.profile.name\}/);
  assert.doesNotMatch(loaderSource, /Portfolio · 2026|Full-Stack Developer|Ready\./);
  assert.match(loaderSource, /useReducedMotion\(\)/, 'IntroLoader must skip motion under prefers-reduced-motion');
  assert.match(loaderSource, /Skip Intro/, 'IntroLoader must offer an accessible Skip Intro dismiss control');
  assert.match(loaderSource, /Escape/, 'IntroLoader must allow Escape key dismissal');
  assert.doesNotMatch(
    loaderSource,
    /window\.scrollY\s*>\s*0/,
    'IntroLoader must not abort letter-merge on subpixel #home scroll or hash anchor loads',
  );
  assert.match(
    loaderSource,
    /letterTargets\('header a\[href="#home"\]'\)/,
    'IntroLoader must fall back to the sticky header brand when loaded at a scrolled section hash',
  );
});

test('Finalized portfolio locks placeholders hidden, removes preview toggle, and uses text-only Personal Info', () => {
  const appSource = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  const headerSource = readFileSync(new URL('../src/components/layout/Header.tsx', import.meta.url), 'utf8');
  const paletteSource = readFileSync(new URL('../src/components/ui/CommandPalette.tsx', import.meta.url), 'utf8');
  const expSource = readFileSync(new URL('../src/components/sections/ExperienceSection.tsx', import.meta.url), 'utf8');
  const portraitSource = readFileSync(new URL('../src/components/ui/ProfilePortrait.tsx', import.meta.url), 'utf8');
  const heroSource = readFileSync(new URL('../src/components/sections/HeroSection.tsx', import.meta.url), 'utf8');

  assert.match(appSource, /const previewMode = true;/, 'App must lock previewMode on so placeholders remain hidden');
  assert.doesNotMatch(appSource, /onTogglePreview|setPreviewMode/, 'App must not expose a preview mode toggle');
  assert.doesNotMatch(headerSource, /EyeOff|onTogglePreview|Preview Mode:/, 'Header must hide the preview toggle and drawer label');
  assert.doesNotMatch(paletteSource, /action-preview|onTogglePreview/, 'CommandPalette must omit the preview toggle command');
  assert.doesNotMatch(expSource, /Preview Mode/, 'ExperienceSection subtitle must not reference toggling Preview Mode');
  assert.doesNotMatch(portraitSource, /identity-card\.svg/, 'ProfilePortrait Personal Info badge must omit the ID card icon');
  assert.doesNotMatch(heroSource, /identity-card\.svg/, 'HeroSection mobile Personal Info button must omit the ID card icon');
  assert.match(portraitSource, /\/profile-icons\/ph\.svg/, 'ProfilePortrait Country badge must retain the Philippine flag');

  const footerSource = readFileSync(new URL('../src/components/layout/Footer.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(
    footerSource,
    /Built with React|Ctrl\+K to navigate/,
    'Footer must omit the built-with credit and Ctrl+K hint while keeping the Top button',
  );
  assert.match(footerSource, /<span>Top<\/span>/, 'Footer must retain the Top button');

  assert.deepEqual(
    NAV_SECTIONS.map((s) => s.id),
    ['home', 'about', 'experience', 'certifications', 'projects', 'contributions', 'contacts'],
    'NAV_SECTIONS must place Projects before Contributions and keep Contacts last',
  );
  assert.ok(
    appSource.indexOf('<ProjectsSection') < appSource.indexOf('<ContributionsSection') &&
      appSource.indexOf('<ContributionsSection') < appSource.indexOf('<ContactSection'),
    'App must render Contributions directly after Projects and before Contacts',
  );
});

test('All local portfolio media assets exist on disk as optimized WebP/SVG and use smart loading + cache headers', () => {
  const localPaths = new Set<string>();
  const add = (value?: string) => {
    if (value && value.startsWith('/')) localPaths.add(value);
  };

  add(PORTFOLIO.profile.avatarUrl);
  for (const exp of PORTFOLIO.experience) {
    exp.gallery?.forEach((p) => add(p.src));
  }
  for (const ach of PORTFOLIO.achievements) {
    add(ach.imageUrl);
    ach.gallery?.forEach((p) => add(p.src));
  }
  for (const cert of PORTFOLIO.certifications) {
    add(cert.certificateImage);
    add(cert.badgeImage);
    cert.referencePhotos?.forEach((p) => add(p.src));
  }
  for (const contrib of PORTFOLIO.contributions) {
    contrib.gallery?.forEach((p) => add(p.src));
  }
  for (const project of PORTFOLIO.projects) {
    add(project.coverImage);
    add(project.logoUrl);
    project.gallery?.forEach((p) => add(p.src));
  }

  assert.ok(localPaths.size >= 50, 'Expected at least 50 referenced local portfolio images');
  for (const rel of localPaths) {
    const fileUrl = new URL(`../public${rel}`, import.meta.url);
    assert.ok(existsSync(fileUrl), `Referenced image must exist in public/: ${rel}`);
    assert.match(rel, /\.(webp|svg)$/i, `Image asset must be optimized WebP or SVG: ${rel}`);
  }

  const portraitSource = readFileSync(new URL('../src/components/ui/ProfilePortrait.tsx', import.meta.url), 'utf8');
  const artworkSource = readFileSync(new URL('../src/components/ui/VisualArtwork.tsx', import.meta.url), 'utf8');
  const vercelJson = readFileSync(new URL('../vercel.json', import.meta.url), 'utf8');

  assert.match(portraitSource, /fetchPriority="high"/, 'Hero portrait must request high fetchPriority');
  assert.match(artworkSource, /loading="lazy"/, 'Below-the-fold VisualArtwork images must lazy-load');
  assert.match(vercelJson, /max-age=31536000,\s*immutable/, 'vercel.json must enable long-term image caching');
});
