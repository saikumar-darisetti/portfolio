export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured?: boolean;
  description: string;
  modules?: string[];
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  deliverables: string[];
  technologies: string[];
}

export type SkillCategory =
  | "Frontend"
  | "UI"
  | "Backend & DB"
  | "Cloud & DevOps"
  | "AI & Agents"
  | "Docs";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  iconKey: string;
}

export const PROFILE = {
  name: "Sai Kumar Darisetti",
  firstName: "Sai Kumar",
  lastName: "Darisetti",
  initials: "SK",
  role: "React.js & Next.js Developer",
  bio: "Frontend engineer with 3+ years of experience pairing React.js craft with AI-driven and agentic workflows to cut development time, automate repetitive work, debug faster, and ship high-performance products.",
  location: "Hyderabad, India",
  availability: "Open to Frontend & Full-Stack Roles",
  email: "skdt456@gmail.com",
  phone: "+91-9701494346",
  linkedin: "https://www.linkedin.com/in/saikumar-darisetti",
  resumePath: "/Sai_Kumar_Resume.pdf",
};

export const CORE_COMPETENCIES = [
  "ReactJS & Next.js Development",
  "UI/UX Design & Responsive UI",
  "Back-End System Integration",
  "Mobile WebView Cross-Bridge Integration",
  "Agile & SCRUM Delivery",
  "Client Requirement Documentation",
  "Release Planning & Tag Management",
  "Reusable Hooks & Component Architecture",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "faceify",
    title: "Faceify — AI Face Recognition Attendance & ERP Suite",
    subtitle: "Frontend React.js Developer",
    category: "",
    featured: true,
    description:
      "AI-enabled face recognition attendance system as its core feature, paired with an enterprise ERP suite covering HRMS, CRM, Education, Hostel, Transport, Asset, Payroll, and Recruitment modules—spanning web dashboards, cross-bridge Android and iOS mobile WebView integrations, and Bitbucket/GitHub tag-based release management.",
    modules: [
      "AI Face Recognition Attendance",
      "HRMS",
      "Payroll",
      "CRM",
      "Education",
      "Hostel",
      "Transport",
      "Asset Management",
      "Recruitment",
    ],
    highlights: [
      "Built reusable React.js components and custom hooks powering dynamic pages, multi-step forms, role-based logins, analytics, insights, and interactive dashboards",
      "Implemented mobile platform WebView integrations using cross-bridge communication across Android and iOS apps for cross-functional product workflows",
      "Engineered AI-powered resume parsing using the OpenAI GPT API alongside Razorpay payments, Twilio communication, and Frappe backend integration",
      "Planned product releases and maintained release tag IDs via Bitbucket and GitHub version control",
      "Participated in daily stand-up calls and Scrum sprints, understood client requirements, and authored technical documentation",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Chakra UI",
      "React Hook Form",
      "Frappe",
      "Android & iOS WebView Bridge",
      "OpenAI GPT API",
      "Razorpay",
      "Twilio",
      "Bitbucket",
      "GitHub",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    subtitle: "Next.js, React.js, Node.js, Express.js, MongoDB",
    category: "Full-Stack",
    description:
      "Full-stack storefront and admin commerce platform engineered with Next.js SSR, JWT authentication with role-based access control, Razorpay payment checkout, and Cloudinary media uploads—optimized with lazy loading and route code splitting.",
    highlights: [
      "Implemented JWT authentication and role-based access control",
      "Built product search, filtering, cart, wishlist, and checkout flows",
      "Integrated Razorpay payments and Cloudinary image uploads",
      "Improved load performance using SSR, lazy loading, and code splitting",
    ],
    stack: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "Cloudinary",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "RNIT AI Solutions Limited",
    location: "Hyderabad, India",
    role: "React JS Developer",
    period: "Mar 2024 – Present",
    isCurrent: true,
    summary:
      "Frontend React.js Developer on Faceify—an AI-enabled face recognition attendance & multi-module ERP product spanning web and mobile WebView apps.",
    deliverables: [
      "Built Faceify's ERP modules (HRMS, Payroll, CRM, Education, Hostel, Transport, Asset, Recruitment) with reusable components, custom hooks, role-based logins, insights, analytics, and dashboards.",
      "Integrated cross-bridge Android and iOS mobile WebView workflows to connect web ERP features inside native mobile apps.",
      "Built an AI-powered resume parsing feature using the OpenAI GPT API alongside Razorpay, Twilio, and Frappe integrations.",
      "Participated in daily stand-up calls and Scrum sprints, gathered client requirements, authored documentation, and managed release planning and tag IDs via Bitbucket and GitHub.",
      "Delegated tasks, mentored teammates, resolved production bugs, and leveraged GitHub Copilot, Cursor AI, Claude Code, and ChatGPT for refactoring and documentation.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Chakra UI",
      "React Hook Form",
      "Frappe",
      "Android & iOS WebView Bridge",
      "OpenAI GPT API",
      "Bitbucket & GitHub",
    ],
  },
  {
    company: "10000 Coders",
    location: "Hyderabad, India",
    role: "Frontend Development Trainee",
    period: "Aug 2023 – Mar 2024",
    summary:
      "Hands-on frontend engineering training focused on React.js, JavaScript, TypeScript, and REST API workflows.",
    deliverables: [
      "Completed training in React.js, JavaScript, TypeScript basics, HTML5, CSS3, and Git.",
      "Built CRUD applications using React Router, state management, and REST API integration.",
      "Practiced pair programming, peer code reviews, and group projects.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "React Router",
      "Git",
    ],
  },
];

export const SKILL_CATEGORIES: {
  id: SkillCategory;
  title: string;
  description: string;
}[] = [
  {
    id: "Frontend",
    title: "Frontend & State",
    description: "Core web markup, typed JavaScript, routing, forms, and state libraries.",
  },
  {
    id: "UI",
    title: "UI & Design Systems",
    description: "Utility-first CSS and accessible component primitives.",
  },
  {
    id: "Backend & DB",
    title: "Backend, Databases & APIs",
    description: "Server runtimes, relational/NoSQL databases, Frappe ERP SDK, and REST APIs.",
  },
  {
    id: "Cloud & DevOps",
    title: "Cloud, DevOps & Git",
    description: "Infrastructure, containers, hosting, OS, and version-controlled releases.",
  },
  {
    id: "AI & Agents",
    title: "AI & Agentic Engineering",
    description: "Agentic workflows, AI-driven coding tools, and assistant integrations.",
  },
  {
    id: "Docs",
    title: "Documentation & Productivity",
    description: "Requirement specifications, spreadsheets, and stakeholder decks.",
  },
];

export const SKILLS: SkillItem[] = [
  { name: "HTML", category: "Frontend", iconKey: "html" },
  { name: "CSS", category: "Frontend", iconKey: "css" },
  { name: "JavaScript", category: "Frontend", iconKey: "javascript" },
  { name: "TypeScript", category: "Frontend", iconKey: "typescript" },
  { name: "React.js", category: "Frontend", iconKey: "react" },
  { name: "Next.js", category: "Frontend", iconKey: "nextjs" },
  { name: "Redux", category: "Frontend", iconKey: "redux" },
  { name: "Redux Toolkit", category: "Frontend", iconKey: "redux" },
  { name: "React Router", category: "Frontend", iconKey: "router" },
  { name: "React Hook Form", category: "Frontend", iconKey: "form" },

  { name: "Tailwind CSS", category: "UI", iconKey: "tailwind" },
  { name: "Chakra UI", category: "UI", iconKey: "chakra" },
  { name: "Shadcn UI", category: "UI", iconKey: "shadcn" },

  { name: "Node.js", category: "Backend & DB", iconKey: "nodejs" },
  { name: "Express.js", category: "Backend & DB", iconKey: "express" },
  { name: "Python", category: "Backend & DB", iconKey: "python" },
  { name: "PostgreSQL", category: "Backend & DB", iconKey: "postgres" },
  { name: "MongoDB", category: "Backend & DB", iconKey: "mongodb" },
  { name: "Frappe", category: "Backend & DB", iconKey: "frappe" },
  { name: "Frappe React SDK", category: "Backend & DB", iconKey: "frappe" },
  { name: "REST APIs Integration", category: "Backend & DB", iconKey: "api" },

  { name: "AWS EC2", category: "Cloud & DevOps", iconKey: "aws" },
  { name: "Docker", category: "Cloud & DevOps", iconKey: "docker" },
  { name: "Vercel", category: "Cloud & DevOps", iconKey: "vercel" },
  { name: "Git", category: "Cloud & DevOps", iconKey: "git" },
  { name: "GitHub", category: "Cloud & DevOps", iconKey: "github" },
  { name: "Bitbucket", category: "Cloud & DevOps", iconKey: "bitbucket" },
  { name: "Linux", category: "Cloud & DevOps", iconKey: "linux" },
  { name: "VS Code", category: "Cloud & DevOps", iconKey: "vscode" },

  { name: "Agentic AI", category: "AI & Agents", iconKey: "agentic" },
  { name: "AI-Driven Development", category: "AI & Agents", iconKey: "aidriven" },
  { name: "Claude Code", category: "AI & Agents", iconKey: "claude" },
  { name: "Codex", category: "AI & Agents", iconKey: "codex" },
  { name: "Antigravity", category: "AI & Agents", iconKey: "antigravity" },
  { name: "Cursor AI", category: "AI & Agents", iconKey: "cursor" },
  { name: "GitHub Copilot", category: "AI & Agents", iconKey: "copilot" },

  { name: "Word", category: "Docs", iconKey: "word" },
  { name: "Excel", category: "Docs", iconKey: "excel" },
  { name: "PowerPoint", category: "Docs", iconKey: "powerpoint" },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "KL University",
    period: "2025 – 2027",
    detail: "Graduate computing, software systems, and application engineering.",
  },
  {
    degree: "Bachelor of Technology",
    institution: "KLR College of Engineering and Technology",
    period: "2020 – 2023",
    detail: "Undergraduate foundation in computer science and software development.",
  },
];

export const AWARD = {
  title: "Emerging Star – NEXORA 2026",
  organization: "RNIT AI Solutions Limited",
  date: "29 May 2026",
  image: "/images/nexora-2026-award.jpg",
  caption:
    "Receiving the Emerging Star Award on stage at NEXORA 2026, RNIT AI Solutions.",
  description:
    "Recognized for promise, adaptability, and impact while contributing to enterprise React.js and ERP solutions.",
};
