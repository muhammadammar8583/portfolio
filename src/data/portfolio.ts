import resumeAsset from "@/assets/resume.pdf.asset.json";

export const PROFILE = {
  name: "Muhammad Ammar Malik",
  shortName: "Ammar Malik",
  roles: [
    "Full Stack Developer",
    "MERN Stack Engineer",
    "Next.js & React Native Specialist",
  ],
  valueProp:
    "I build fast, secure, production-ready web and mobile apps — from auth systems to real-time features.",
  location: "Karachi, Pakistan · Open to remote & onsite",
  availabilityNote: "Open to remote and onsite work",
  email: "ammarmalik8583@gmail.com",
  phone: "+92 315 0169020",
  phoneHref: "tel:+923150169020",
  linkedin: "https://linkedin.com/in/ammar-malik-672b10198",
  github: "https://github.com/muhammadammar8583",
  resumeUrl: resumeAsset.url,
  resumeFilename: "Muhammad_Ammar_Malik_Full_Stack_Developer_Resume.pdf",
  bio: "Full Stack Developer with 2+ years building web and mobile apps with React.js, Next.js, React Native, Node.js, Express.js, Spring Boot, Laravel, MongoDB and MySQL. Built a support-desk platform, an employee management system, and two service marketplaces. Works across the stack: REST API design, database modelling with Prisma and Mongoose, JWT auth and authorization, and AWS S3 file uploads.",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: "2+ Years", label: "Production Experience" },
  { value: "6+", label: "Shipped Products" },
  { value: "Web + Mobile", label: "Full Stack Delivery" },
] as const;

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    summary: "Fast, accessible web and cross-platform mobile interfaces.",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    summary: "Secure REST APIs, auth flows, and multi-service architectures.",
    items: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "Laravel",
      "REST APIs",
      "JWT Auth",
      "RBAC",
      "Zod",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "Relational and document schema modelling with type-safe ORMs.",
    items: ["MySQL", "Prisma ORM", "MongoDB", "Mongoose", "PostgreSQL"],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    summary: "Storage pipelines, automated testing, and containerized dev.",
    items: ["AWS S3", "Docker", "Vitest", "Jest", "Git", "Figma"],
  },
  {
    id: "ai",
    label: "AI-Assisted Dev",
    summary: "Accelerating architecture, refactoring, and test coverage.",
    items: ["Claude", "Cursor", "GitHub Copilot", "ChatGPT"],
  },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Full Stack Developer",
    company: "Siliconplex",
    period: "Sep 2024 – Present",
    location: "Karachi, Pakistan",
    current: true,
    highlights: [
      "Built and maintained a Zendesk-style support-desk platform in Next.js with ticket management, real-time live chat, and role-based access control for admin and agent roles.",
      "Developed a cross-platform employee management system (React web + React Native mobile + Node.js backend) streamlining internal HR workflows.",
      "Delivered a React Native home-services marketplace connecting customers with plumbers and electricians, from UI screens through REST API integration.",
      "Built a Next.js services marketplace connecting gym and yoga trainers with customers, and contributed features to an automobile-parts inventory system.",
      "Onboarded onto a production Java/Spring Boot microservices codebase and shipped CRUD REST APIs for video materials stored in AWS S3.",
      "Migrated video uploads to S3 presigned URLs (10-minute expiry), removing backend transfer bottlenecks and improving upload speed and reliability.",
      "Added pagination, role/team filtering, and verified SQL query fixes to a production Laravel (PHP) + MySQL monolith.",
    ],
  },
  {
    role: "React Native Developer Intern",
    company: "Mercury Sols",
    period: "Oct 2023 – Feb 2024",
    location: "Rahim Yar Khan, Pakistan",
    highlights: [
      "Built a React Native quiz app fetching questions from a public REST API with per-question countdown timers and locked answer submissions.",
      "Implemented state-driven answer tracking and a final results screen displaying the user's total score.",
    ],
  },
];

export interface ProjectEntry {
  id: "skein" | "blogbuddy";
  title: string;
  subtitle: string;
  stack: string[];
  highlights: string[];
  codeUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: "skein",
    title: "Skein — Task Manager",
    subtitle: "Security-first task management with custom JWT auth & OTP recovery",
    stack: ["Next.js", "Prisma", "MySQL", "Zod", "Upstash Redis", "Vitest"],
    highlights: [
      "Complete auth system (register, login, logout, forgot & reset password) backed by bcrypt hashing and JWT httpOnly cookies.",
      "OTP-based password reset via Nodemailer with hashed OTPs, expiry, attempt limits, and full session revocation via token versioning.",
      "Prisma-modelled MySQL schema, strict Zod request validation, Upstash Redis rate limiting, and 30+ Vitest tests.",
    ],
    codeUrl: "https://github.com/muhammadammar8583/skien-taskflow",
  },
  {
    id: "blogbuddy",
    title: "BlogBuddy — MERN Blog Platform",
    subtitle: "Full-stack publishing platform with MVC REST API & rich-text editing",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Multer", "JWT"],
    highlights: [
      "Express REST API on MongoDB structured with clean MVC separation for scalable blog CRUD operations.",
      "Multer-powered image upload pipeline paired with JWT signup and login authentication.",
      "Responsive React frontend with React Router navigation and an integrated rich-text editor.",
    ],
    codeUrl: "https://github.com/muhammadammar8583/Blog-Buddy",
  },
];

export const EDUCATION = [
  {
    title: "B.Sc. Software Engineering",
    institution: "Khwaja Fareed University of Engineering & IT",
    period: "2019 – 2023",
    type: "Degree",
  },
  {
    title: "Full Stack Web Development",
    institution: "NITSEP",
    period: "1 Year",
    type: "Certification",
  },
  {
    title: "MERN Stack Developer",
    institution: "Aptech",
    period: "6 Months · 2024",
    type: "Certification",
  },
] as const;