// AI Web Development – Build Modern Websites & Applications Using AI: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (10 modules, 5 minor projects,
// 1 major project; 45 days). Used by projectPagesData.ts. Topics ending with ":" are sub-headings.
import type { CareerExplorerData } from "./careerExplorerTypes";

export const AIWEB_TAGLINE = "Imagine. Prompt. Design. Develop. Launch.";

export const AIWEB_INTRO =
  "A next-generation web development program designed to help you build professional websites, full stack applications and intelligent digital products using AI-powered development tools such as Claude Code and Kiro, without requiring prior programming experience.";

// "Technologies & Tools You Will Learn"
export const AIWEB_TECH = [
  "Claude Code",
  "Kiro",
  "ChatGPT",
  "Figma",
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "REST APIs",
  "LLM APIs",
  "Git",
  "GitHub",
  "Postman",
  "Razorpay",
  "Vercel",
  "VS Code",
  "Node.js",
];

// [title, topics, learning outcome, tag]
export const AIWEB_MODULES: [string, string[], string, string][] = [
  [
    "The New Era of AI-Powered Web Development",
    [
      "Introduction to AI-powered software development",
      "Traditional coding vs AI-assisted coding",
      "Understanding frontend, backend and database",
      "How websites and web applications work",
      "Client-server architecture",
      "Introduction to modern web technologies",
      "Understanding AI coding assistants and development agents",
      "Exploring Claude Code, Kiro and ChatGPT",
    ],
    "You will understand how modern applications are developed and how AI can accelerate the complete software development lifecycle.",
    "",
  ],
  [
    "Prompt Engineering & AI-Driven Product Planning",
    [
      "Writing effective prompts for web development",
      "Converting ideas into technical requirements",
      "Creating Product Requirement Documents (PRDs)",
      "Spec-driven development using Kiro",
      "Breaking complex applications into smaller tasks",
      "Generating application architecture using AI",
      "AI-assisted project structure and code generation",
      "Working with Claude Code",
      "Reviewing and refining AI-generated code",
      "Version control using Git and GitHub",
    ],
    "You will transform business ideas into structured application requirements and guide AI development tools to build applications systematically.",
    "",
  ],
  [
    "AI-Powered UI/UX & Website Design",
    [
      "Fundamentals of UI and UX design",
      "Understanding typography, colors and layouts",
      "Introduction to Figma",
      "Generating website design concepts using AI",
      "HTML5 and CSS fundamentals",
      "Responsive and mobile-first web design",
      "Working with Tailwind CSS",
      "Creating reusable design components",
      "Converting design references into web interfaces",
      "AI-generated images and visual assets",
    ],
    "You will create professional, visually attractive and responsive web interfaces using AI-assisted design and development techniques.",
    "",
  ],
  [
    "Modern Frontend Application Development",
    [
      "JavaScript programming fundamentals",
      "Introduction to React.js",
      "Understanding components, props and state",
      "Building reusable user interface components",
      "Creating interactive forms and navigation",
      "React Hooks fundamentals",
      "Handling user interactions",
      "Dynamic rendering and data presentation",
      "Integrating APIs with frontend applications",
      "AI-assisted frontend debugging",
    ],
    "You will develop dynamic, interactive and component-based web applications using modern frontend technologies with AI assistance.",
    "",
  ],
  [
    "AI-Assisted Backend & Database Development",
    [
      "Understanding backend application architecture",
      "Introduction to Backend as a Service (BaaS)",
      "Introduction to Supabase",
      "Understanding relational databases",
      "PostgreSQL and SQL fundamentals",
      "Designing database schemas using AI",
      "Creating tables and relationships",
      "Implementing CRUD operations",
      "Connecting frontend applications with databases",
      "Managing application data securely",
    ],
    "You will build functional backend systems and connect web applications to databases for storing, retrieving and managing real-world information.",
    "",
  ],
  [
    "Authentication, User Management & Application Security",
    [
      "Introduction to authentication and authorization",
      "User registration and login systems",
      "Email and password authentication",
      "Google Sign-In integration",
      "Session management",
      "Protected routes",
      "User profile management",
      "Role-based administrative access",
      "Supabase Row Level Security (RLS)",
      "Secure management of application credentials",
    ],
    "You will implement secure login systems, manage user accounts and protect application information using authentication and access control mechanisms.",
    "",
  ],
  [
    "API Integration & Advanced Application Features",
    [
      "Understanding REST APIs and JSON",
      "Third-party API integration",
      "Image and document uploads",
      "Supabase Storage integration",
      "Email notification integration",
      "Search, filtering and pagination",
      "Building administrative dashboards",
      "Introduction to payment gateway integration",
      "Razorpay test-mode integration",
      "Handling API responses and errors",
    ],
    "You will extend web applications with real-world capabilities such as file uploads, payments, email notifications, search functionality and administrative controls.",
    "",
  ],
  [
    "Integrating Artificial Intelligence into Web Applications",
    [
      "Understanding Large Language Model APIs",
      "Integrating OpenAI, Claude or Gemini APIs",
      "Building conversational AI interfaces",
      "Processing AI-generated responses",
      "Connecting AI features with application data",
      "AI-powered content generation",
      "Intelligent search and information assistance",
      "Building context-aware AI features",
      "Secure API key management",
      "Understanding AI response limitations",
    ],
    "You will transform conventional web applications into intelligent digital products by integrating Generative AI capabilities.",
    "AI Application Development",
  ],
  [
    "AI-Assisted Testing, Debugging & Code Optimization",
    [
      "Understanding application testing fundamentals",
      "Identifying frontend and backend errors",
      "Debugging applications using Claude Code",
      "AI-assisted code reviews",
      "Generating test cases using AI",
      "API testing and validation",
      "Cross-device application testing",
      "Identifying security vulnerabilities",
      "Application performance optimization",
      "Maintaining clean and reusable code",
    ],
    "You will identify application problems, validate AI-generated code and improve the reliability, security and performance of web applications.",
    "",
  ],
  [
    "Application Deployment & Product Launch",
    [
      "Understanding application hosting and deployment",
      "Connecting GitHub repositories with Vercel",
      "Deploying modern frontend applications",
      "Connecting hosted applications with Supabase",
      "Managing environment variables",
      "Custom domain configuration",
      "HTTPS and website security fundamentals",
      "Application updates and version management",
      "Creating project documentation",
      "Presenting complete applications professionally",
    ],
    "You will independently deploy and launch a fully functional web application that can be accessed by users over the internet.",
    "",
  ],
];

export interface AiwebProject {
  label: string;
  tag?: string;
  title: string;
  intro: string;
  points: string[];
  tech?: string[];
}

const minor = (n: number, title: string, intro: string, tech: string[]): AiwebProject => ({
  label: `Minor Project ${n}`,
  title,
  intro,
  points: [],
  tech,
});

// Minor Projects 1-5 follow Modules 3, 4, 5, 7 and 8; the Major Project closes the course.
export const AIWEB_PROJECTS: AiwebProject[] = [
  minor(
    1,
    "AI-Built Premium Startup Website",
    "Design and develop a professional multi-page startup website featuring responsive layouts, service sections, modern animations and contact forms.",
    ["Claude Code", "Kiro", "HTML", "CSS", "Tailwind CSS"]
  ),
  minor(
    2,
    "Interactive Digital Restaurant Menu",
    "Build an interactive restaurant application featuring food categories, dynamic menus, search, filters and customer-friendly navigation.",
    ["React.js", "Tailwind CSS", "JavaScript", "AI Coding Assistants"]
  ),
  minor(
    3,
    "Smart Campus Lost & Found Portal",
    "Develop a database-driven web application that enables students to report lost and found items, search records and track item status.",
    ["React.js", "Supabase", "PostgreSQL", "Claude Code"]
  ),
  minor(
    4,
    "Digital Portfolio & Project Review Workspace",
    "Build a secure platform where users can upload projects, manage their portfolios and receive reviewer feedback through a dedicated administrative panel.",
    ["React.js", "Supabase Auth", "PostgreSQL", "Supabase Storage"]
  ),
  minor(
    5,
    "AI Document Intelligence Web Application",
    "Develop a web application that allows users to upload documents, generate summaries, extract important information and ask questions about their content.",
    ["React.js", "LLM APIs", "Supabase", "AI Coding Assistants"]
  ),
  {
    label: "Major Project – Summer 2027",
    tag: "Industry-Oriented Major Project",
    title: "SmartMart AI – Intelligent Full Stack E-Commerce Platform",
    intro:
      "AI-powered development, full stack engineering, intelligent shopping and payment integration. Design, develop and launch a complete AI-powered e-commerce platform where customers can discover products, receive intelligent shopping assistance, manage orders and purchase products, while administrators control the entire business through a dedicated management dashboard.",
    tech: ["Claude Code", "Kiro", "React.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Razorpay", "Vercel"],
    points: [
      "Major Project Features:",
      "Customer Shopping Portal: Product listings, categories, search, pricing filters, product details, shopping cart and wishlist.",
      "User Accounts & Order Management: Secure registration, Google Sign-In, customer profiles, address management and order history.",
      "Intelligent AI Shopping Assistant: AI-powered product discovery, product comparisons and personalized recommendations based on the available product catalog.",
      "Payment Gateway Integration: Shopping cart, checkout workflow, Razorpay test payments and order confirmation.",
      "Business Administration Dashboard: Product management, pricing, inventory, product images, customer management, order tracking and business analytics.",
      "Major Project Architecture:",
      "AI-Powered Development Environment: Claude Code, Kiro and GitHub",
      "Customer Portal and Admin Dashboard: React.js & Tailwind CSS, the full application frontend",
      "Supabase Backend: PostgreSQL Database, Authentication and Image Storage",
      "Generative AI API: Shopping assistant",
      "Razorpay: Payment gateway",
      "Live Application Deployment: Vercel, Supabase and Custom Domain",
      "Major Project Learning Outcome:",
      "You will independently build and launch a complete AI-integrated full stack web application, covering idea generation, UI/UX design, frontend development, backend engineering, database management, authentication, payment integration and deployment.",
    ],
  },
];

export const AIWEB_PROJECTS_AFTER: Record<number, number[]> = { 3: [1], 4: [2], 5: [3], 7: [4], 8: [5], 10: [6] };

// Extra course-specific FAQs, from the "Traditional vs AI-Powered" comparison and the
// curriculum design note in the outline.
export const AIWEB_FAQS = [
  {
    question: "How is AI-powered web development different from traditional development?",
    answer:
      "Traditional development means manually writing application code, designing interfaces from scratch, manually developing backend services, time-consuming debugging and manual documentation. AI-powered development uses AI-assisted code generation, intelligent UI/UX design, AI-assisted backend engineering, AI-powered debugging and testing, and rapid application development.",
    points: [
      "Traditional: manually writing application code, designing interfaces from scratch, manually developing backend services, time-consuming debugging and manual documentation.",
      "AI-powered: AI-assisted code generation, intelligent UI/UX design, AI-assisted backend engineering, AI-powered debugging and testing, and rapid application development.",
    ],
  },
  {
    question: "How is this different from the MERN Full Stack course?",
    answer:
      "This 45-day program is intentionally distinct from traditional MERN training. Its primary focus is AI-assisted end-to-end product development, with Claude Code and Kiro as the main development tools. The course also covers essential coding fundamentals so learners can understand, verify and maintain AI-generated applications.",
  },
  {
    question: "Are there any extra costs for payments or AI services?",
    answer: "Payment practicals use test mode, and third-party AI services may require API credits.",
  },
];

// Career Explorer data. Module and project numbers refer to AIWEB_MODULES /
// AIWEB_PROJECTS above (projects 1-5 are the minor projects).
export const AIWEB_CAREER_EXPLORER: CareerExplorerData = {
  programName: "AI Web Development – Build Modern Websites & Applications Using AI",
  defaultRole: 0,
  roles: [
    {
      name: "AI Web Developer",
      icon: "bot",
      level: "Specialization pathway",
      description: "Build websites and web applications faster by guiding AI coding tools such as Claude Code and Kiro.",
      skills: ["Claude Code", "Kiro", "Prompt Engineering", "React.js", "Tailwind CSS", "Git & GitHub"],
      modules: [1, 2, 3, 9],
      projects: [1, 2],
      major: "AI-Powered Development Environment",
    },
    {
      name: "Full Stack Web Developer",
      icon: "layers",
      level: "Entry-level career pathway",
      description: "Develop complete applications covering the interface, database, authentication and deployment.",
      skills: ["React.js", "Supabase", "PostgreSQL", "REST APIs", "Authentication", "Vercel"],
      modules: [4, 5, 6, 7, 10],
      projects: [3, 4],
      major: "Customer Portal and Supabase Backend",
    },
    {
      name: "AI Application Developer",
      icon: "brain",
      level: "Specialization pathway",
      description: "Create applications with conversational and context-aware AI features built on LLM APIs.",
      skills: ["LLM APIs", "OpenAI", "Claude", "Gemini", "React.js", "Supabase"],
      modules: [2, 7, 8],
      projects: [5],
      major: "Intelligent AI Shopping Assistant",
    },
    {
      name: "Frontend Developer",
      icon: "eye",
      level: "Entry-level career pathway",
      description: "Design responsive, attractive interfaces for every screen size with modern tools.",
      skills: ["HTML5", "CSS3", "Tailwind CSS", "Figma", "JavaScript", "Responsive Design"],
      modules: [3, 4],
      projects: [1, 2],
      major: "Customer Shopping Portal",
    },
    {
      name: "React.js Developer",
      icon: "chart",
      level: "Specialization pathway",
      description: "Build interactive, component-based single-page applications connected to live data.",
      skills: ["React.js", "React Hooks", "Props & State", "API Integration", "JavaScript", "Tailwind CSS"],
      modules: [4, 6, 7],
      projects: [2, 3, 4],
      major: "Customer Portal and Admin Dashboard",
    },
    {
      name: "AI Integration Developer",
      icon: "network",
      level: "Specialization pathway",
      description: "Connect existing applications with Generative AI, third-party APIs and payment services.",
      skills: ["LLM APIs", "REST APIs", "Razorpay", "API Key Security", "Supabase Storage", "Postman"],
      modules: [7, 8, 9],
      projects: [4, 5],
      major: "Payment Gateway Integration and AI Shopping Assistant",
    },
    {
      name: "Junior Software Engineer",
      icon: "microscope",
      level: "Entry-level career pathway",
      description: "Contribute to team projects with version control, testing, debugging and code review.",
      skills: ["Git & GitHub", "Debugging", "Test Cases", "Code Review", "SQL", "Documentation"],
      modules: [2, 5, 9, 10],
      projects: [3, 5],
      major: "Business Administration Dashboard",
    },
    {
      name: "Freelance Web Developer",
      icon: "flask",
      level: "Internship pathway",
      description: "Take client websites from idea to launch, including design, hosting and a custom domain.",
      skills: ["UI/UX Design", "Tailwind CSS", "Vercel", "Custom Domains", "Figma", "Project Presentation"],
      modules: [1, 3, 10],
      projects: [1, 2],
      major: "Live Application Deployment",
    },
  ],
};
