// MERN – Full Stack Web Development: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (10 modules, 5 minor projects,
// 1 major project). Used by projectPagesData.ts. Topics ending with ":" are sub-headings.
import type { CareerExplorerData } from "./careerExplorerTypes";

export const MERN_TAGLINE = "Design. Develop. Integrate. Launch.";

export const MERN_INTRO =
  "A project-oriented training program designed to help you build modern, responsive and dynamic web applications from scratch using MongoDB, Express.js, React.js and Node.js.";

// "Technologies & Tools You Will Learn"
export const MERN_TECH = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Tailwind CSS",
  "React.js",
  "Vite",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "Git & GitHub",
  "Postman",
];

// [title, topics, learning outcome, tag]
export const MERN_MODULES: [string, string[], string, string][] = [
  [
    "The Architecture of Modern Web Applications",
    [
      "Understanding how the internet works",
      "Client-server architecture",
      "HTTP, HTTPS and request-response lifecycle",
      "Domain names, DNS and web hosting",
      "Static vs dynamic web applications",
      "Understanding frontend, backend and database",
      "Introduction to the MERN technology stack",
    ],
    "You will understand how modern web applications work and how different technologies communicate to deliver a complete web experience.",
    "Updated for 2027",
  ],
  [
    "Designing Modern & Responsive Web Interfaces",
    [
      "HTML5 structure and semantic elements",
      "Forms, input elements and validation",
      "CSS styling, selectors and box model",
      "Responsive layouts using Flexbox and CSS Grid",
      "Media queries and mobile-first design",
      "CSS animations and transitions",
      "Introduction to Tailwind CSS",
      "Accessibility and SEO fundamentals",
    ],
    "You will design attractive, responsive and user-friendly websites that work across desktop, tablet and mobile devices.",
    "Updated for 2027",
  ],
  [
    "JavaScript & Interactive Web Experiences",
    [
      "JavaScript fundamentals and data types",
      "Conditional statements, loops and functions",
      "Arrays and objects",
      "DOM manipulation and event handling",
      "Modern JavaScript and ES6+ features",
      "Promises and asynchronous programming",
      "Async/await and Fetch API",
      "Error handling and browser storage",
    ],
    "You will add dynamic functionality to websites, process user interactions and work with external APIs using modern JavaScript.",
    "Updated for 2027",
  ],
  [
    "Collaborative Development & Code Management",
    [
      "Introduction to Git and version control",
      "Managing local and remote repositories",
      "Git commits, push and pull operations",
      "Branching and merging",
      "GitHub repositories and pull requests",
      "Resolving merge conflicts",
      "Team-based software development workflows",
    ],
    "You will manage application source code, track changes and collaborate with development teams using Git and GitHub.",
    "Updated for 2027",
  ],
  [
    "Building Dynamic Frontends with React.js",
    [
      "Introduction to React.js and Vite",
      "Understanding JSX and component architecture",
      "Functional components and reusable UI elements",
      "Working with props and state",
      "React Hooks: useState and useEffect",
      "Handling forms and user events",
      "Conditional rendering and rendering lists",
      "Navigation using React Router",
      "API integration in React applications",
    ],
    "You will build modern single-page applications using reusable React components, dynamic data and interactive user interfaces.",
    "New in Summer 2027",
  ],
  [
    "Server-Side Programming & Backend Engineering",
    [
      "Introduction to Node.js runtime",
      "Understanding server-side JavaScript",
      "Event loop and asynchronous architecture",
      "Node.js modules and NPM",
      "Creating HTTP servers",
      "Working with requests and responses",
      "Organizing backend application structure",
    ],
    "You will develop server-side applications and understand how backend services process requests and execute business logic.",
    "Updated for 2027",
  ],
  [
    "API Engineering with Express.js",
    [
      "Introduction to Express.js",
      "Routing and middleware",
      "REST API architecture",
      "GET, POST, PUT, PATCH and DELETE methods",
      "Implementing CRUD functionality",
      "Request validation and error handling",
      "Introduction to MVC architecture",
      "API testing using Postman",
    ],
    "You will develop structured REST APIs and create backend services that communicate with frontend applications.",
    "Updated for 2027",
  ],
  [
    "Database Design & Persistent Data Management",
    [
      "Introduction to NoSQL databases",
      "MongoDB documents and collections",
      "Database CRUD operations",
      "Querying, filtering and sorting data",
      "Schema design using Mongoose",
      "Document relationships and validation",
      "Database indexing fundamentals",
      "Connecting MongoDB with Node.js applications",
    ],
    "You will design and integrate flexible databases that store, retrieve and manage application information efficiently.",
    "Updated for 2027",
  ],
  [
    "Secure Full Stack Application Integration",
    [
      "Connecting React frontend with backend APIs",
      "User registration and authentication",
      "Secure password hashing",
      "JWT-based authentication",
      "Protected routes and authorization",
      "Role-based access control",
      "Environment variables and CORS",
      "Secure frontend-backend communication",
    ],
    "You will integrate frontend, backend and database components to build secure, fully functional MERN applications.",
    "Updated for 2027",
  ],
  [
    "Application Deployment & Professional Development Practices",
    [
      "Preparing frontend applications for deployment",
      "Hosting frontend and backend applications",
      "Connecting applications to a hosted MongoDB database",
      "Managing production environment variables",
      "Application testing and debugging",
      "Basic performance and security optimization",
      "Application documentation and project presentation",
    ],
    "You will launch your complete web application online and understand the essential practices required for professional full stack development.",
    "Updated for 2027",
  ],
];

export interface MernProject {
  label: string;
  tag: string;
  title: string;
  intro: string;
  points: string[];
  tech?: string[];
}

const minor = (n: number, title: string, intro: string, tech: string[]): MernProject => ({
  label: `Minor Project ${n}`,
  tag: "New for 2027",
  title,
  intro,
  points: [],
  tech,
});

// Minor Projects 1-5 follow Modules 2, 3, 5, 7 and 9; the Major Project closes the course.
export const MERN_PROJECTS: MernProject[] = [
  minor(
    1,
    "Digital TechFest & Conference Website",
    "Develop a responsive website for a technology festival featuring event schedules, speaker profiles, registration forms and event information.",
    ["HTML5", "CSS3", "Tailwind CSS"]
  ),
  minor(
    2,
    "Smart Personal Expense Tracker",
    "Build an interactive expense management application featuring transaction tracking, spending categories, budget summaries and browser-based data storage.",
    ["HTML", "CSS", "JavaScript", "Local Storage"]
  ),
  minor(
    3,
    "Smart Travel Itinerary Planner",
    "Create an interactive React application that allows users to explore destinations, organize travel activities and prepare personalized trip schedules.",
    ["React.js", "React Hooks", "React Router", "CSS"]
  ),
  minor(
    4,
    "Digital Helpdesk API System",
    "Develop backend APIs for submitting support requests, assigning priorities, updating ticket status and managing issue records.",
    ["Node.js", "Express.js", "REST APIs", "Postman"]
  ),
  minor(
    5,
    "Secure Digital Resource Library",
    "Build a full stack application where registered users can discover, contribute and manage digital resources, while administrators control content and user access.",
    ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"]
  ),
  {
    label: "Major Project – Summer 2027",
    tag: "Brand New Major Project",
    title: "SmartCity Connect – Digital Civic Management Platform",
    intro:
      "A real-world full stack MERN application. Develop a digital platform connecting citizens with municipal authorities, where citizens can report local infrastructure problems and track their resolution.",
    points: [
      "Major Project Features:",
      "Citizen Portal:",
      "User registration and secure login",
      "Report road, sanitation and infrastructure issues",
      "Submit issue descriptions and location details",
      "Track complaint status and resolution progress",
      "Administrative Portal:",
      "Manage citizen complaints",
      "Categorize issues and assign priorities",
      "Update complaint status",
      "Manage users and administrative access",
      "Analytics Dashboard:",
      "Total, pending and resolved complaints",
      "Category-based issue statistics",
      "Search and filtering",
      "Resolution progress visualization",
      "Backend & Database:",
      "REST API development",
      "MongoDB database integration",
      "JWT authentication",
      "Role-based authorization",
      "Input validation and error handling",
      "Final Deliverable: A complete, functional and hosted full stack web application.",
      "Major Project Learning Outcome:",
      "You will independently develop and deploy a real-world MERN application by combining frontend development, backend engineering, database management and secure authentication.",
    ],
  },
];

export const MERN_PROJECTS_AFTER: Record<number, number[]> = { 2: [1], 3: [2], 5: [3], 7: [4], 9: [5], 10: [6] };

export const MERN_CAREERS = [
  "MERN Stack Developer",
  "Full Stack Web Developer",
  "React.js Developer",
  "Frontend Developer",
  "Node.js Developer",
  "Backend Developer",
  "Junior Software Engineer",
];

// Learner testimonial videos (sheet "Summer Testimonial - Youtube link"). The sheet
// gives no college names, so cards show the name only.
export const MERN_VIDEOS = [
  { youtubeUrl: "https://youtube.com/shorts/h6q_mtXCzb8", name: "Snehdeep Kaur" },
  { youtubeUrl: "https://youtube.com/shorts/tS4ZGg1i-3w", name: "Arya Kumari" },
  { youtubeUrl: "https://youtu.be/5aZ0PQrEC4M", name: "Nikita Kumari" },
  { youtubeUrl: "https://youtube.com/shorts/68Ddydvsl68", name: "Kanchan Kumari" },
  { youtubeUrl: "https://youtube.com/shorts/ZYhVhlf78ss", name: "Priyanshi Saxena" },
  { youtubeUrl: "https://youtube.com/shorts/faXb0Bm1pg4", name: "Mehul Jangid" },
  { youtubeUrl: "https://youtube.com/shorts/xtojBymB9wc", name: "Vasu Pareek" },
  { youtubeUrl: "https://youtube.com/shorts/UPCimhEyrvo", name: "Deeya" },
  { youtubeUrl: "https://youtube.com/shorts/_Jw01pHgQYg", name: "Neha Kumari" },
];

// Career Explorer data. Module and project numbers refer to MERN_MODULES /
// MERN_PROJECTS above (projects 1-N are the minor projects).
export const MERN_CAREER_EXPLORER: CareerExplorerData = {
  programName: "MERN – Full Stack Web Development",
  defaultRole: 1,
  roles: [
    {
      name: "MERN Stack Developer",
      icon: "layers",
      level: "Specialization pathway",
      description: "Build complete web applications with MongoDB, Express.js, React.js and Node.js.",
      skills: ["MongoDB","Express.js","React.js","Node.js","REST APIs","JWT"],
      modules: [5, 6, 7, 8, 9],
      projects: [3, 4, 5],
      major: "Backend & Database",
    },
    {
      name: "Full Stack Web Developer",
      icon: "network",
      level: "Entry-level career pathway",
      description: "Design, develop, integrate and launch complete web applications from frontend to database.",
      skills: ["HTML5","CSS3","JavaScript","React.js","Node.js","MongoDB"],
      modules: [2, 3, 5, 7, 9, 10],
      projects: [1, 3, 5],
      major: "Citizen Portal and Administrative Portal",
    },
    {
      name: "React.js Developer",
      icon: "bot",
      level: "Specialization pathway",
      description: "Create dynamic single-page applications with reusable components and API integration.",
      skills: ["React.js","JSX","Hooks","React Router","Vite","API Integration"],
      modules: [3, 5, 9],
      projects: [2, 3],
      major: "Citizen Portal",
    },
    {
      name: "Frontend Developer",
      icon: "eye",
      level: "Entry-level career pathway",
      description: "Design responsive, accessible and interactive user interfaces for every screen size.",
      skills: ["HTML5","CSS3","Tailwind CSS","JavaScript","Responsive Design","Accessibility"],
      modules: [2, 3, 5],
      projects: [1, 2, 3],
      major: "Analytics Dashboard",
    },
    {
      name: "Node.js Developer",
      icon: "flask",
      level: "Specialization pathway",
      description: "Develop server-side applications and services using Node.js and Express.js.",
      skills: ["Node.js","Express.js","NPM","Middleware","MVC","Postman"],
      modules: [6, 7, 8],
      projects: [4, 5],
      major: "Backend & Database",
    },
    {
      name: "Backend Developer",
      icon: "chart",
      level: "Entry-level career pathway",
      description: "Build secure REST APIs, design databases and implement authentication and authorization.",
      skills: ["REST APIs","MongoDB","Mongoose","JWT","CORS","Role-Based Access"],
      modules: [6, 7, 8, 9],
      projects: [4, 5],
      major: "Backend & Database",
    },
    {
      name: "Junior Software Engineer",
      icon: "microscope",
      level: "Internship pathway",
      description: "Contribute to team projects with version control, testing, debugging and deployment.",
      skills: ["Git","GitHub","Debugging","Deployment","JavaScript","Documentation"],
      modules: [1, 3, 4, 10],
      projects: [2, 5],
      major: "Administrative Portal",
    },
  ],
};
