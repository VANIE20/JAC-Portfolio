/**
 * ============================================================================
 * JHUVANIE PORTFOLIO — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to update your profile, links, availability, projects,
 * skills, and UM Digos timeline.
 *
 * Tips for future updates:
 * 1. Replace placeholder email/social URLs and set `isPlaceholder: false`.
 * 2. When a draft project is ready to publish, move it out of 'Drafts',
 *    set `isPlaceholder: false`, and choose a tier ('featured' | 'standard').
 * 3. Toggle "Preview" in the header to verify how recruiters see the site
 *    with all editable placeholder hints & draft slots hidden.
 * ============================================================================
 */

export type ImportanceTier =
  | 'flagship'
  | 'live'
  | 'featured'
  | 'placeholder'
  | 'standard';

export type ProjectCategory =
  | 'Web Apps'
  | '3D & Graphics'
  | 'Systems'
  | 'Drafts';

export type ProjectFilter = 'All' | ProjectCategory;

export type SkillCategory =
  | 'Frontend & UI'
  | '3D & Graphics'
  | 'Systems & Tooling'
  | 'Workflow';

export type SkillFilter = 'All' | SkillCategory;

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  tier: ImportanceTier;
  year: string;
  role: string;
  stack: string[];
  highlights: string[];
  architectureNote: string;
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder?: boolean;
  placeholderHint?: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    handle: string;
    headline: string;
    subheadline: string;
    institution: string;
    shortInstitution: string;
    location: string;
    availability: {
      active: boolean;
      label: string;
    };
    email: string;
    emailIsPlaceholder: boolean;
    nowItems: Array<{ label: string; value: string; isPlaceholder?: boolean }>;
    socials: Array<{ label: string; href: string; isPlaceholder?: boolean }>;
  };
  projects: ProjectItem[];
  skills: Array<{
    category: SkillCategory;
    summary: string;
    items: Array<{
      name: string;
      level: 'Primary' | 'Production' | 'Exploring';
    }>;
  }>;
  about: {
    paragraphs: string[];
    courseworkNote: string;
    courseworkIsPlaceholder: boolean;
    timeline: Array<{
      period: string;
      title: string;
      org: string;
      detail: string;
      isPlaceholder?: boolean;
    }>;
  };
}

export const PROJECT_CATEGORIES: readonly ProjectFilter[] = [
  'All',
  'Web Apps',
  '3D & Graphics',
  'Systems',
  'Drafts',
] as const;

export const SKILL_CATEGORIES: readonly SkillFilter[] = [
  'All',
  'Frontend & UI',
  '3D & Graphics',
  'Systems & Tooling',
  'Workflow',
] as const;

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectFilter,
  previewMode: boolean,
): ProjectItem[] {
  return projects.filter((project) => {
    if (previewMode && project.isPlaceholder) {
      return false;
    }
    if (category === 'All') {
      return true;
    }
    return project.category === category;
  });
}

export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Jhuvanie',
    handle: '@jhuvanie',
    headline:
      'Jhuvanie — Building fast web apps, 3D tools & systems software.',
    subheadline:
      'Student developer at University of Mindanao Digos City focused on typed React interfaces, procedural 3D tooling, and practical software for campus and community organizations.',
    institution: 'University of Mindanao Digos City',
    shortInstitution: 'UM Digos',
    location: 'Digos City, PH',
    availability: {
      active: true,
      label: 'Open to internships & project collabs',
    },
    // EDIT: Replace with your real public contact email and set emailIsPlaceholder: false
    email: 'jhuvanie.dev@example.com',
    emailIsPlaceholder: true,
    nowItems: [
      { label: 'Location', value: 'Digos City, PH' },
      { label: 'Campus', value: 'UM Digos' },
      { label: 'Focus', value: 'Full-Stack · 3D · Systems' },
      { label: 'Shipped', value: '4 Projects + 2 Drafts' },
    ],
    // EDIT: Update hrefs with your live GitHub, LinkedIn, and hosted Resume PDF URL
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/jhuvanie',
        isPlaceholder: true,
      },
      {
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/jhuvanie',
        isPlaceholder: true,
      },
      {
        label: 'Resume PDF',
        href: '#contact',
        isPlaceholder: true,
      },
    ],
  },

  projects: [
    {
      id: 'rivalry',
      title: 'Rivalry',
      tagline: 'Responsive tournament management platform for campus & community orgs',
      summary:
        'End-to-end tournament operations platform supporting campus/school and barangay/community events with shared React + TypeScript modules, 9 competition formats, live capacity/time-budget readouts, and an interactive MLBB bracket & fixture explorer.',
      category: 'Web Apps',
      tier: 'flagship',
      year: '2026',
      role: 'Creator & Frontend Architect',
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Local Storage'],
      highlights: [
        'Supports 9 competition formats with live team capacity and schedule time-budget readouts.',
        'Ships an interactive sample MLBB bracket & fixture viewer alongside organizer/admin workspaces.',
        'Persists tournament state locally with versioned browser storage migrations for safe offline operation.',
      ],
      architectureNote:
        'Shared typed domain modules separate format rules, bracket seeding math, and versioned local persistence from presentation components so public and organizer views stay in sync.',
      isPlaceholder: false,
    },
    {
      id: 'terrain-lab',
      title: 'Terrain Lab',
      tagline: 'Browser-based procedural 3D terrain & height-expression workspace',
      summary:
        'Interactive 3D terrain laboratory built with React, TypeScript, Three.js, and Simplex Noise. Write custom mathematical height expressions, define reusable named functions with live parameters, inspect elevation/slope/mesh topology, and export/import JSON presets.',
      category: '3D & Graphics',
      tier: 'featured',
      year: '2026',
      role: 'Solo Developer',
      stack: ['React', 'TypeScript', 'Three.js', 'Simplex Noise', 'Vite'],
      highlights: [
        'Evaluates custom mathematical height expressions with reusable named functions and live parameter sliders.',
        'Provides smooth orbit/pan/zoom inspection across elevation shading, slope analysis, and wireframe mesh topology.',
        'Includes resilient error rollback on invalid formulas plus portable JSON workspace export and import.',
      ],
      architectureNote:
        'Separates expression parsing and parameter state from the Three.js geometry buffer pipeline, rolling back to the last valid heightfield whenever an edit fails validation.',
      isPlaceholder: false,
    },
    {
      id: 'sk-tourna',
      title: 'SK Tourna',
      tagline: 'Public community tournament portal for SK Barangay Manga, Matanao',
      summary:
        'Mobile-first community tournament portal prototype built for Sangguniang Kabataan, Barangay Manga, Matanao. Delivers fast public access to teams, player rosters, match schedules, and local tournament news.',
      category: 'Web Apps',
      tier: 'standard',
      year: '2026',
      role: 'Frontend Developer',
      stack: ['React', 'Vite', 'Node Test', 'Playwright'],
      highlights: [
        'Designed mobile-first for barangay spectators checking teams, rosters, schedules, and announcements on phones.',
        'Structured clear public views tailored to Sangguniang Kabataan Barangay Manga, Matanao event workflows.',
        'Backed by automated Node and Playwright test coverage to verify core navigation and schedule rendering.',
      ],
      architectureNote:
        'Lightweight static React + Vite bundle paired with dual-layer Node unit and Playwright browser checks to keep regressions out of public schedule pages.',
      isPlaceholder: false,
    },
    {
      id: 'perf-diagnostics-monitor',
      title: 'Performance Diagnostics Monitor',
      tagline: 'Read-only Windows hardware diagnostics & HWiNFO OSD/FPS overlay',
      summary:
        'Focused Windows utility combining read-only hardware diagnostics, an HWiNFO shared-memory OSD/FPS overlay, lightweight --tray background mode, and manual power-preference controls verified on ASUS hardware.',
      category: 'Systems',
      tier: 'featured',
      year: '2026',
      role: 'Systems Developer',
      stack: ['Windows', 'HWiNFO Shared Memory', 'OSD / FPS Overlay', 'System Tray'],
      highlights: [
        'Reads live hardware telemetry safely from HWiNFO shared memory without invasive kernel drivers.',
        'Supports low-overhead --tray mode alongside a clean on-screen FPS and sensor overlay.',
        'Verified on ASUS hardware while strictly preserving native vendor cooling curves and Fn+F controls.',
      ],
      architectureNote:
        'Enforces a read-only telemetry boundary over HWiNFO shared memory and isolates manual power-preference switching so OEM fan tables and Fn+F hotkeys remain untouched.',
      isPlaceholder: false,
    },
    {
      id: 'draft-capstone',
      title: 'Academic Capstone Project',
      tagline: 'Editable template slot — replace with your UM Digos capstone build',
      summary:
        'Reserved slot for your upcoming University of Mindanao Digos City capstone project. Document the problem statement, architecture decisions, and measurable outcomes directly in src/data/portfolio.ts.',
      category: 'Drafts',
      tier: 'placeholder',
      year: '2026',
      role: 'Lead Developer (Draft)',
      stack: ['TypeScript', 'React', 'API / DB'],
      highlights: [
        'Replace with primary user problem solved and target campus or community audience.',
        'Add concrete technical metric (latency, reliability, test coverage, or active users).',
        'Link live deployment or GitHub repository once ready and flip isPlaceholder to false.',
      ],
      architectureNote:
        'Placeholder slot: add a 1–2 sentence summary of your core system design decision before switching this entry out of Drafts.',
      isPlaceholder: true,
      placeholderHint: 'Edit in src/data/portfolio.ts → id: "draft-capstone"',
    },
    {
      id: 'draft-next-build',
      title: 'Next Full-Stack / Mobile Build',
      tagline: 'Editable template slot — reserve for your next shipped release',
      summary:
        'Ready-to-fill project entry for a full-stack web service or mobile application. Toggle Preview Mode in the top bar anytime to hide both draft cards cleanly.',
      category: 'Drafts',
      tier: 'placeholder',
      year: '2026',
      role: 'Full-Stack Developer (Draft)',
      stack: ['TypeScript', 'Node.js', 'SQL / Mobile'],
      highlights: [
        'Describe the workflow or real-world friction this project eliminates.',
        'Highlight authentication, persistence, or offline-first engineering details.',
        'Update category, tier, and links in src/data/portfolio.ts when shipped.',
      ],
      architectureNote:
        'Placeholder slot: summarize data modeling, API boundaries, or performance trade-offs once built.',
      isPlaceholder: true,
      placeholderHint: 'Edit in src/data/portfolio.ts → id: "draft-next-build"',
    },
  ],

  skills: [
    {
      category: 'Frontend & UI',
      summary: 'Typed component architecture, accessible interaction design, and responsive systems.',
      items: [
        { name: 'TypeScript', level: 'Primary' },
        { name: 'React', level: 'Primary' },
        { name: 'Tailwind CSS', level: 'Primary' },
        { name: 'Framer Motion', level: 'Production' },
        { name: 'HTML5 / Semantic ARIA', level: 'Primary' },
        { name: 'Vite', level: 'Primary' },
      ],
    },
    {
      category: '3D & Graphics',
      summary: 'Procedural geometry, real-time mesh inspection, and interactive math tooling.',
      items: [
        { name: 'Three.js', level: 'Production' },
        { name: 'Simplex Noise', level: 'Production' },
        { name: 'Procedural Heightfields', level: 'Production' },
        { name: 'WebGL / Shaders', level: 'Exploring' },
      ],
    },
    {
      category: 'Systems & Tooling',
      summary: 'Desktop telemetry, read-only diagnostics, and hardware-safe Windows utilities.',
      items: [
        { name: 'Windows Diagnostics', level: 'Production' },
        { name: 'HWiNFO Shared Memory', level: 'Production' },
        { name: 'OSD / System Tray Tools', level: 'Production' },
        { name: 'Node.js CLI & Scripts', level: 'Primary' },
      ],
    },
    {
      category: 'Workflow',
      summary: 'Automated verification, clean version control, and disciplined iteration.',
      items: [
        { name: 'Git & Branch Hygiene', level: 'Primary' },
        { name: 'Playwright E2E', level: 'Production' },
        { name: 'Node Test Runner', level: 'Production' },
        { name: 'Responsive QA', level: 'Primary' },
      ],
    },
  ],

  about: {
    paragraphs: [
      'I am Jhuvanie, a student developer at the University of Mindanao Digos City. I enjoy building software that feels crisp, fast, and genuinely useful—whether that is a tournament bracket platform for local organizers, a math-driven 3D terrain lab in the browser, or a hardware-safe Windows overlay.',
      'My approach favors clear data structures, strict TypeScript boundaries, and interfaces that respect keyboard users and mobile screens equally. I care about shipping practical tools that hold up in real campus and barangay environments.',
    ],
    // EDIT: Replace with your exact degree program, year level, or notable coursework
    courseworkNote:
      'Add your exact degree track, year standing, or key UM Digos coursework in src/data/portfolio.ts.',
    courseworkIsPlaceholder: true,
    timeline: [
      {
        period: 'Present',
        title: 'Student Developer — Computing & Software Engineering',
        org: 'University of Mindanao Digos City',
        detail:
          'Building web applications, interactive 3D tools, and systems utilities while sharpening frontend architecture and automated testing practices.',
      },
      {
        period: '2026',
        title: 'Community Tournament Software Builds',
        org: 'Rivalry & SK Barangay Manga, Matanao',
        detail:
          'Engineered modular tournament management workflows, mobile-first public team/schedule views, and automated Node + Playwright test coverage.',
      },
      {
        period: '2026',
        title: '3D Graphics & Windows Telemetry Projects',
        org: 'Terrain Lab & Performance Diagnostics Monitor',
        detail:
          'Built a Three.js procedural terrain evaluator with error rollback and a read-only HWiNFO shared-memory OSD/tray utility verified on ASUS hardware.',
      },
      {
        period: 'Next',
        title: 'Internship / Capstone Milestone Slot',
        org: 'Editable Timeline Entry',
        detail:
          'Update this entry in src/data/portfolio.ts with your upcoming internship, hackathon award, or UM Digos capstone defense.',
        isPlaceholder: true,
      },
    ],
  },
};
