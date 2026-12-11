export type SkillCategory = 'all' | 'languages' | 'web' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  shortTag: string;
  role: string;
  detail: string;
  relatedProjects: string[];
  iconName:
    | 'terminal'
    | 'cpu'
    | 'coffee'
    | 'code'
    | 'palette'
    | 'fileCode'
    | 'boxes'
    | 'database'
    | 'gitCommit'
    | 'gitBranch';
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  highlights: string[];
  architectureNote: string;
  role: string;
  year: string;
}

export interface CertificationSlot {
  id: string;
  title: string;
  subtitle: string;
  slotPrompt: string;
  iconName: 'award' | 'code' | 'globe';
  issuerPlaceholder: string;
}

export const PORTFOLIO_ASSETS = {
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCHeo0rdc25jhfowG9x-pe4zfQ-RA2UUyPO4x3TO-2ajegUyhlT5ENKsnY9ZbBZs3naxklOesKp65pebZtQIW0vnu09g2GsriTYF0_01dfwOFWqHeaa8p8x8lYX_ioEuYzKr2JaW9RfbOMJoka3HxYRhIMP2iU4-I_-gSR02DhANSIAfLQJcP1Mzr8_HxdIxcWgZYYh4Q5OOS9xR1fDfbnI8IXlU_YdNJHrvMglhGkFdvnYUK_Pumg2YC6f',
  labSlotUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAt_5zw0pZpnxp9WvIiwKx6TgP08lAaefpY3lH-G1UQxK9TeZOHQHkyehO1NG_Ps-YaOADFU_JkEdwI8LZoKtEUXI34hU2HrXoLakC8cOhc8PPdIedvoTHjm9Cmn7b2wmFwHJWR67YWXxZsSOelCmrXo7rzH0LoD7SSWmQQbUSy8rK5EmWktMeu1gIMsMk5do0v0C9DXBt9_4E-x4TTsX9WYFyuJkp4kkw2m16IvAwtbWdLBiCabqzGkwE',
  examSystemUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCz34f0W2IQwFFD5NvPfdEYy6vw4IRMW_egjDkLF9wclLeYedIZTa1cMdmceLoKbuA0Eln6nIwk2G6vr7ugpmR5TR0iOJgdlT2itkBc2eJUl5T7ldKLMbf6Y--Utzllq_wXk7qR7m9cTxh0dFWBW4xTHrxD3ymrhyYkUaXDZCiJw_RDkaCw81oO2dEXE0JO9IlEBhmuxdAqKKHG9g9qUR5ixfoYoO9t6p3dG1j4s6zenlqzwvb7Hsd2EihCSur-',
};

export const CONTACT_INFO = {
  email: 'srishtinavin718@gmail.com',
  githubUrl: 'https://github.com/srishtin718',
  githubHandle: 'github.com/srishtin718',
  linkedinUrl: 'https://linkedin.com',
  location: 'Bengaluru, India',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    shortTag: 'AI & Core',
    role: 'AI & ML / Scripting',
    detail:
      'Primary language for machine learning workflows, data processing, and algorithmic problem solving.',
    relatedProjects: ['Online Examination System'],
    iconName: 'terminal',
  },
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    shortTag: 'Systems',
    role: 'Systems & Logic',
    detail:
      'Strong grasp of memory fundamentals, pointers, structured logic, and foundational data structures.',
    relatedProjects: ['Core CS Coursework'],
    iconName: 'cpu',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    shortTag: 'OOP',
    role: 'Object-Oriented Design',
    detail:
      'Object-oriented architecture, modular class design, and structured application development.',
    relatedProjects: ['Academic Software Modules'],
    iconName: 'coffee',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    shortTag: 'Structure',
    role: 'Semantic Markup',
    detail:
      'Accessible, semantic document structure engineered for clarity, SEO, and screen-reader precision.',
    relatedProjects: ['Online Examination System', 'LabSlot – Lab Availability Finder'],
    iconName: 'code',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    shortTag: 'Styling',
    role: 'Responsive Styling',
    detail:
      'Editorial layouts with CSS Grid, Flexbox, custom properties, and refined motion transitions.',
    relatedProjects: ['Online Examination System', 'LabSlot – Lab Availability Finder'],
    iconName: 'palette',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    shortTag: 'Frontend',
    role: 'Interactive Logic',
    detail:
      'Dynamic DOM interactions, asynchronous data handling, and client-side state management.',
    relatedProjects: ['LabSlot – Lab Availability Finder'],
    iconName: 'fileCode',
  },
  {
    id: 'react',
    name: 'React',
    category: 'web',
    shortTag: 'UI Library',
    role: 'Component Architecture',
    detail:
      'Building reusable UI components, interactive views, and responsive single-page applications.',
    relatedProjects: ['LabSlot – Lab Availability Finder'],
    iconName: 'boxes',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'tools',
    shortTag: 'Database',
    role: 'Relational Databases',
    detail:
      'Designing normalized schemas, writing analytical queries, and managing transactional integrity.',
    relatedProjects: ['LabSlot – Lab Availability Finder', 'Online Examination System'],
    iconName: 'database',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    shortTag: 'Versioning',
    role: 'Version Control',
    detail:
      'Clean commit history, feature branching workflows, and conflict-free collaborative development.',
    relatedProjects: ['LabSlot – Lab Availability Finder', 'Online Examination System'],
    iconName: 'gitCommit',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    shortTag: 'Platform',
    role: 'Code Collaboration',
    detail:
      'Repository management, pull request reviews, issue tracking, and open-source publishing.',
    relatedProjects: ['LabSlot – Lab Availability Finder', 'Online Examination System'],
    iconName: 'gitBranch',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'labslot',
    kicker: 'Campus Utility Platform',
    title: 'LabSlot – Lab Availability Finder',
    summary:
      'A real-time laboratory discovery and scheduling platform enabling students and faculty to check live lab occupancy, filter by workstation equipment, and reserve open slots without scheduling conflicts.',
    imageUrl: PORTFOLIO_ASSETS.labSlotUrl,
    imageAlt: 'LabSlot Lab Availability Finder interface preview',
    tags: ['React', 'JavaScript', 'SQL'],
    highlights: [
      'Live occupancy overview across campus computer & engineering labs',
      'Equipment and software-stack filtering for students and faculty',
      'Conflict-free time-slot reservation with SQL relational constraints',
    ],
    architectureNote:
      'Component-driven React interface paired with relational slot-locking tables to eliminate double bookings across concurrent campus sessions.',
    role: 'Full-Stack & UI Developer',
    year: '2025',
  },
  {
    id: 'exam-system',
    kicker: 'Assessment Architecture',
    title: 'Online Examination System',
    summary:
      'A structured digital assessment portal featuring timed test sessions, automated objective grading, question-bank management, and instant performance analytics for educators and learners.',
    imageUrl: PORTFOLIO_ASSETS.examSystemUrl,
    imageAlt: 'Online Examination System interface preview',
    tags: ['Python', 'HTML & CSS', 'SQL'],
    highlights: [
      'Timed exam sessions with deterministic submission & auto-save',
      'Automated objective grading pipeline with instant result summaries',
      'Normalized SQL question bank and role-separated student/faculty views',
    ],
    architectureNote:
      'Python-backed assessment logic integrated with clean HTML/CSS templates and SQL persistence for dependable exam execution and reporting.',
    role: 'Backend & Interface Architect',
    year: '2024',
  },
];

export const CERTIFICATION_SLOTS: CertificationSlot[] = [
  {
    id: 'cert-aiml',
    title: 'AI & Machine Learning Foundations',
    subtitle: 'Verified Specialization',
    slotPrompt: 'Place scanned AI & ML credential here',
    iconName: 'award',
    issuerPlaceholder: 'AI & ML Track',
  },
  {
    id: 'cert-python-sql',
    title: 'Python Programming & SQL',
    subtitle: 'Technical Certification',
    slotPrompt: 'Place Python & Data credential here',
    iconName: 'code',
    issuerPlaceholder: 'Data & Backend Track',
  },
  {
    id: 'cert-web-react',
    title: 'Modern Web & React Development',
    subtitle: 'Frontend Engineering',
    slotPrompt: 'Place Web & React credential here',
    iconName: 'globe',
    issuerPlaceholder: 'Frontend Track',
  },
];
