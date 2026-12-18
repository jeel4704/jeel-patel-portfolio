import profilePhoto from '../passport_size(Proffessional).jpeg';

export const PROFILE = {
  name: 'Jeel Patel',
  role: '.NET Full Stack Developer',
  tagline: 'Building scalable web products with ASP.NET Core, SQL Server & React.js.',
  location: 'Ahmedabad, Gujarat, India',
  timezone: 'IST (UTC +5:30)',
  phone: '+91 9313626384',
  phoneHref: 'tel:+919313626384',
  email: 'jeelpatel472004@gmail.com',
  emailHref: 'mailto:jeelpatel472004@gmail.com',
  resumeUrl: '/Jeel_Patel_DotNet_Full_Stack_Resume.pdf',
  photo: profilePhoto,
  summary:
    'Results-driven .NET Full Stack Developer bringing 2 years of hands-on exposure to creating business web solutions with C#, ASP.NET Core, Entity Framework Core, SQL Server and React.js. Comfortable delivering features end to end, from well-structured APIs to intuitive, mobile-friendly screens, while writing modular code that is easy to extend and support.',
};

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'server-side',
    label: 'Server-Side',
    items: ['C#', '.NET 6/8', 'ASP.NET Core Web API', 'Entity Framework Core', 'LINQ'],
  },
  {
    id: 'user-interface',
    label: 'User Interface',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'React Hooks',
      'React Router',
      'Axios',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Mobile-Friendly Layouts',
    ],
  },
  {
    id: 'data-management',
    label: 'Data Management',
    items: [
      'Microsoft SQL Server',
      'MySQL',
      'Create/Read/Update/Delete Operations',
      'Table Joins',
      'Query Tuning',
    ],
  },
  {
    id: 'core-knowledge',
    label: 'Core Knowledge',
    items: [
      'Object-Oriented Programming',
      'REST Services',
      'Token-Based Security (JWT)',
      'Dependency Injection',
      'Input Validation',
    ],
  },
  {
    id: 'development-tools',
    label: 'Development Tools',
    items: [
      'Visual Studio',
      'VS Code',
      'SQL Server Management Studio',
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
    ],
  },
  {
    id: 'personal-strengths',
    label: 'Personal Strengths',
    items: ['Planning and Time Management', 'Fast Learner', 'Team Collaboration'],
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
    role: '.NET Full Stack Developer',
    company: 'Qubics Infotech',
    location: 'Ahmedabad',
    period: 'Jun 2025 – Present',
    current: true,
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'React.js', 'Axios'],
    highlights: [
      'Deliver end-to-end features for business web products with a React.js front end and .NET back end.',
      'Create service endpoints and connect them to the user interface through Axios.',
      'Handle data operations in SQL Server through Entity Framework Core and LINQ queries.',
      'Craft modular, mobile-friendly UI blocks that can be shared between screens.',
      'Test features, validate inputs and verify data accuracy before handover.',
    ],
  },
  {
    id: 'qspiders',
    role: '.NET Full Stack Trainee',
    company: 'QSpiders',
    period: 'Dec 2024 – May 2025',
    current: false,
    stack: ['C#', 'ASP.NET Core', 'SQL', 'React.js'],
    highlights: [
      'Completed practical training in C#, ASP.NET Core, SQL and React.js.',
      'Strengthened object-oriented programming and querying skills through module-building exercises.',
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
    stack: ['ASP.NET Core Web API', 'React.js', 'Entity Framework Core', 'SQL Server', 'Axios', 'JWT'],
    summary:
      'HR management system to manage employee records, attendance, leave, payroll and organization data.',
    highlights: [
      'Programmed back-end services covering staff records, attendance, leave, payroll and company structure.',
      'Designed adaptive React pages, including employee dashboards with punch-in and punch-out.',
      'Set up the request and sign-off flow for leave and attendance corrections.',
      'Linked the UI with back-end services via Axios and protected access using JWT tokens and user roles.',
      'Included input checks and clear error messages to reduce data entry mistakes.',
    ],
  },
  {
    id: 'academix',
    title: 'Academix',
    subtitle: 'Academic Management System',
    category: 'Full-Stack',
    scope: 'Admin · Student · Faculty Portals',
    stack: ['ASP.NET Core Web API', 'React.js', 'Entity Framework Core', 'SQL Server'],
    summary:
      'Academic management system with separate Admin, Student and Faculty modules for educational institutes.',
    highlights: [
      'Wrote web services to maintain student, teaching staff and course-related records.',
      'Created separate React portals for administrators, students and faculty members.',
      'Tailored menus, pages and permissions to match every user category.',
      'Managed data storage and retrieval with SQL Server and Entity Framework Core.',
      'Applied checks in both the browser and the server to keep records consistent.',
    ],
  },
  {
    id: 'gym-club',
    title: 'GYM Club Management System',
    subtitle: 'Frontend Web Application',
    category: 'Frontend',
    scope: 'Admin · Staff · Member Modules',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    summary:
      'Frontend of a gym management system with Admin, Staff and Member modules to reduce paperwork.',
    highlights: [
      'Developed responsive user interfaces for Admin, Staff and Member modules.',
      'Built screens for attendance tracking and attendance reporting.',
      'Implemented payment receipt generation and receipt view screens.',
      'Designed admin dashboards with access to staff and member details.',
      'Added form validations for member registration, staff and payment details.',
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

