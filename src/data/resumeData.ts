import profilePhoto from '../passport_size(Proffessional).jpeg';

export const PROFILE = {
  name: 'Jeel Patel',
  role: 'Full Stack Developer',
  tagline:
    'Building modular, scalable web applications with TypeScript, React.js, Node.js & ASP.NET Core.',
  location: 'Ahmedabad, Gujarat, India',
  timezone: 'IST (UTC +5:30)',
  phone: '+91 9313626384',
  phoneHref: 'tel:+919313626384',
  email: 'jeelpatel472004@gmail.com',
  emailHref: 'mailto:jeelpatel472004@gmail.com',
  resumeUrl: '/Jeel_Patel_Full_Stack_Resume.pdf',
  resumeFileName: 'Jeel_Patel_Full_Stack_Resume.pdf',
  photo: profilePhoto,
  summary:
    'JavaScript / TypeScript Full-Stack Developer with 2 years of hands-on experience designing, developing, and maintaining modular, scalable web applications using JavaScript (ES6+), TypeScript, React.js, and Node.js, alongside typed backend services in ASP.NET Core Web API. Strong focus on clean, readable, reusable, and maintainable code, RESTful API design, JWT authentication, input validation, functional testing, and systematic debugging. Uses AI coding tools (GitHub Copilot, OpenAI, Cursor) to assist with troubleshooting and code verification, with strong written and spoken English communication suited for remote, collaborative engineering teams.',
};

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3', 'C#'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      'React.js',
      'React Hooks',
      'React Router',
      'Axios',
      'Tailwind CSS',
      'Bootstrap',
      'jQuery',
      'Responsive UI Design',
      'React Native',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'ASP.NET Core Web API',
      '.NET 6/8',
      'Entity Framework Core',
      'LINQ',
      'RESTful API Design',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      'Microsoft SQL Server',
      'MySQL',
      'MongoDB',
      'CRUD Operations',
      'JOIN Queries',
      'Query Optimization',
    ],
  },
  {
    id: 'architecture-security',
    label: 'Architecture & Security',
    items: [
      'Modular Architecture',
      'Reusable Components',
      'OOP',
      'Dependency Injection',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'Input & Server-Side Validation',
      'Error Handling',
    ],
  },
  {
    id: 'testing-quality',
    label: 'Testing & Code Quality',
    items: [
      'Functional Testing',
      'Data Verification',
      'API Testing (Postman, Swagger)',
      'Chrome DevTools (Console & Network Panels)',
      'Readable & Maintainable Code',
      'Debugging',
    ],
  },
  {
    id: 'tools-ai',
    label: 'Tools & AI Workflow',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Visual Studio',
      'SQL Server Management Studio',
      'GitHub Copilot',
      'OpenAI',
      'Cursor',
    ],
  },
  {
    id: 'soft-skills',
    label: 'Communication & Soft Skills',
    items: [
      'Written & Spoken English',
      'Technical Explanations & Documentation',
      'Remote Team Collaboration',
      'Quick Learning',
      'Time Management',
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'qubics-infotech',
    role: 'Full Stack Developer',
    company: 'Qubics Infotech',
    location: 'Ahmedabad',
    period: 'Jun 2025 – Present',
    current: true,
    stack: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React.js',
      'Node.js',
      'ASP.NET Core Web API',
      'Axios',
      'JWT',
    ],
    highlights: [
      'Design, develop, and maintain modular, type-safe web application features using TypeScript, JavaScript (ES6+), React.js, and RESTful backend services (Node.js and ASP.NET Core Web API).',
      'Build clean, readable, and reusable UI components with React Hooks, React Router, and Tailwind CSS to support scalable, maintainable application architecture.',
      'Develop and integrate REST API endpoints using Axios, enforcing consistent data contracts, JWT authentication, role-based access, and structured error handling.',
      'Perform functional testing, client-side and server-side input validation, and data verification to ensure code accuracy, security, and stability before release.',
      'Debug frontend state, DOM behavior, and API payloads using Chrome DevTools (Console and Network panels), Postman, and Swagger; document root causes and fixes clearly.',
      'Use AI development tools (GitHub Copilot, OpenAI, Cursor) to accelerate boilerplate generation, code inspection, and troubleshooting while reviewing outputs for correctness and coding standards.',
      'Collaborate with team members on task breakdown, code quality improvements, and clear technical explanations across full-stack modules.',
    ],
  },
  {
    id: 'qspiders',
    role: 'Full Stack Trainee',
    company: 'QSpiders',
    period: 'Dec 2024 – May 2025',
    current: false,
    stack: ['JavaScript', 'React.js', 'SQL', 'C#', 'ASP.NET Core'],
    highlights: [
      'Completed practical, hands-on training in JavaScript, React.js, SQL, C#, and ASP.NET Core covering full-stack development fundamentals.',
      'Practiced object-oriented programming, clean coding standards, relational database querying, and collaborative debugging across modular application exercises.',
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Frontend';
  scope: string;
  stack: string[];
  summary: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'q-hrms',
    title: 'Q-HRMS',
    subtitle: 'HR Management System',
    category: 'Full-Stack',
    scope: 'Employee Records · Attendance · Leave · Payroll',
    stack: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'SQL Server',
    ],
    summary:
      'Full-stack HR management platform covering employee records, attendance, leave, payroll, and organization data.',
    highlights: [
      'Developed modular, responsive React.js and TypeScript interfaces, including employee dashboards with attendance check-in and check-out workflows.',
      'Programmed RESTful backend services for employee, attendance, leave, payroll, and organization modules with clear separation of concerns.',
      'Implemented end-to-end workflows for leave application, approval sign-off, and attendance regularization using reusable shared components.',
      'Integrated frontend and backend via Axios, securing endpoints with JWT authentication and role-based access control (RBAC).',
      'Added client-side and server-side input validation, clear error messages, and functional checks to preserve data accuracy and reduce entry mistakes.',
    ],
  },
  {
    id: 'academix',
    title: 'Academix',
    subtitle: 'Academic Management System',
    category: 'Full-Stack',
    scope: 'Admin · Student · Faculty Portals',
    stack: [
      'React.js',
      'JavaScript (ES6+)',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'SQL Server',
    ],
    summary:
      'Multi-role academic management system with dedicated Admin, Student, and Faculty portals for educational institutes.',
    highlights: [
      'Built separate, responsive React.js portals for Admin, Student, and Faculty users with consistent layouts and intuitive navigation.',
      'Designed role-based screens, menus, and permissions so each user category can only access authorized modules and actions.',
      'Developed structured REST APIs and SQL Server data access logic with Entity Framework Core for student, faculty, and course records.',
      'Applied browser-side and server-side validation rules and error handling to maintain consistent, reliable records.',
    ],
  },
  {
    id: 'gym-club',
    title: 'GYM Club Management System',
    subtitle: 'Frontend Web Application',
    category: 'Frontend',
    scope: 'Admin · Staff · Member Modules',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
    summary:
      'Responsive frontend application for gym operations with Admin, Staff, and Member modules to replace manual paperwork.',
    highlights: [
      'Developed responsive, cross-browser user interfaces for Admin, Staff, and Member modules using modern JavaScript (ES6+), HTML5, and CSS3.',
      'Built screens for attendance tracking, attendance reporting, and payment receipt generation and viewing.',
      'Created admin dashboards providing clear access to staff and member details in maintainable, organized layouts.',
      'Added structured client-side form validations for member registration, staff records, and payment details.',
    ],
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-ce',
    degree: 'Bachelor of Engineering (Computer Engineering)',
    institution: 'SMT S.R. Patel Engineering College',
    period: '2023 – 2026',
    cgpa: '8.79',
  },
  {
    id: 'diploma-ce',
    degree: 'Diploma in Computer Engineering',
    institution: 'L.J. Polytechnic',
    period: '2020 – 2023',
    cgpa: '7.94',
  },
];
