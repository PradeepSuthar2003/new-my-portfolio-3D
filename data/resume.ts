export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  project: string;
  stack: string[];
  highlights: string[];
  color: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  context: string;
  stack: string[];
  description: string;
  contributions: string[];
  color: string;
  accent: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  color: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  board: string;
  duration: string;
  level: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Continuous Learning' | 'Career Milestone';
}

export interface ResumeData {
  personal: {
    name: string;
    title: string;
    summary: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    yearsOfExperience: number;
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

export const resumeData: ResumeData = {
  personal: {
    name: 'Pradeep Suthar',
    title: 'Software Developer',
    summary:
      'Software Developer with 3 years of experience building scalable, responsive, and high-performance web applications. Proficient in JavaScript, TypeScript, React.js, Next.js with strong skills in frontend development, API integration, and state management using Redux and React Hook Form. Experienced in working with RESTful APIs, component-based architecture, and backend services using Node.js and Express.js. Adept at improving UI/UX, optimizing performance, and delivering production-ready solutions.',
    location: 'Ahmedabad, India',
    email: 'pradeepsuthar409@gmail.com',
    phone: '+91 8955994118',
    linkedin: 'https://www.linkedin.com/in/pradeepsuthar409',
    github: 'https://github.com/PradeepSuthar2003',
    yearsOfExperience: 3,
  },
  experience: [
    {
      id: 'exp-software-dev',
      role: 'Software Developer',
      company: 'Bankai Informatics',
      location: 'Ahmedabad, India',
      duration: 'April 2026 to Present',
      project: 'Centralized API Hub & Gateway',
      stack: ['Next.js', 'JavaScript'],
      highlights: [
        'Introduced an Organization module with role-based access control, allowing users to invite multiple members and assign custom roles at invite time. Enabled support teams to monitor API logs, troubleshoot integration issues, and export logs with manage or view-only permissions, solving a real-world banking support need.',
        'Used AI tools such as Claude Code for code generation, debugging, refactoring, and documentation, speeding up development of gateway features.',
      ],
      color: '#10b981',
    },
    {
      id: 'exp-associate-dev',
      role: 'Associate Software Developer',
      company: 'Bankai Informatics',
      location: 'Ahmedabad, India',
      duration: 'April 2025 to Present',
      project: 'Centralized API Hub & Gateway',
      stack: ['Next.js', 'JavaScript'],
      highlights: [
        'Designed and developed a secure, centralized API Gateway to route and manage multiple backend services, used across internal banking applications such as Easy LOS and Easy Bank Core.',
        'Built a Postman-like API sandbox with support for headers, query params, form-data, and URL-encoded requests, plus real-time responses, multi-language code snippet generation, and PDF export of request/response details.',
        'Implemented version- and route-level policies including rate limiting, basic and key-based authentication, request/response transformation, validation, and API orchestration, along with app-level controls like IP whitelisting.',
        'Built Signal Hub, a monitoring module to track API calls, logs, costs, and billing, with bank-wise API management and reporting.',
      ],
      color: '#6366f1',
    },
    {
      id: 'exp-trainee-dev',
      role: 'Trainee Software Developer',
      company: 'Bankai Informatics',
      location: 'Ahmedabad, India',
      duration: 'October 2023 to March 2025',
      project: 'NetBanking Admin Panel Migration',
      stack: ['React.js', 'TypeScript'],
      highlights: [
        'Migrated a legacy PowerBuilder-based admin panel to a modern React.js application.',
        'Improved UI/UX, responsiveness, and long-term maintainability.',
      ],
      color: '#f59e0b',
    },
  ],
  projects: [
    {
      id: 'proj-api-gateway',
      name: 'Centralized API Hub & Gateway',
      context: 'Bankai Informatics • Enterprise Banking',
      stack: ['Next.js', 'JavaScript'],
      description:
        'A secure, centralized API Gateway built to route and manage multiple backend services across internal banking applications including Easy LOS and Easy Bank Core.',
      contributions: [
        'Implemented version- and route-level policies: rate limiting, basic & key-based authentication, request/response transformation, validation, and API orchestration.',
        'Added app-level security controls including IP whitelisting.',
        'Introduced an Organization module with role-based access control (RBAC) for inviting members, assigning custom roles, and enabling support teams to monitor and export API logs.',
      ],
      color: '#38bdf8',
      accent: '#0284c7',
    },
    {
      id: 'proj-api-sandbox',
      name: 'Postman-like API Sandbox',
      context: 'Centralized API Hub & Gateway Module',
      stack: ['Next.js', 'JavaScript'],
      description:
        'An interactive, browser-based API testing sandbox integrated directly into the API Hub for developers and banking integration teams.',
      contributions: [
        'Built support for headers, query params, form-data, and URL-encoded requests.',
        'Implemented real-time API responses and multi-language code snippet generation.',
        'Added PDF export of request and response details for documentation and troubleshooting.',
      ],
      color: '#a855f7',
      accent: '#7e22ce',
    },
    {
      id: 'proj-signal-hub',
      name: 'Signal Hub',
      context: 'API Monitoring & Billing Module',
      stack: ['Next.js', 'JavaScript'],
      description:
        'A dedicated observability and billing module to track API calls, logs, costs, and usage with bank-wise API management and reporting.',
      contributions: [
        'Built real-time tracking for API call volume, detailed logs, cost calculation, and billing.',
        'Implemented bank-wise API management and structured reporting dashboards.',
      ],
      color: '#10b981',
      accent: '#059669',
    },
    {
      id: 'proj-netbanking-migration',
      name: 'NetBanking Admin Panel Migration',
      context: 'Bankai Informatics • Legacy Modernization',
      stack: ['React.js', 'TypeScript'],
      description:
        'Full-scale frontend modernization migrating a legacy PowerBuilder-based NetBanking admin panel into a modern, type-safe React.js web application.',
      contributions: [
        'Rebuilt legacy workflows in React.js and TypeScript with component-based architecture.',
        'Significantly improved UI/UX, mobile/desktop responsiveness, and long-term code maintainability.',
      ],
      color: '#f59e0b',
      accent: '#d97706',
    },
  ],
  skills: [
    {
      id: 'skill-frontend',
      category: 'Frontend',
      description: 'Building scalable, responsive, component-driven user interfaces and state architectures.',
      color: '#10b981',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React.js',
        'Next.js',
        'React Hooks',
        'React Hook Form',
        'Redux',
        'Tailwind CSS',
      ],
    },
    {
      id: 'skill-backend',
      category: 'Backend',
      description: 'Server-side JavaScript services and API development.',
      color: '#f59e0b',
      skills: ['Node.js', 'Express.js'],
    },
    {
      id: 'skill-devtools',
      category: 'Dev Tools & Platforms',
      description: 'Version control, collaboration, and containerized workflows.',
      color: '#38bdf8',
      skills: ['GitHub', 'Docker'],
    },
    {
      id: 'skill-ai',
      category: 'AI Tools',
      description: 'AI-assisted software engineering, refactoring, debugging, and documentation.',
      color: '#c084fc',
      skills: ['Claude Code', 'ChatGPT', 'Prompt Engineering'],
    },
    {
      id: 'skill-other',
      category: 'Other',
      description: 'Core web architecture principles and API integration patterns.',
      color: '#fb7185',
      skills: ['REST APIs', 'Responsive Design', 'Component-Based Architecture'],
    },
  ],
  education: [
    {
      id: 'edu-mca',
      degree: 'Master of Computer Application (MCA)',
      institution: 'LJ University',
      board: 'LJ University Board',
      duration: 'July 2022 - April 2024',
      level: 'Postgraduate',
    },
    {
      id: 'edu-bca',
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Shree Umiya BCA College',
      board: 'Gujarat University Board',
      duration: 'July 2019 - April 2022',
      level: 'Undergraduate',
    },
  ],
  achievements: [
    {
      id: 'ach-continuous-learning',
      title: 'Enterprise AI Platforms and Generative AI',
      subtitle: 'Continuous Learning',
      description:
        'Actively advancing expertise in Enterprise AI Platforms and Generative AI, applying AI tools like Claude Code and ChatGPT in production engineering workflows.',
      category: 'Continuous Learning',
    },
    {
      id: 'ach-progression',
      title: 'Trainee to Software Developer Progression',
      subtitle: 'Bankai Informatics (Oct 2023 – Present)',
      description:
        'Progressed from Trainee Software Developer to Associate Software Developer and Software Developer over 3 years of building production banking software.',
      category: 'Career Milestone',
    },
    {
      id: 'ach-banking-gateway',
      title: 'Enterprise Banking API Infrastructure',
      subtitle: 'Easy LOS & Easy Bank Core',
      description:
        'Designed and delivered the Centralized API Hub & Gateway, Postman-like API Sandbox, Signal Hub monitoring, and RBAC Organization module used across internal banking applications.',
      category: 'Career Milestone',
    },
    {
      id: 'ach-legacy-migration',
      title: 'PowerBuilder to React.js Modernization',
      subtitle: 'NetBanking Admin Panel',
      description:
        'Successfully migrated a legacy PowerBuilder-based admin panel to a modern React.js + TypeScript application, improving UI/UX and maintainability.',
      category: 'Career Milestone',
    },
  ],
};
