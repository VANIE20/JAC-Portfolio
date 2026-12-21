/**
 * ============================================================================
 * JHUVANIE PORTFOLIO v3 — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to update your profile, portrait URL, links, availability,
 * tech stack, experience, achievements, certifications, contributions,
 * and projects.
 *
 * Tips for future updates:
 * 1. Add your portrait path (e.g. '/avatar.jpg' in public/) to `profile.avatarUrl`.
 * 2. Replace placeholder email/social URLs and set `isPlaceholder: false`.
 * 3. Replace dummy entries in `experience`, `achievements`, `certifications`,
 *    and `contributions` as you publish real records and flip `isPlaceholder: false`.
 * 4. Toggle "Preview" in the header to verify how recruiters see the site
 *    with all editable placeholder hints & draft slots hidden.
 * ============================================================================
 */

export type ImportanceTier =
  | 'flagship'
  | 'live'
  | 'featured'
  | 'placeholder'
  | 'standard';

export type ProjectCategory = 'Web Apps' | 'Systems' | 'Drafts';

export type ProjectGroup = 'deployed' | 'personal-school';

export type ProjectFilter = 'All' | ProjectCategory;

export type TechCategory =
  | 'Frontend'
  | 'Backend'
  | 'Mobile'
  | 'Database'
  | 'Tools';

export type TechFilter = 'All' | TechCategory;

export type TechIconKey =
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'tailwind'
  | 'vite'
  | 'html5'
  | 'css3'
  | 'bootstrap'
  | 'nodejs'
  | 'express'
  | 'php'
  | 'laravel'
  | 'python'
  | 'react-native'
  | 'flutter'
  | 'dart'
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'prisma'
  | 'supabase'
  | 'cloudflare'
  | 'firebase'
  | 'mariadb'
  | 'xampp'
  | 'git'
  | 'github'
  | 'docker'
  | 'vscode'
  | 'figma'
  | 'postman'
  | 'playwright'
  | 'orca'
  | 'gemini'
  | 'codex'
  | 'claude'
  | 'copilot';

export interface TechStackItem {
  id: TechIconKey;
  name: string;
  category: TechCategory;
  primary?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  badge?: string;
  bullets: string[];
  logoUrl?: string;
  gallery?: AchievementPhoto[];
  isPlaceholder: boolean;
}

export interface AchievementPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  date?: string;
  venue?: string;
  badge?: string;
  detail: string;
  awards?: string[];
  bullets?: string[];
  imageUrl?: string;
  imagePosition?: 'top' | 'center';
  gallery?: AchievementPhoto[];
  team?: string[];
  coach?: string;
  isPlaceholder: boolean;
}

export interface CertificationPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  category?: string;
  summary: string;
  skills: TechIconKey[];
  topics?: string[];
  badgeImage?: string;
  certificateImage?: string;
  referencePhotos?: CertificationPhoto[];
  verifyUrl?: string;
  isPlaceholder: boolean;
}

export interface ContributionItem {
  id: string;
  title: string;
  target: string;
  category: 'Frontend' | 'Tooling' | 'Docs' | 'Community';
  year: string;
  venue?: string;
  summary: string;
  bullets?: string[];
  logoUrl?: string;
  gallery?: AchievementPhoto[];
  href?: string;
  isPlaceholder: boolean;
}

export interface ProjectTeamMember {
  name: string;
  role: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  group: ProjectGroup;
  category: ProjectCategory;
  tier: ImportanceTier;
  year: string;
  role: string;
  deployedAt?: string;
  team?: ProjectTeamMember[];
  stack: string[];
  highlights: string[];
  architectureNote: string;
  coverImage?: string;
  coverFit?: 'cover' | 'contain';
  coverBg?: string;
  logoUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder?: boolean;
  placeholderHint?: string;
}

export type SocialChannelId =
  | 'github'
  | 'gmail'
  | 'facebook'
  | 'instagram'
  | 'telegram'
  | 'linkedin'
  | 'email'
  | 'resume';

export interface SocialLinkItem {
  id: SocialChannelId;
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export type ContactTopic =
  | 'Internship'
  | 'Project Collab'
  | 'Freelance'
  | 'General Inquiry';

export interface PortfolioData {
  profile: {
    name: string;
    fullName: string;
    handle: string;
    birthdate: {
      year: number;
      month: number;
      day: number;
      label: string;
    };
    age: string;
    ageIsPlaceholder?: boolean;
    country: string;
    city: string;
    yearLevel: string;
    phone: string;
    phoneHref: string;
    roleTag: string;
    heroEyebrow: string;
    heroLine1: string;
    heroLine2: string;
    headline: string;
    subheadline: string;
    institution: string;
    shortInstitution: string;
    location: string;
    timezone: string;
    avatarUrl?: string;
    avatarAlt: string;
    availability: {
      active: boolean;
      label: string;
    };
    email: string;
    emailIsPlaceholder: boolean;
    factStrip: Array<{ label: string; value: string }>;
    socials: SocialLinkItem[];
  };
  about: {
    paragraphs: string[];
    focusPillars: string[];
    courseworkNote: string;
    courseworkIsPlaceholder: boolean;
  };
  techStack: TechStackItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  contributions: ContributionItem[];
  projects: ProjectItem[];
  contactTopics: readonly ContactTopic[];
}

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contributions', label: 'Contributions' },
  { id: 'projects', label: 'Projects' },
  { id: 'contacts', label: 'Contacts' },
] as const;

export const PROJECT_CATEGORIES: readonly ProjectFilter[] = [
  'All',
  'Web Apps',
  'Systems',
  'Drafts',
] as const;

export const TECH_CATEGORIES: readonly TechFilter[] = [
  'All',
  'Frontend',
  'Backend',
  'Mobile',
  'Database',
  'Tools',
] as const;

export function computeAge(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  referenceDate: Date = new Date(),
): number {
  let age = referenceDate.getFullYear() - birthYear;
  const monthDiff = referenceDate.getMonth() + 1 - birthMonth;
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && referenceDate.getDate() < birthDay)
  ) {
    age -= 1;
  }
  return age;
}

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

export function filterTechStack(
  items: readonly TechStackItem[],
  category: TechFilter,
): TechStackItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

/**
 * Maps free-form project stack labels to a matching inline SVG TechIconKey when available.
 */
export function resolveTechIconKey(label: string): TechIconKey | null {
  const normalized = label.trim().toLowerCase();
  const map: Record<string, TechIconKey> = {
    react: 'react',
    typescript: 'typescript',
    'next.js': 'nextjs',
    nextjs: 'nextjs',
    'tailwind css': 'tailwind',
    tailwind: 'tailwind',
    vite: 'vite',
    html5: 'html5',
    css3: 'css3',
    bootstrap: 'bootstrap',
    'node.js': 'nodejs',
    'node test': 'nodejs',
    express: 'express',
    php: 'php',
    laravel: 'laravel',
    python: 'python',
    'react native': 'react-native',
    flutter: 'flutter',
    dart: 'dart',
    postgresql: 'postgresql',
    mysql: 'mysql',
    mongodb: 'mongodb',
    prisma: 'prisma',
    supabase: 'supabase',
    cloudflare: 'cloudflare',
    'cloudflare d1': 'cloudflare',
    firebase: 'firebase',
    mariadb: 'mariadb',
    xampp: 'xampp',
    git: 'git',
    github: 'github',
    docker: 'docker',
    'vs code': 'vscode',
    figma: 'figma',
    postman: 'postman',
    playwright: 'playwright',
    orca: 'orca',
    gemini: 'gemini',
    codex: 'codex',
    chatgpt: 'codex',
    'chatgpt / codex': 'codex',
    claude: 'claude',
    copilot: 'copilot',
    'github copilot': 'copilot',
  };
  return map[normalized] ?? null;
}

export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Jhuvanie',
    fullName: 'Jhuvanie A. Cagampang',
    handle: '@VANIE20',
    birthdate: {
      year: 2003,
      month: 11,
      day: 20,
      label: 'November 20, 2003',
    },
    age: `${computeAge(2003, 11, 20)} yrs old`,
    ageIsPlaceholder: false,
    country: 'Philippines',
    city: 'Matanao, Davao del Sur',
    yearLevel: '3rd Year College · UMDC',
    phone: '0965 529 7933',
    phoneHref: 'tel:+639655297933',
    roleTag: 'Full-Stack',
    heroEyebrow: "HI, I'M JHUVANIE",
    heroLine1: "I'M A FULL STACK",
    heroLine2: 'DEVELOPER',
    headline: 'Jhuvanie — Full-stack web apps & practical systems software.',
    subheadline:
      '3rd Year College student developer at University of Mindanao Digos College building fast full-stack web apps, clean React interfaces, and practical systems software.',
    institution: 'University of Mindanao Digos City',
    shortInstitution: 'UMDC · 3rd Year College',
    location: 'Matanao, Davao del Sur',
    timezone: 'Asia/Manila',
    // EDIT: Replace public/jhuvanie-portrait.png anytime to update your Hero studio portrait.
    avatarUrl: '/jhuvanie-portrait.png',
    avatarAlt: 'Studio portrait of Jhuvanie A. Cagampang',
    availability: {
      active: false,
      label: 'Open to internships & project collabs',
    },
    email: 'cagampangjhuvanie@gmail.com',
    emailIsPlaceholder: false,
    factStrip: [
      { label: 'Education', value: '3rd Year · UMDC' },
      { label: 'Focus', value: 'Full-Stack & React' },
      { label: 'Location', value: 'Matanao, Davao del Sur' },
    ],
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@VANIE20',
        href: 'https://github.com/VANIE20',
        isPlaceholder: false,
      },
      {
        id: 'gmail',
        label: 'Gmail',
        handle: 'cagampangjhuvanie@gmail.com',
        href: 'mailto:cagampangjhuvanie@gmail.com',
        isPlaceholder: false,
      },
      {
        id: 'facebook',
        label: 'Facebook',
        handle: 'Jhuvanie.4U',
        href: 'https://www.facebook.com/Jhuvanie.4U',
        isPlaceholder: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@jhuvanie20',
        href: 'https://www.instagram.com/jhuvanie20/',
        isPlaceholder: false,
      },
      {
        id: 'telegram',
        label: 'Telegram',
        handle: '@Vhanie20',
        href: 'https://t.me/Vhanie20',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'jhuvanie-cagampang',
        href: 'https://www.linkedin.com/in/jhuvanie-cagampang-22171140a/',
        isPlaceholder: false,
      },
    ],
  },

  about: {
    paragraphs: [
      'I am Jhuvanie A. Cagampang, a 3rd Year College student developer at University of Mindanao Digos College (UMDC) from Matanao, Davao del Sur. I enjoy building software that feels crisp, fast, and genuinely useful—whether that is a live gym management system, a tournament bracket platform for local organizers, or a hardware-safe Windows utility.',
      'My approach favors clear data structures, strict TypeScript boundaries, and interfaces that respect keyboard users and mobile screens equally. I care about shipping practical tools that hold up in real campus and community environments.',
    ],
    focusPillars: ['Full-Stack Web', 'React & TypeScript', 'Windows Systems'],
    courseworkNote:
      '3rd Year College Student — University of Mindanao Digos College (UMDC), focused on full-stack web engineering, database systems, and computer systems servicing.',
    courseworkIsPlaceholder: false,
  },

  techStack: [
    // Frontend (8) — React strictly first with primary flag
    { id: 'react', name: 'React', category: 'Frontend', primary: true },
    { id: 'typescript', name: 'TypeScript', category: 'Frontend' },
    { id: 'nextjs', name: 'Next.js', category: 'Frontend' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend' },
    { id: 'vite', name: 'Vite', category: 'Frontend' },
    { id: 'html5', name: 'HTML5', category: 'Frontend' },
    { id: 'css3', name: 'CSS3', category: 'Frontend' },
    { id: 'bootstrap', name: 'Bootstrap', category: 'Frontend' },

    // Backend (5)
    { id: 'nodejs', name: 'Node.js', category: 'Backend' },
    { id: 'express', name: 'Express', category: 'Backend' },
    { id: 'php', name: 'PHP', category: 'Backend' },
    { id: 'laravel', name: 'Laravel', category: 'Backend' },
    { id: 'python', name: 'Python', category: 'Backend' },

    // Mobile (3)
    { id: 'react-native', name: 'React Native', category: 'Mobile' },
    { id: 'flutter', name: 'Flutter', category: 'Mobile' },
    { id: 'dart', name: 'Dart', category: 'Mobile' },

    // Database & Cloud Storage (9)
    { id: 'postgresql', name: 'PostgreSQL', category: 'Database' },
    { id: 'mysql', name: 'MySQL', category: 'Database' },
    { id: 'mongodb', name: 'MongoDB', category: 'Database' },
    { id: 'prisma', name: 'Prisma', category: 'Database' },
    { id: 'supabase', name: 'Supabase', category: 'Database' },
    { id: 'cloudflare', name: 'Cloudflare', category: 'Database' },
    { id: 'firebase', name: 'Firebase', category: 'Database' },
    { id: 'mariadb', name: 'MariaDB', category: 'Database' },
    { id: 'xampp', name: 'XAMPP', category: 'Database' },

    // Tools & AI Workflow (10)
    { id: 'git', name: 'Git', category: 'Tools' },
    { id: 'github', name: 'GitHub', category: 'Tools' },
    { id: 'docker', name: 'Docker', category: 'Tools' },
    { id: 'vscode', name: 'VS Code', category: 'Tools' },
    { id: 'figma', name: 'Figma', category: 'Tools' },
    { id: 'orca', name: 'Orca', category: 'Tools' },
    { id: 'gemini', name: 'Gemini', category: 'Tools' },
    { id: 'codex', name: 'ChatGPT / Codex', category: 'Tools' },
    { id: 'claude', name: 'Claude', category: 'Tools' },
    { id: 'copilot', name: 'GitHub Copilot', category: 'Tools' },
  ],

  experience: [
    {
      id: 'exp-dasureco-ojt',
      role: 'ICT Support Intern — Work Immersion (OJT)',
      organization:
        'DASURECO · Davao del Sur Electric Cooperative, Inc. (ICT Section)',
      // EDIT: Add your exact immersion dates (e.g. 'Mar – Apr 2024') whenever ready.
      period: 'Work Immersion · OJT',
      location: 'Digos City, Davao del Sur',
      badge: 'Best in Immersion · ICT/CSS',
      bullets: [
        'Diagnosed and serviced office desktop workstations inside the ICT Section, covering hardware disassembly, drive/motherboard checks, and BIOS boot troubleshooting.',
        'Configured enterprise networking hardware including Ubiquiti UniFi wireless access points, PoE injectors, fiber media converters, and 24-port TP-Link Ethernet switches.',
        'Executed structured LAN cabling—overhead UTP cable routing, RJ45 crimping and continuity testing, and Dell desktop setup across cooperative offices.',
        'Awarded the DepEd Best in Immersion (ICT/CSS) medal for strong hands-on technical performance and reliability.',
      ],
      gallery: [
        {
          src: '/experience/dasureco-ojt/01-dasureco-lobby.jpg',
          alt: 'Work immersion team at the DASURECO main lobby in Digos City',
          caption: 'Work immersion team at DASURECO — Davao del Sur Electric Cooperative, Inc.',
        },
        {
          src: '/experience/dasureco-ojt/02-pc-diagnostics.jpg',
          alt: 'Troubleshooting an open desktop workstation and BIOS boot diagnostics',
          caption: 'Hands-on PC hardware disassembly and BIOS boot diagnostics',
        },
        {
          src: '/experience/dasureco-ojt/03-ict-section-switch.jpg',
          alt: 'Configuring Dell OptiPlex workstations and a 24-port TP-Link switch inside the DASURECO ICT Section',
          caption: 'ICT Section — Dell workstation deployment & 24-port TP-Link switch setup',
        },
        {
          src: '/experience/dasureco-ojt/04-overhead-cabling.jpg',
          alt: 'Routing overhead Ethernet cabling to a wall-mounted network switch and access point',
          caption: 'Overhead LAN cabling and wall-mounted network infrastructure setup',
        },
        {
          src: '/experience/dasureco-ojt/05-unifi-poe-bench.png',
          alt: 'Workbench setup with Ubiquiti UniFi access point, PoE injector, fiber media converter, crimper, and LAN tester',
          caption: 'Ubiquiti UniFi AP, PoE injector, fiber media converter & RJ45 crimping/testing bench',
        },
      ],
      isPlaceholder: false,
    },
    {
      id: 'exp-slot-intern',
      role: 'Software Engineering Intern (Editable Slot)',
      organization: 'Company or Engineering Team Name',
      period: '2026 — Upcoming',
      location: 'Digos City / Remote',
      bullets: [
        'Replace with your internship team scope, primary frontend or full-stack deliverables, and shipped impact.',
        'Include measurable outcomes such as response time, accessibility checks, or test coverage.',
      ],
      isPlaceholder: true,
    },
    {
      id: 'exp-slot-campus',
      role: 'Student Developer / Organization Builder (Editable Slot)',
      organization: 'UM Digos Student Computing Org',
      period: '2025 — Present',
      location: 'University of Mindanao Digos City',
      bullets: [
        'Document campus events, developer workshops, or student software initiatives you helped organize.',
        'Highlight peer code reviews, UI architecture work, or community collaboration.',
      ],
      isPlaceholder: true,
    },
  ],

  achievements: [
    {
      id: 'ach-it-olympiad-2026',
      title: 'Champion — Game Pitching Competition',
      issuer: 'IT Olympiad 2026 · PSITE Region XI',
      year: '2026',
      date: 'October 16, 2026',
      venue: 'Ateneo de Davao University',
      badge: 'Champion · 1st Place',
      imageUrl: '/achievements/it-olympiad-2026/01-champion-banner.jpg',
      gallery: [
        {
          src: '/achievements/it-olympiad-2026/01-champion-banner.jpg',
          alt: 'UM Digos College team holding IT Olympiad 2026 Game Pitching Champion certificates and medals',
          caption: 'Official Champion recognition — Game Pitching, IT Olympiad 2026',
        },
        {
          src: '/achievements/it-olympiad-2026/02-team-medals.jpg',
          alt: 'Jhuvanie Cagampang, Andrei Rafael Cataluña, and Jireh Bernales celebrating with Champion medals and certificates',
          caption: 'Celebrating with teammates Andrei Rafael Cataluña & Jireh Bernales',
        },
        {
          src: '/achievements/it-olympiad-2026/03-prep-session.jpg',
          alt: 'Team preparing the game pitching deck and demo on laptops before presenting',
          caption: 'Final pitch deck & demo prep before presenting',
        },
        {
          src: '/achievements/it-olympiad-2026/04-addu-venue.jpg',
          alt: 'Ateneo de Davao University campus facade hosting IT Olympiad 2026',
          caption: 'Venue — Ateneo de Davao University (October 16, 2026)',
        },
        {
          src: '/achievements/it-olympiad-2026/05-competition-tag.jpg',
          alt: 'Game App Pitching Competition event tag held before entering the competition hall',
          caption: 'Game App Pitching Competition entry pass',
        },
      ],
      team: ['Jhuvanie Cagampang', 'Andrei Rafael Cataluña', 'Jireh Bernales'],
      coach: 'John Raven Manulat',
      detail:
        'Proud to share that our team was named Champion in the Game Pitching Competition at the IT Olympiad 2026, held on October 16, 2026, at Ateneo de Davao University. Grateful to my teammates, Andrei Rafael Cataluña and Jireh Bernales, our coach, John Raven Manulat, and UM Digos College for the opportunity and support. This achievement inspires us to continue learning, innovating, and growing as future IT professionals.',
      isPlaceholder: false,
    },
    {
      id: 'ach-best-in-immersion-ict-css',
      title: 'Best in Immersion (ICT / CSS) & With Honors',
      issuer: 'Kagawaran ng Edukasyon (DepEd) · Senior High School',
      year: 'SHS Honors',
      venue: 'DASURECO — ICT Section',
      badge: '2× DepEd Medals',
      imageUrl: '/achievements/best-in-immersion-ict-css.jpg',
      awards: ['Best in Immersion — ICT/CSS', 'With Honors'],
      gallery: [
        {
          src: '/achievements/best-in-immersion-ict-css.jpg',
          alt: 'Department of Education gold medal engraved Best in Immersion ICT/CSS',
          caption:
            'DepEd Medal — Best in Immersion (ICT / Computer Systems Servicing)',
        },
        {
          src: '/achievements/with-honors-medal.jpg',
          alt: 'Department of Education medal engraved With Honors',
          caption: 'DepEd Academic Distinction Medal — With Honors (Senior High School)',
        },
      ],
      detail:
        'Graduated Senior High School With Honors and earned the Department of Education (DepEd) Best in Immersion medal in ICT / Computer Systems Servicing (CSS) for strong hands-on technical performance during work immersion at the DASURECO ICT Section.',
      isPlaceholder: false,
    },
    {
      id: 'ach-computer-literacy-2024',
      title: '4× Best in Category — Computer Literacy Training',
      issuer: 'Course-Link IT Center (CITEC) × Cor Jesu College, Inc.',
      year: '2024',
      date: 'June 29, 2024',
      venue: 'Cor Jesu College Gymnasium, Digos City',
      badge: '4× Best in Category',
      imageUrl: '/achievements/computer-literacy-2024/01-recognition-day.jpg',
      imagePosition: 'top',
      awards: [
        'Best in Web Design',
        'Best in Photoshop',
        'Best in Computer Aided-Design',
        'Best in Keyboarding',
      ],
      gallery: [
        {
          src: '/achievements/computer-literacy-2024/01-recognition-day.jpg',
          alt: 'Jhuvanie Cagampang holding Certificates of Completion and Recognition at the 18th Computer Literacy Training Recognition Day',
          caption:
            '18th Computer Literacy Training Recognition Day — June 29, 2024 at Cor Jesu College Gymnasium',
        },
        {
          src: '/achievements/computer-literacy-2024/02-best-in-web-design.jpg',
          alt: 'Certificate of Recognition for Best in Web Design awarded to Jhuvanie A. Cagampang on June 29, 2024',
          caption: 'Certificate of Recognition — Best in Web Design',
        },
        {
          src: '/achievements/computer-literacy-2024/03-best-in-photoshop.jpg',
          alt: 'Certificate of Recognition for Best in Photoshop awarded to Jhuvanie A. Cagampang on June 29, 2024',
          caption: 'Certificate of Recognition — Best in Photoshop',
        },
        {
          src: '/achievements/computer-literacy-2024/04-best-in-cad.jpg',
          alt: 'Certificate of Recognition for Best in Computer Aided-Design awarded to Jhuvanie A. Cagampang on June 29, 2024',
          caption: 'Certificate of Recognition — Best in Computer Aided-Design (CAD)',
        },
        {
          src: '/achievements/computer-literacy-2024/05-best-in-keyboarding.jpg',
          alt: 'Certificate of Recognition for Best in Keyboarding awarded to Jhuvanie A. Cagampang on June 29, 2024',
          caption: 'Certificate of Recognition — Best in Keyboarding',
        },
      ],
      detail:
        'Earned four individual Certificates of Recognition—Best in Web Design, Best in Photoshop, Best in Computer Aided-Design, and Best in Keyboarding—at the 18th Computer Literacy Training Recognition Day organized by Course-Link Information Technology Center (CITEC) in partnership with Cor Jesu College, Inc.',
      isPlaceholder: false,
    },
  ],

  certifications: [
    {
      id: 'cert-ched-ai-literacy-2026',
      title: 'Introduction to AI Literacy and Responsible Use',
      issuer: 'CHED ACHIEVE · Mapúa University × Arizona State University',
      date: 'September 14, 2026',
      credentialId: '730NVAZK0NGGL',
      category: 'Micro-Credential',
      certificateImage: '/certifications/ched-achieve-ai-literacy-2026.jpg',
      summary:
        'Completed the CHED ACHIEVE micro-credentials course offered by Mapúa University in collaboration with Arizona State University, covering foundational AI literacy, critical evaluation of generative AI outputs, and ethical, responsible use of AI in academic and engineering workflows.',
      skills: [],
      topics: [
        'AI Literacy',
        'Responsible AI',
        'Generative AI',
        'Ethical AI Use',
      ],
      isPlaceholder: false,
    },
    {
      id: 'cert-tesda-css-ncii',
      title: 'National Certificate II — Computer Systems Servicing',
      issuer: 'TESDA · Technical Education and Skills Development Authority',
      // EDIT: Replace with your exact NC II issue date, certificate number, and optional scanned certificate image in public/certifications/.
      date: 'TESDA Certified',
      credentialId: 'NC II · CSS',
      category: 'National Certificate',
      badgeImage: '/certifications/tesda-logo.svg',
      referencePhotos: [
        {
          src: '/certifications/tesda-css-assessment-lab.jpg',
          alt: 'TESDA Computer Systems Servicing NC II practical assessment lab with workstations, routers, switches, and network toolkits',
          caption:
            'CSS NC II practical assessment room — workstations, routers, switches, and networking toolkits',
        },
        {
          src: '/certifications/tesda-css-assessment-venue.jpg',
          alt: 'TESDA NC II assessment venue campus at night',
          caption: 'Assessment center campus during CSS NC II practical evaluation',
        },
      ],
      summary:
        'Awarded the TESDA National Certificate II (NC II) in Computer Systems Servicing (CSS), validating hands-on competency in assembling and configuring computer hardware, installing operating systems, setting up local area networks and servers, and diagnosing and maintaining computer systems.',
      skills: [],
      topics: [
        'PC Hardware',
        'OS Setup',
        'LAN & Servers',
        'Diagnostics',
      ],
      isPlaceholder: false,
    },
    {
      id: 'cert-slot-react',
      title: 'Frontend Engineering with React & TypeScript (Editable Slot)',
      issuer: 'Course Platform / Issuing Org',
      date: '2026',
      credentialId: 'CERT-DRAFT-001',
      summary:
        'Placeholder credential slot for a verified React, TypeScript, or modern frontend engineering certificate. Replace with your real completion date, issuer, and public verification URL.',
      skills: ['react', 'typescript', 'tailwind', 'vite'],
      isPlaceholder: true,
    },
    {
      id: 'cert-slot-fullstack',
      title: 'Full-Stack Web & API Architecture (Editable Slot)',
      issuer: 'Course Platform / Issuing Org',
      date: '2026',
      credentialId: 'CERT-DRAFT-002',
      summary:
        'Placeholder credential slot for backend APIs, relational databases, and authentication fundamentals. Update in src/data/portfolio.ts once issued.',
      skills: ['nodejs', 'express', 'postgresql', 'prisma'],
      isPlaceholder: true,
    },
  ],

  contributions: [
    {
      id: 'contrib-mutya-ng-matanao-2023',
      title: 'Mutya ng Matanao 2023 — Live Judging & Tabulation System',
      target: '66th Araw ng Matanao · Municipality of Matanao',
      category: 'Community',
      year: '2023',
      venue: 'Matanao Municipal Gymnasium, Davao del Sur',
      summary:
        "Programmed, configured, and deployed the custom pageant scoring and tabulation software across multiple judges' laptops for Mutya ng Matanao 2023 during the 66th Araw ng Matanao celebration, supporting real-time scoring live at the municipal gymnasium.",
      bullets: [
        "Programmed and loaded the custom Mutya ng Matanao 2023 splash screen and criteria scoring interface across the judges' laptops.",
        'Configured multi-laptop workstation sync and pre-event testing ahead of coronation night.',
        "Operated live event technical support across all judges' tables at Matanao Municipal Gymnasium during the 66th Araw ng Matanao.",
      ],
      gallery: [
        {
          src: '/contributions/mutya-ng-matanao-2023/01-tabulation-splash.jpg',
          alt: 'Three blue DepEd laptops running the custom 66th Araw ng Matanao — Mutya ng Matanao 2023 tabulation splash screen',
          caption:
            'Programming and testing the Mutya ng Matanao 2023 splash screen across judges’ laptops',
        },
        {
          src: '/contributions/mutya-ng-matanao-2023/02-scoring-workstations.jpg',
          alt: 'Row of five configured laptops displaying the Mutya ng Matanao 2023 scoring interface',
          caption:
            'Multi-laptop judging & scoring workstation setup prior to deployment',
        },
        {
          src: '/contributions/mutya-ng-matanao-2023/03-live-gymnasium-event.jpg',
          alt: 'Live coronation night at Matanao Municipal Gymnasium with judging laptops deployed across all judges tables',
          caption:
            'Live deployment across all judges’ tables at Matanao Municipal Gymnasium (66th Araw ng Matanao)',
        },
      ],
      isPlaceholder: false,
    },
    {
      id: 'contrib-slot-ui',
      title: 'Accessible React Component Fixes (Editable Slot)',
      target: 'open-source/ui-primitives',
      category: 'Frontend',
      year: '2026',
      summary:
        'Placeholder entry for pull requests improving keyboard focus management, ARIA roles, or responsive layout polish.',
      isPlaceholder: true,
    },
    {
      id: 'contrib-slot-tooling',
      title: 'Developer CLI & Starter Template Improvements (Editable Slot)',
      target: 'community/vite-ts-starter',
      category: 'Tooling',
      year: '2026',
      summary:
        'Placeholder entry for build tooling, TypeScript config refinements, or Playwright test helper contributions.',
      isPlaceholder: true,
    },
    {
      id: 'contrib-slot-docs',
      title: 'Technical Guides & Starter Docs (Editable Slot)',
      target: 'campus-dev/handbook',
      category: 'Docs',
      year: '2026',
      summary:
        'Placeholder entry for student setup guides, Git workflow notes, or API documentation clarifications.',
      isPlaceholder: true,
    },
  ],

  projects: [
    // Deployed Projects
    {
      id: 'sigla-gymko',
      title: 'SIGLA — Smart Integrated Gym and Linked Activity',
      tagline:
        'Production gym management & member activity platform deployed at MMA Fitness Gym',
      summary:
        'Full-stack gym operations platform deployed at MMA Fitness Gym, unifying member records, active memberships, payment tracking, and linked gym activity management into one responsive web system.',
      group: 'deployed',
      category: 'Web Apps',
      tier: 'live',
      year: '2026',
      role: 'Full-Stack Developer',
      deployedAt: 'MMA Fitness Gym',
      team: [
        {
          name: 'Jeesry Abdon',
          role: 'Project Lead & Full-Stack Developer',
        },
        {
          name: 'Jhuvanie Cagampang',
          role: 'Full-Stack Developer',
        },
        {
          name: 'Jireh Bernales',
          role: 'Quality Assurance',
        },
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Tailwind CSS'],
      highlights: [
        'Deployed live in production for day-to-day member and operations management at MMA Fitness Gym.',
        'Built end-to-end full-stack modules for member profiles, subscription tracking, payment logs, and linked gym activities.',
        'Delivered through a 3-person engineering and QA workflow verifying reliability prior to real gym rollout.',
      ],
      architectureNote:
        'Structured around modular full-stack endpoints and normalized relational records so front-desk staff can track memberships, renewals, and linked activity logs cleanly in live gym operations.',
      coverImage: '/SIGLA.png',
      coverFit: 'contain',
      coverBg: '#0a0709',
      isPlaceholder: false,
    },
    {
      id: 'draft-next-build',
      title: 'Next Deployed Production Release',
      tagline: 'Editable deployed slot — reserve for your next live client or org launch',
      summary:
        'Ready-to-fill slot inside Deployed Projects for your next live production web or mobile deployment. Toggle Preview Mode in the top bar anytime to hide draft cards cleanly.',
      group: 'deployed',
      category: 'Drafts',
      tier: 'placeholder',
      year: '2026',
      role: 'Full-Stack Developer (Draft)',
      stack: ['TypeScript', 'React', 'PostgreSQL'],
      highlights: [
        'Specify the client, organization, or live venue where the system is deployed.',
        'Highlight authentication, persistence, or operational metrics delivered in production.',
        'Update coverImage, liveUrl, and flip isPlaceholder to false once live.',
      ],
      architectureNote:
        'Placeholder slot: summarize production hosting, database design, or rollout reliability once deployed.',
      isPlaceholder: true,
      placeholderHint: 'Edit in src/data/portfolio.ts → id: "draft-next-build"',
    },

    // Personal & School Projects
    {
      id: 'rivalry',
      title: 'Rivalry',
      tagline:
        'Responsive tournament management platform for campus & community orgs',
      summary:
        'End-to-end tournament operations platform supporting campus/school and barangay/community events with shared React + TypeScript modules, 9 competition formats, live capacity/time-budget readouts, and an interactive MLBB bracket & fixture explorer.',
      group: 'personal-school',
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
      coverImage: '/Rivalry.jpg',
      isPlaceholder: false,
    },
    {
      id: 'perf-diagnostics-monitor',
      title: 'Performance Diagnostics Monitor',
      tagline:
        'Read-only Windows hardware diagnostics & HWiNFO OSD/FPS overlay',
      summary:
        'Focused Windows utility combining read-only hardware diagnostics, an HWiNFO shared-memory OSD/FPS overlay, lightweight --tray background mode, and manual power-preference controls verified on ASUS hardware.',
      group: 'personal-school',
      category: 'Systems',
      tier: 'featured',
      year: '2026',
      role: 'Systems Developer',
      stack: [
        'Windows',
        'HWiNFO Shared Memory',
        'OSD / FPS Overlay',
        'System Tray',
      ],
      highlights: [
        'Reads live hardware telemetry safely from HWiNFO shared memory without invasive kernel drivers.',
        'Supports low-overhead --tray mode alongside a clean on-screen FPS and sensor overlay.',
        'Verified on ASUS hardware while strictly preserving native vendor cooling curves and Fn+F controls.',
      ],
      architectureNote:
        'Enforces a read-only telemetry boundary over HWiNFO shared memory and isolates manual power-preference switching so OEM fan tables and Fn+F hotkeys remain untouched.',
      coverImage: '/PDM.jpg',
      isPlaceholder: false,
    },
    {
      id: 'sk-tourna',
      title: 'SK Tourna',
      tagline:
        'Public community tournament portal for SK Barangay Manga, Matanao',
      summary:
        'Mobile-first community tournament portal prototype built for Sangguniang Kabataan, Barangay Manga, Matanao. Delivers fast public access to teams, player rosters, match schedules, and local tournament news.',
      group: 'personal-school',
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
      coverImage: '/SK-Tourna.jpg',
      isPlaceholder: false,
    },
    {
      id: 'draft-capstone',
      title: 'Academic Capstone Project',
      tagline:
        'Editable template slot — replace with your UM Digos capstone build',
      summary:
        'Reserved slot for your upcoming University of Mindanao Digos City capstone project. Document the problem statement, architecture decisions, and measurable outcomes directly in src/data/portfolio.ts.',
      group: 'personal-school',
      category: 'Drafts',
      tier: 'placeholder',
      year: '2026',
      role: 'Lead Developer (Draft)',
      stack: ['TypeScript', 'React', 'PostgreSQL'],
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
  ],

  contactTopics: [
    'Internship',
    'Project Collab',
    'Freelance',
    'General Inquiry',
  ] as const,
};
