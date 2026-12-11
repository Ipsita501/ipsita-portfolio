/**
 * Central portfolio data — generated from Ipsita's resume (Ipsita_Kuanr_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Ipsita Priyadarshini Kuanr',
  displayName: 'Ipsita Kuanr',
  firstName: 'IPSITA',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KUANR ORIGINAL',
  role: 'Frontend Developer',
  tagline: ['Frontend Developer', 'React.js · Next.js · TypeScript'],
  intro:
    'Frontend Developer with 2 years of experience building enterprise web apps in React.js, Next.js and TypeScript — filterable data tables, workflow engines and role-based platforms for research, aerospace and compliance teams. Comfortable across the stack with Node.js, MongoDB, MySQL and REST APIs.',
  /** Short first-person line for the About section (kept different from the hero intro). */
  statement:
    'I turn complex business rules into interfaces that feel simple — fast data tables, multi-step workflows and role-based dashboards that teams rely on every day.',
  location: 'Bengaluru, Karnataka',
  email: 'ipsitakuanr@gmail.com',
  phone: '+91 7377083198',
  links: {
    linkedin: 'https://www.linkedin.com/in/ipsita-priyadarshini-2137992b1/',
    gitlab: 'https://gitlab.com/Ipsita5011',
  },
  resumePdf: '/assets/Ipsita_Kuanr_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Ipsita Priyadarshini Kuanr',
  },
  interests: [] as string[],
};

export const education = [
  {
    school: 'Centurion University of Technology & Management',
    place: 'India',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    period: '2021 – 2025',
    score: 'CGPA 9.0/10',
  },
];

export const experience = [
  {
    company: 'Skillablers',
    role: 'Frontend Developer',
    place: 'Bengaluru, Karnataka',
    period: 'June 2025 – Present',
    points: [
      'Build and maintain enterprise-grade web applications using React.js, Next.js, TypeScript, and Tailwind CSS.',
      'Develop advanced, filterable data tables and dynamic, role-based platforms spanning sponsor management, business operations, and compliance-tracking use cases.',
      'Collaborate with design and backend teams to translate complex business requirements into clean, maintainable, production-ready UI.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the resume gives no public repository link for this project. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'projectnet',
    title: 'PROJECTNET',
    year: '2025',
    genre: 'Enterprise • Data Tables • Next.js',
    logline: 'A sponsors, packages, business closures and projects management platform for Eurofins Advinus, featuring advanced, filterable data tables.',
    stack: ['Next.js', 'TypeScript'],
    build: [
      'Built a sponsors, packages, business closures, and projects management platform featuring advanced, filterable data tables.',
    ],
    features: ['Advanced, filterable data tables', 'Sponsor management', 'Package management', 'Business closure tracking', 'Project tracking'],
    metrics: [],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'tenants',
  },
  {
    id: 'histology',
    title: 'Histology',
    year: '2025',
    genre: 'Research • Workflow • Next.js',
    logline: "A tissue study tracking platform for Eurofins, supporting research teams' specimen workflows.",
    stack: ['Next.js', 'TypeScript'],
    build: ["Developed a tissue study tracking platform supporting research teams' specimen workflows."],
    features: ['Specimen workflow tracking', 'Research team collaboration tools', 'Tissue study records'],
    metrics: [],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'collins-aerospace',
    title: 'Collins Aerospace',
    year: '2025',
    genre: 'Aerospace • UI Engineering • React',
    logline: 'Pixel-perfect UI components built from Adobe XD designs for an aerospace enterprise platform.',
    stack: ['React.js', 'Next.js'],
    build: ['Implemented pixel-perfect UI components from Adobe XD designs for an aerospace enterprise platform.'],
    features: ['Pixel-perfect UI from Adobe XD designs', 'Aerospace enterprise platform components'],
    metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
  {
    id: 'ambedkar-museum',
    title: 'Dr. B. R. Ambedkar Museum',
    year: '2025',
    genre: 'CMS • Education • JavaScript',
    logline: 'CMS and Quiz Management modules for a museum management and visitor engagement platform.',
    stack: ['EJS', 'JavaScript'],
    build: ['Built CMS and Quiz Management modules for a museum management and visitor engagement platform.'],
    features: ['Content management system', 'Quiz management module', 'Visitor engagement'],
    metrics: [],
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
  },
  {
    id: 'gadag',
    title: 'GADAG',
    year: '2025',
    genre: 'Workflow • RBAC • Next.js',
    logline: 'A 7-stage workflow platform with PDF generation and role-based access control for client and company users.',
    stack: ['Next.js', 'React.js', 'Tailwind CSS', 'REST APIs'],
    build: ['Developed a 7-stage workflow platform with PDF generation and role-based access control (RBAC) for client and company users.'],
    features: ['7-stage workflow', 'PDF generation', 'Role-based access control (RBAC)', 'Client & company user roles'],
    metrics: [{ value: '7', label: 'workflow stages' }],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
  {
    id: 'sustent-qems',
    title: 'SUSTENT (QEMS) / QEMS+',
    year: '2025',
    genre: 'SaaS • Workflow Engine • Next.js',
    logline: 'A dynamic workflow engine on a shared codebase powering both the QEMS and QEMS+ products.',
    stack: ['Next.js', 'React.js', 'TypeScript'],
    build: ['Built a dynamic workflow engine on a shared codebase powering both the QEMS and QEMS+ products.'],
    features: ['Dynamic workflow engine', 'Shared codebase', 'Powers two products (QEMS & QEMS+)'],
    metrics: [{ value: '2', label: 'products on one codebase' }],
    palette: { from: '#031519', via: '#0a6670', to: '#040a0b', accent: '#38e1e8' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'sih-2024',
    title: 'Team Lead',
    org: 'Smart India Hackathon 2024',
    detail: 'Led a team building compliance, research, and project-management applications using React.js, Next.js, and TypeScript.',
    laurel: 'Team Lead',
  },
  {
    id: 'cgpa',
    title: 'CGPA 9.0/10',
    org: 'B.Tech, Computer Science & Engineering',
    detail: 'Centurion University of Technology & Management, 2021 – 2025.',
    laurel: 'Academic Excellence',
  },
  {
    id: 'six-platforms',
    title: '6 Production Platforms',
    org: 'Research • Aerospace • Enterprise Compliance',
    detail: 'Advanced data tables, dynamic workflow engines, role-based access control systems, and PDF generation features shipped for production platforms.',
    laurel: 'Project Portfolio',
  },
  {
    id: 'experience',
    title: '2 Years',
    org: 'Enterprise-Grade Web Applications',
    detail: 'Experience building production React.js, Next.js and TypeScript platforms, most recently as Frontend Developer at Skillablers.',
    laurel: 'Experience',
  },
  {
    id: 'trainings',
    title: '4 Certifications & Trainings',
    org: 'AWS • IBM • Infotach • IIT Madras Pravartak',
    detail: 'AWS Academy Cloud Foundations, IBM SkillBuild Web Development, a Full Stack internship at Infotach Solution, and MERN Stack & Blockchain at IIT Madras Pravartak.',
    laurel: 'Full-Stack Trained',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'AWS', name: 'AWS Academy Cloud Foundations' },
  { issuer: 'IBM', name: 'SkillBuild – Web Development Internship' },
  { issuer: 'Infotach Solution', name: 'Full Stack Development Internship' },
  { issuer: 'IIT Madras Pravartak', name: 'MERN Stack & Blockchain' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    subtitle: 'React.js and Next.js, in JavaScript and TypeScript',
    skills: [
      { name: 'JavaScript', mono: 'Js', note: 'ES6+' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
    ],
  },
  {
    id: 'styling',
    title: 'Styling & UI',
    subtitle: 'Design systems & responsive layout',
    skills: [
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Material UI', mono: 'Mu' },
      { name: 'Responsive Design', mono: 'Rd' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    subtitle: 'Working knowledge beyond the frontend',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Shipping & collaboration',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  JavaScript: ['Dr. B. R. Ambedkar Museum'],
  TypeScript: ['PROJECTNET', 'Histology', 'SUSTENT (QEMS) / QEMS+'],
  'React.js': ['Collins Aerospace', 'GADAG', 'SUSTENT (QEMS) / QEMS+'],
  'Next.js': ['PROJECTNET', 'Histology', 'Collins Aerospace', 'GADAG', 'SUSTENT (QEMS) / QEMS+'],
  'Tailwind CSS': ['GADAG'],
  'REST APIs': ['GADAG'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2025',
    synopsis: 'B.Tech in Computer Science & Engineering at Centurion University of Technology & Management.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Graduate',
        description: 'Bachelor of Technology, Computer Science & Engineering — CGPA 9.0/10.',
        tags: ['B.Tech', 'CSE', 'CGPA 9.0/10'],
        runtime: '2021 – 2025',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'The Hackathon',
    period: '2024',
    synopsis: 'Smart India Hackathon 2024 — leading a team at national level.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Team Lead',
        description: 'Led a team building compliance, research, and project-management applications using React.js, Next.js, and TypeScript.',
        tags: ['Smart India Hackathon', 'Team Lead', 'React.js'],
        runtime: '2024',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning the Stack',
    period: 'Training & Certifications',
    synopsis: 'Four certifications and internships across cloud, web and full-stack development.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Cloud Foundation',
        description: 'AWS Academy Cloud Foundations.',
        tags: ['AWS', 'Cloud'],
        runtime: 'Certification',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Web Dev Intern',
        description: 'IBM SkillBuild — Web Development Internship.',
        tags: ['IBM SkillBuild', 'Web Development'],
        runtime: 'Internship',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The Full-Stack Intern',
        description: 'Full Stack Development Internship — Infotach Solution.',
        tags: ['Full Stack', 'Infotach Solution'],
        runtime: 'Internship',
        palette: jade,
      },
      {
        code: 'S03 E04',
        title: 'The MERN Builder',
        description: 'MERN Stack & Blockchain — IIT Madras Pravartak.',
        tags: ['MERN Stack', 'Blockchain', 'IIT Madras Pravartak'],
        runtime: 'Training',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Now Streaming',
    period: 'June 2025 – Present',
    synopsis: 'Frontend Developer at Skillablers, Bengaluru — six production platforms shipped so far. The individual projects are in Originals below.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Data-Heavy Interfaces',
        description: 'Advanced, filterable data tables for sponsor management, business operations and compliance tracking.',
        tags: ['Next.js', 'TypeScript', 'Data Tables'],
        runtime: 'Skillablers',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Workflows & Access',
        description: 'A 7-stage workflow with PDF generation, a dynamic workflow engine shared by two products, and role-based access control.',
        tags: ['Workflow Engine', 'RBAC', 'PDF'],
        runtime: 'Skillablers',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'Design to Production',
        description: 'Working with design and backend teams to turn requirements and Adobe XD designs into clean, production-ready UI.',
        tags: ['React.js', 'Tailwind CSS', 'REST APIs'],
        runtime: 'Skillablers',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary stack', title: 'React.js & Next.js', detail: 'With TypeScript and Tailwind CSS', palette: crimson },
  { label: 'Current role', title: 'Skillablers', detail: 'Frontend Developer · since Jun 2025', palette: amber },
  { label: 'Biggest stage', title: 'Smart India Hackathon', detail: 'Team Lead • 2024', palette: ocean },
  { label: 'Academic high', title: 'CGPA 9.0/10', detail: 'B.Tech, Computer Science & Engineering', palette: jade },
  { label: 'Signature UI', title: 'Data Tables', detail: 'Advanced, filterable tables for enterprise data', palette: violet },
  { label: 'Signature logic', title: 'Workflow Engines', detail: '7-stage workflows · shared engine for two products', palette: crimson },
  { label: 'Security', title: 'Role-Based Access', detail: 'RBAC for client and company users', palette: ocean },
  { label: 'Domains', title: 'Three Domains', detail: 'Research · Aerospace · Compliance', palette: amber },
  { label: 'Cloud credential', title: 'AWS Academy', detail: 'Cloud Foundations', palette: jade },
  { label: 'Full-stack training', title: 'IIT Madras Pravartak', detail: 'MERN Stack & Blockchain', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Centurion University of Technology & Management', '2021 – 2025'],
    chips: ['CGPA 9.0/10'],
  },
  {
    kicker: 'Skills',
    title: 'React. Next. TypeScript.',
    lines: ['JavaScript (ES6+), TypeScript · React.js, Next.js, HTML5, CSS3', 'Tailwind CSS, Material UI · Node.js, MongoDB, MySQL, REST APIs'],
    chips: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
  },
  {
    kicker: 'Experience',
    title: 'The Developer Arc',
    lines: ['Frontend Developer · Skillablers · June 2025 – Present', 'Enterprise-grade platforms across sponsor management, business ops & compliance tracking'],
  },
  {
    kicker: 'Projects',
    title: 'Six Originals',
    lines: ['PROJECTNET & GADAG — data tables, 7-stage workflow, RBAC', 'Histology & Collins Aerospace — research workflows, aerospace UI', 'Ambedkar Museum & SUSTENT/QEMS+ — CMS and dynamic workflow engine'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['Team Lead — Smart India Hackathon 2024', 'CGPA 9.0/10 — B.Tech, CSE', '6 production platforms shipped'],
  },
  {
    kicker: 'Certified',
    title: '4 Certifications & Trainings',
    lines: ['AWS Academy · IBM SkillBuild', 'Infotach Solution · IIT Madras Pravartak'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Enterprise-grade web applications with React.js, Next.js & TypeScript'],
  },
];

export type ProfileId = 'ipsita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'ipsita',
    name: 'Ipsita',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitLab first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Who I am', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2025`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
