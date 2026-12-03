// Content for each course landing page. One entry per course (8 total).
// The URL of every page is `/${slug}`. Topics, prices and payment links come
// from ./data.ts so they stay in sync. Edit the text below; the design is shared.
// NOTE: headline/description copy is starter content. Replace with final copy.

import { NewData } from "./data";
import type { CourseVideo } from "./CourseVideoTestimonials";

export interface ProjectPage {
  slug: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  image: { src: string; alt: string };
  duration: string;
  mode: string;
  price: string;
  originalPrice: string;
  paymentLink: string;
  brochurePdfUrl: string;
  stats: { value: string; label: string }[];
  tech: string[];
  // points: optional bullet list, shown instead of description when present
  // label: optional card label, e.g. "Mini Project 1" (default "Project 01")
  whatYouBuild: { title: string; description: string; points?: string[]; label?: string }[];
  // outcome: optional "Learning Outcome" line, shown only when present
  // projectsAfter: optional project numbers (1-based, from whatYouBuild) shown right
  // after this module. If any module sets it, the page uses the large
  // "modules + projects in between" curriculum layout instead of the roadmap.
  curriculum: { week: string; title: string; topics: string[]; outcome?: string; projectsAfter?: number[] }[];
  outcomes: string[];
  faqs: { question: string; answer: string; points?: string[] }[];
  // Learner video testimonials for this course. Paste YouTube links here, e.g.
  // { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }.
  // Empty list = the section shows "coming soon" placeholders.
  videos: CourseVideo[];
}

const IGNORED_TOPICS = new Set(["MACHINE LEARNING-AI", "MERN STACK DEVELOPMENT"]);

const topicsOf = (index: number): string[] => {
  const seen = new Set<string>();
  return NewData.projects[index].content
    .map((t) => t.trim())
    .filter((t) => t && !IGNORED_TOPICS.has(t) && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase()));
};

// Split topics into roadmap phases, as evenly as possible.
const phases = (titles: string[], topics: string[]) => {
  const size = Math.ceil(topics.length / titles.length);
  return titles
    .map((title, i) => ({
      week: i === titles.length - 1 ? `Week ${i + 1}+` : `Week ${i + 1}`,
      title,
      topics: topics.slice(i * size, (i + 1) * size),
    }))
    .filter((p) => p.topics.length > 0);
};

// FAQs shown on every course page. `points` renders the answer as bullets;
// `answer` is the same text as plain string (used for SEO structured data).
const COMMON_FAQS: { question: string; answer: string; points?: string[] }[] = [
  {
    question: "Who can join this Summer Training?",
    answer:
      "Any student pursuing a technical degree is eligible to join this summer training. Open for 1st, 2nd, 3rd, and Final Year students. Eligible Domains: B.Tech, BCA, MCA, B.Sc. IT, and B.E.",
    points: [
      "Any student pursuing a technical degree is eligible to join this summer training.",
      "Open for 1st, 2nd, 3rd, and Final Year students.",
      "Eligible Domains: B.Tech, BCA, MCA, B.Sc. IT, and B.E.",
    ],
  },
  {
    question: "Will I get a certificate to enhance my resume?",
    answer:
      "Earn Not One, But Two Certificates to Flaunt Your New Skills! Gain a competitive edge with two prestigious certifications that validate your skills, enhance your credibility, and sets you apart.",
  },
  {
    question: "What is the duration and when does the training start?",
    answer: "45/60/90 Days Duration. May/June/July Training Starts.",
  },
  {
    question: "Is the training online or offline?",
    answer:
      "Both Online and Offline modes are available. However, we would love to have you join us Offline for a more interactive and hands-on learning experience!",
  },
  {
    question: "Who conducts this training?",
    answer:
      "LinuxWorld Informatics Pvt. Ltd. is a leading IT training and consulting organization with 20+ years of experience in delivering industry-aligned technical training for engineering and computer science students.",
  },
  {
    question: "Who will be your mentor?",
    answer: "Learn directly from an Industry Expert with 6+ years of experience and get insights beyond just theory!",
  },
  {
    question: "What if I don't know anything about this technology?",
    answer:
      "No worries! No prior knowledge is needed. We'll help you start from zero and build your skills step by step.",
  },
  {
    question: "Will I get real-world project experience?",
    answer:
      "Absolutely! You'll work on industry-relevant projects that you can showcase in your resume and interviews.",
  },
];

const faqs = (_name: string) => [
  ...COMMON_FAQS,
  {
    question: "Do I get to showcase my project?",
    answer:
      "Yes. Best projects are showcased on JAZBAA 4.0, a platform where industry experts and investors review student work.",
  },
];

interface Spec {
  dataIndex?: number; // index in data.ts (omit for courses not in data.ts, then set topics + pricing)
  topics?: string[];
  pricing?: { price: string; originalPrice: string; paymentLink: string };
  slug: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  image: string;
  phaseTitles: string[];
  whatYouBuild: { title: string; description: string }[];
  outcomes: string[];
  brochure: string;
  videos: CourseVideo[];
}

const make = (s: Spec): ProjectPage => {
  const source =
    s.dataIndex !== undefined
      ? NewData.projects[s.dataIndex]
      : { price: s.pricing!.price, originalPrice: s.pricing!.originalPrice, registerLink: s.pricing!.paymentLink };
  const topics = s.dataIndex !== undefined ? topicsOf(s.dataIndex) : s.topics ?? [];
  return {
    slug: s.slug,
    shortTitle: s.shortTitle,
    seoTitle: s.seoTitle,
    seoDescription: s.seoDescription,
    keywords: s.keywords,
    badge: s.badge,
    headline: s.headline,
    headlineAccent: s.headlineAccent,
    subheadline: s.subheadline,
    image: { src: s.image, alt: `${s.shortTitle} summer internship 2027` },
    duration: "45/60/90 Days",
    mode: "Live + Hands-on Labs",
    price: source.price.trim(),
    originalPrice: source.originalPrice.trim(),
    paymentLink: source.registerLink.trim(),
    brochurePdfUrl: s.brochure, // Dummy - replace with real brochure PDF
    stats: [
      { value: "100%", label: "Practical Learning" },
      { value: "6/8", label: "Weeks Live Project" },
      { value: `${topics.length}+`, label: "Core Topics" },
      { value: "1", label: "Industry Certificate" },
    ],
    tech: topics.slice(0, 12),
    whatYouBuild: s.whatYouBuild,
    curriculum: phases(s.phaseTitles, topics),
    outcomes: [...s.outcomes, "Get Industry Recognised Training Certificate", "Get Internship (Project) Certificate"],
    faqs: faqs(s.shortTitle),
    videos: s.videos,
  };
};

const brochure = (name: string) => `https://example.com/brochures/${name}-brochure.pdf`;

// ---- Shared LinuxWorld brochure content (identical in the GenAI and Cloud brochures) ----

const LW_STATS = [
  { value: "6/8 Weeks", label: "Duration" },
  { value: "Real - Live", label: "Projects" },
  { value: "May | June | July", label: "Training Starts" },
  { value: "NO", label: "Pre-requisite required" },
  { value: "Internship", label: "Certificate" },
];

const LW_BENEFITS = [
  "No Prior Knowledge Required",
  "Get Industry Recognised Training Certificate",
  "100% Placement Assistance",
  "Duration : 45/60/90 Days",
  "Get Internship (Project) Certificate",
  "Live Q&A sessions",
  "Project driven approach",
  "Interview Preparation",
];

const LW_FAQS = COMMON_FAQS;

// Turns [title, [point, point, point]] rows into project cards.
const brochureProjects = (rows: [string, string[], string?][]) =>
  rows.map(([title, points, label]) => ({ title, description: points.join(" "), points, label }));

// Turns [title, topics, outcome] rows into "Module N" entries. A topic ending in ":"
// is a sub-heading inside the module (as printed in the brochure).
// projectsAfter: { moduleNumber: [projectNumbers] } places projects after that module.
const brochureModules = (rows: [string, string[], string][], projectsAfter: Record<number, number[]>) =>
  rows.map(([title, topics, outcome], i) => ({
    week: `Module ${i + 1}`,
    title,
    topics,
    outcome,
    projectsAfter: projectsAfter[i + 1],
  }));

const allPages: ProjectPage[] = [
  make({
    dataIndex: 0,
    slug: "data-science-machine-learning-ai-summer-internship",
    shortTitle: "Data Science with Machine Learning & AI",
    seoTitle: "Data Science with Machine Learning & AI Summer Internship 2027 | Live AI Project & Certificate",
    seoDescription:
      "Learn Python, deep learning, NLP and computer vision by building a live AI project in a 4-6 week machine learning summer internship 2027. Industry mentors and certificate.",
    keywords: ["machine learning summer internship 2027", "AI internship for engineering students", "deep learning NLP computer vision training", "python machine learning course"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Train Real Models on a",
    headlineAccent: "Live Machine Learning Project",
    subheadline:
      "Master Python, data science and deep learning, then turn raw data into a working AI product with industry mentors.",
    image: "/assets/Projects/MLAI.png",
    phaseTitles: ["Python & Data Science Basics", "Classical Machine Learning", "Deep Learning, NLP & Vision", "Evaluation & Capstone"],
    whatYouBuild: [
      { title: "Data Pipelines", description: "Clean, preprocess and engineer features from messy real-world data." },
      { title: "Supervised & Unsupervised Models", description: "Classification and clustering with proper validation." },
      { title: "Deep Learning Models", description: "CNNs and neural networks for vision and language tasks." },
      { title: "Capstone AI Project", description: "A tuned, evaluated model packaged as a demo-ready product." },
    ],
    outcomes: [
      "Build and evaluate machine learning models from scratch",
      "Apply deep learning to images and text",
      "Tune and validate models the way industry teams do",
      "Showcase an AI project on your resume and GitHub",
    ],
    // YouTube learner videos for this course, e.g. { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }
    videos: [],
    brochure: brochure("machine-learning-ai"),
  }),
  // Cloud Computing (AWS + Azure)
  // Source of truth: LinuxWorld "Summer Industrial Training on CLOUD COMPUTING" brochure.
  // Keep wording exactly as printed. Price and payment link are unchanged (data.ts index 1).
  {
    slug: "aws-cloud-computing-summer-internship",
    shortTitle: "AWS Cloud Computing",
    seoTitle: "Cloud Computing Summer Industrial Training | AWS & Azure | LinuxWorld",
    seoDescription:
      "Summer Industrial Training on Cloud Computing by LinuxWorld Informatics Pvt. Ltd. Master the Concepts of Cloud Computing with AWS and Microsoft Azure. 6/8 Weeks Duration, Real - Live Projects, NO Pre-requisite required.",
    keywords: [
      "Cloud Computing summer training",
      "Summer Industrial Training on Cloud Computing",
      "AWS summer internship",
      "Microsoft Azure training",
      "LinuxWorld Informatics",
    ],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Industrial Training on",
    headlineAccent: "Cloud Computing",
    subheadline: "Master the Concepts of Cloud Computing",
    image: { src: "/assets/Projects/AWS.png", alt: "Summer Industrial Training on Cloud Computing" },
    duration: "45/60/90 Days",
    mode: "Online & Offline Available",
    price: NewData.projects[1].price.trim(),
    originalPrice: NewData.projects[1].originalPrice.trim(),
    paymentLink: NewData.projects[1].registerLink.trim(),
    brochurePdfUrl: brochure("cloud-computing"), // Dummy - replace with real brochure PDF
    stats: LW_STATS,
    tech: [
      "AWS",
      "Microsoft Azure",
      "GCP",
      "Amazon EC2",
      "Amazon S3",
      "IAM",
      "VPC",
      "EBS",
      "EFS",
      "Load Balancer",
      "Auto Scaling",
      "AWS Lambda",
      "API Gateway",
      "Amazon RDS",
      "DynamoDB",
      "CloudWatch",
      "CloudTrail",
      "AWS CloudFormation",
      "Python",
      "Boto3",
    ],
    // Mini Projects 1-3 sit between modules (as in the brochure); Capstone Projects 1-5 follow Module 19.
    whatYouBuild: brochureProjects([
      ["Static Website Hosting", ["Design static website hosting using S3", "Understand object storage and accessibility", "Focus on cost-efficient hosting model"], "Mini Project 1"],
      ["Secure Access Design", ["Design IAM-based access control system", "Apply least privilege principle", "Define role-based access"], "Mini Project 2"],
      ["Custom VPC Design", ["Design secure network architecture", "Create subnet segmentation", "Define routing and access control"], "Mini Project 3"],
      ["Scalable Web App Architecture (AWS)", ["Design scalable and highly available system", "Integrate EC2, S3, Load Balancer, Auto Scaling", "Implement monitoring with CloudWatch"], "Capstone Project 1"],
      ["Secure Cloud Infrastructure Design (AWS)", ["Design secure architecture using IAM and VPC", "Implement logging and auditing with CloudTrail", "Apply encryption and security controls"], "Capstone Project 2"],
      ["Multi-Tier Application Architecture", ["Design 3-tier architecture (Web, App, Database)", "Use EC2 and RDS", "Implement scalability and isolation"], "Capstone Project 3"],
      ["Cloud Automation using Python (Boto3)", ["Design automation workflows", "Manage AWS resources programmatically", "Automate operations and backups"], "Capstone Project 4"],
      ["Microsoft Azure Application Architecture", ["Design application deployment on Azure", "Use Azure VM, Storage, Networking", "Implement monitoring using Azure tools"], "Capstone Project 5"],
    ]),
    curriculum: brochureModules(
      [
        ["Fundamentals of Cloud Computing", ["Evolution of IT Infrastructure: Traditional vs Cloud", "Characteristics: On-demand, Elasticity, Scalability", "Cloud Service Models: IaaS, PaaS, SaaS", "Deployment Models: Public, Private, Hybrid, Multi-Cloud", "High Availability, Fault Tolerance, Disaster Recovery", "Benefits and Challenges of Cloud Computing"], "Students will understand the core concepts of cloud computing, including service models, deployment models, and how cloud infrastructure differs from traditional IT systems."],
        ["Cloud Ecosystem & Providers", ["Overview of AWS, Azure, GCP", "Market Trends and Industry Adoption", "Service Comparison Across Providers", "Vendor Lock-in and Multi-Cloud Strategies", "Real-world Cloud Use Cases"], "Students will gain knowledge of major cloud platforms like AWS and Azure, their services, and how organizations choose cloud providers based on requirements."],
        ["AWS Global Infrastructure & Architecture", ["AWS Regions, Availability Zones, Edge Locations", "Global Network Design and Content Delivery", "Shared Responsibility Model", "Resource Organization and Tagging", "Billing Concepts and Cost Awareness"], "Students will understand how AWS global infrastructure is designed, including regions, availability zones, and how applications are distributed for high availability."],
        ["Compute Services (Amazon EC2)", ["Virtual Machines and Cloud Compute Concepts", "EC2 Architecture and Components", "Instance Types and Workload Mapping", "AMI (Machine Images)", "Pricing Models (On-Demand, Reserved, Spot)", "Elastic Scaling Concepts"], "Students will understand how virtual machines work in the cloud and how compute resources are provisioned, scaled, and optimized."],
        ["Identity & Access Management (IAM)", ["IAM Users, Groups, Roles", "Policies and Permission Models", "Role-Based Access Control (RBAC)", "Multi-Factor Authentication (MFA)", "Identity Federation Concepts", "Security Best Practices"], "Students will understand how access control and security are managed in the cloud using users, roles, and permission policies."],
        ["Cloud Storage Services", ["Object, Block, and File Storage Concepts", "Amazon S3 Architecture", "Storage Classes and Lifecycle Policies", "Data Durability and Availability", "EBS vs EFS vs S3 Comparison", "Backup and Archival Strategies"], "Students will understand different storage types in cloud environments and how data is stored, managed, and protected."],
        ["Networking in Cloud (VPC)", ["VPC Architecture and Components", "Subnetting and IP Addressing", "Public vs Private Subnets", "Internet Gateway and NAT Concepts", "Route Tables and Traffic Flow", "Security Groups vs NACL"], "Students will understand how networking works in the cloud, including virtual networks, subnets, routing, and secure communication."],
        ["Load Balancing & Auto Scaling", ["Load Balancing Concepts", "Types: Application and Network Load Balancer", "Traffic Distribution Strategies", "Auto Scaling Concepts and Policies", "Designing Highly Available Systems"], "Students will understand how applications handle traffic efficiently and scale automatically to ensure high availability and performance."],
        ["Serverless Computing", ["Serverless Architecture Concepts", "Event-driven Computing", "AWS Lambda Overview", "API Gateway Concepts", "Microservices Architecture"], "Students will understand event-driven architectures and how applications can run without managing servers."],
        ["Database Services", ["Relational vs NoSQL Databases", "Amazon RDS Concepts", "Backup, Replication, and Scaling", "DynamoDB Overview", "Database Selection Strategies"], "Students will understand different database types and how cloud databases are designed for scalability, availability, and performance."],
        ["Monitoring, Logging & Observability", ["CloudWatch Concepts", "Metrics, Logs, and Alerts", "CloudTrail for Auditing", "Observability in Distributed Systems"], "Students will understand how cloud systems are monitored, how logs are analyzed, and how issues are detected and resolved."],
        ["Automation & Infrastructure Management", ["Infrastructure as Code (IaC) Concepts", "AWS CloudFormation Overview", "Automation in Cloud Environments", "Resource Provisioning Strategies"], "Students will understand how cloud resources are automated and managed using infrastructure as code concepts."],
        ["Python for Cloud Automation (Boto3)", ["Introduction to Python in Cloud", "Boto3 (AWS SDK) Overview", "Cloud APIs and SDK Concepts", "Authentication using IAM", "Resource Automation Concepts:", "EC2 lifecycle management using scripts", "S3 bucket operations automation", "IAM user and role automation", "Backup and snapshot automation", "Industry Use Cases:", "Infrastructure automation", "Scheduled cloud operations", "DevOps scripting workflows"], "Students will understand how Python is used to automate cloud operations and manage resources programmatically using AWS SDK."],
        ["Cloud Security & Compliance", ["Security Challenges in Cloud", "Data Encryption (At Rest & In Transit)", "IAM Security Best Practices", "Compliance Standards Overview", "Risk Management"], "Students will understand security best practices, data protection techniques, and compliance requirements in cloud environments."],
        ["Cost Management & Optimization", ["Cloud Pricing Models", "Budgeting and Cost Allocation", "Cost Optimization Strategies", "Avoiding Cost Overruns"], "Students will understand cloud pricing models and how to optimize costs while maintaining performance and efficiency."],
        ["Microsoft Azure Fundamentals", ["Azure Architecture Overview", "Azure Resource Manager", "Azure Virtual Machines", "Azure Storage (Blob, Disk, File)", "Azure Virtual Network", "Azure Identity & Access Management", "Azure Monitoring Concepts"], "Students will understand the basics of Microsoft Azure services and how cloud solutions are designed on the Azure platform."],
        ["Cloud Architecture Design Principles", ["Well-Architected Framework", "Designing Scalable Systems", "High Availability and Fault Tolerance", "Performance Optimization", "Cost-efficient Architecture"], "Students will understand how to design scalable, reliable, and cost-effective cloud architectures using industry best practices."],
        ["Industry Use Cases & Case Studies", ["Cloud in E-commerce", "Cloud in Banking Systems", "SaaS Application Architectures", "Real-world Architecture Analysis"], "Students will understand how cloud computing is applied in real-world industries and how solutions are designed for different domains."],
        ["Emerging Trends in Cloud", ["Multi-Cloud Strategies", "Edge Computing", "AI/ML Integration with Cloud", "Future of Cloud Technologies"], "Students will gain awareness of modern cloud trends such as AI integration, edge computing, and future advancements."],
      ],
      // Mini Project 1 after Module 4, Mini Project 2 after Module 5, Mini Project 3 after Module 7,
      // Capstone Projects 1-5 after Module 19.
      { 4: [1], 5: [2], 7: [3], 19: [4, 5, 6, 7, 8] }
    ),
    outcomes: LW_BENEFITS,
    faqs: LW_FAQS,
    // YouTube learner videos for this course, e.g. { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }
    videos: [],
  },
  make({
    dataIndex: 2,
    slug: "python-programming-summer-internship",
    shortTitle: "Python Programming",
    seoTitle: "Python Programming Summer Internship 2027 | Live Project & Certificate",
    seoDescription:
      "Learn Python from scratch, from data structures and OOP to multi-threading and sockets, with a live project in a 4-6 week python summer internship 2027, with certificate.",
    keywords: ["python summer internship 2027", "python programming training for students", "python OOP multithreading course", "learn python with live project"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Master Python and Build a",
    headlineAccent: "Real-World Python Project",
    subheadline:
      "Start from zero and finish with strong Python fundamentals, clean code habits and a project you can show in interviews.",
    image: "/assets/Projects/Python.png",
    phaseTitles: ["Python Basics", "Data Structures & Logic", "Files, Modules & Errors", "OOP, Threads & Capstone"],
    whatYouBuild: [
      { title: "Command-Line Tools", description: "Automate everyday tasks with scripts and file handling." },
      { title: "Data Processing Programs", description: "Use data structures and regular expressions effectively." },
      { title: "Object-Oriented Applications", description: "Design reusable classes, modules and packages." },
      { title: "Capstone Python Project", description: "A complete project with threading and socket programming." },
    ],
    outcomes: [
      "Write clean, reusable Python code",
      "Handle files, errors and modules like a professional",
      "Apply object-oriented design in projects",
      "Get ready for data science, web and automation roles",
    ],
    // YouTube learner videos for this course, e.g. { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }
    videos: [],
    brochure: brochure("python-programming"),
  }),
  make({
    dataIndex: 4,
    slug: "mern-stack-web-development-summer-internship",
    shortTitle: "MERN Full Stack Web Development",
    seoTitle: "MERN Full Stack Web Development Summer Internship 2027 | Live Project & Certificate",
    seoDescription:
      "Build a production-grade full stack app with MongoDB, Express, React and Node.js in a 4-6 week MERN stack summer internship 2027. Live project and certificate.",
    keywords: ["MERN stack summer internship 2027", "full stack web development internship", "React Node.js summer training", "MongoDB Express React Node course"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Build & Ship a Real",
    headlineAccent: "MERN Stack Product",
    subheadline:
      "Go from HTML to a deployed full stack application with React, Node.js, Express and MongoDB, guided by industry mentors.",
    image: "/assets/Projects/MERN.png",
    phaseTitles: ["Web Foundations", "Modern JavaScript & React", "Backend with Node & Express", "Database, Integration & Capstone"],
    whatYouBuild: [
      { title: "Responsive React Frontend", description: "Component-driven UI with hooks and routing." },
      { title: "REST API with Node & Express", description: "Structured APIs with validation and error handling." },
      { title: "MongoDB Data Layer", description: "Schema design and queries for real application data." },
      { title: "Deployed Capstone Project", description: "Authentication, CRUD and deployment of a product-style app." },
    ],
    outcomes: [
      "Design and build full stack applications end to end",
      "Create and consume REST APIs confidently",
      "Use Git and GitHub like a professional team",
      "Present a deployable project in interviews",
    ],
    // YouTube learner videos for this course, e.g. { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }
    videos: [],
    brochure: brochure("mern-stack"),
  }),
  // Mastering GenAI : Prompt Engineering to AI Agents
  // Source of truth: LinuxWorld brochure PDF. Keep wording exactly as printed.
  // Price and payment link are unchanged (data.ts index 5).
  {
    slug: "generative-ai-machine-learning-summer-internship",
    shortTitle: "Mastering GenAI : Prompt Engineering to AI Agents",
    seoTitle: "Mastering GenAI : Prompt Engineering to AI Agents | Summer Industrial Training",
    seoDescription:
      "Summer Industrial Training on Mastering GenAI : Prompt Engineering to AI Agents by LinuxWorld Informatics Pvt. Ltd. 6/8 Weeks Duration, Real - Live Projects, NO Pre-requisite required.",
    keywords: [
      "Mastering GenAI",
      "Prompt Engineering to AI Agents",
      "Summer Industrial Training",
      "Generative AI summer training",
      "LinuxWorld Informatics",
    ],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Mastering GenAI :",
    headlineAccent: "Prompt Engineering to AI Agents",
    subheadline: "Master the Concepts of Generative AI",
    image: {
      src: "/assets/Projects/GenAIML.png",
      alt: "Mastering GenAI : Prompt Engineering to AI Agents",
    },
    duration: "45/60/90 Days",
    mode: "Online & Offline Available",
    price: NewData.projects[5].price.trim(),
    originalPrice: NewData.projects[5].originalPrice.trim(),
    paymentLink: NewData.projects[5].registerLink.trim(),
    brochurePdfUrl: brochure("mastering-genai"), // Dummy - replace with real brochure PDF
    stats: LW_STATS,
    tech: [
      "LLMs",
      "GPT",
      "Claude",
      "Gemini",
      "ChatGPT",
      "Prompt Engineering",
      "Context Engineering",
      "Multimodal AI",
      "REST",
      "JSON",
      "OpenAI API",
      "LangChain",
      "Agentic AI",
    ],
    whatYouBuild: [
      ["AI Resume & Cover Letter Generator", ["Generating tailored resumes based on job roles", "Creating personalized cover letters using prompts", "Optimizing content for ATS & recruiter visibility"]],
      ["Business Idea Generator AI", ["Generating startup ideas with AI", "Including problem, solution & target audience", "Providing basic market validation insights"]],
      ["AI Study Assistant", ["Converting notes into summaries & flashcards", "Generating quizzes for self-assessment", "Simplifying complex topics using AI"]],
      ["Prompt-Based Coding Assistant", ["Generating code using structured prompts", "Debugging and optimising existing code", "Understanding code logic step-by-step"]],
      ["AI Email Automation System", ["Generating professional emails (HR, sales, support)", "Automating replies based on context", "Maintaining tone & personalization"]],
      ["AI Content Creation Platform", ["Generating blogs, captions & ad copies", "Creating SEO-optimized content", "Automating multi-format content creation"]],
      ["AI Chatbot for Business", ["Building chatbot for FAQs & support", "Handling user queries intelligently", "Improving response accuracy using prompts"]],
      ["AI Code Assistant Tool", ["Assisting in writing and debugging code", "Generating documentation automatically", "Improving developer productivity"]],
      ["AI Social Media Automation Tool", ["Generating daily social media posts", "Creating captions & hashtags", "Automating content planning"]],
      ["AI Image Prompt Generator", ["Generating prompts for image tools", "Creating high-quality visuals using AI", "Optimizing prompts for better output"]],
      ["Personal AI Assistant", ["Managing tasks, reminders & schedules", "Providing daily planning suggestions", "Automating routine activities"]],
      ["AI Research Agent", ["Collecting and summarizing information", "Generating structured research reports", "Providing insights from multiple sources"]],
      ["AI Job Search Agent", ["Finding relevant job opportunities", "Customizing resumes & applications", "Automating job application workflow"]],
      ["AI Business Automation Agent", ["Automating emails, reports & workflows", "Generating business insights", "Reducing manual effort using AI"]],
      ["Multi-Step AI Decision Agent", ["Analyzing input data step-by-step", "Providing decision-based outputs", "Supporting basic business or personal decisions"]],
    ].map(([title, points]) => ({
      title: title as string,
      description: (points as string[]).join(" "),
      points: points as string[],
    })),
    curriculum: (
      [
        ["Foundations of AI & LLMs", ["AI, ML, Deep Learning overview", "What are LLMs (GPT, Claude, Gemini)", "Tokens, temperature, top-p", "How LLMs generate responses"], "Learners will understand how AI models think and respond."],
        ["Prompt Engineering Fundamentals", ["What is prompting", "Zero-shot, One-shot, Few-shot", "Prompt anatomy (instruction, context, examples, output)"], "Learners will create structured and effective prompts."],
        ["Prompt Patterns & Frameworks", ["Role-based prompting", "Instruction-based prompting", "Output formatting (JSON, tables, structured text)", "Reusable prompt templates"], "Learners will design reusable and scalable prompts."],
        ["Advanced Prompting Techniques", ["Chain of Thought (CoT)", "Step-by-step reasoning", "Prompt chaining", "Multi-turn conversations"], "Learners will handle complex problem-solving using prompts."],
        ["Prompt Optimization & Debugging", ["Identifying bad prompts", "Reducing hallucination", "Prompt testing & iteration", "Improving accuracy & consistency"], "Learners will refine prompts for reliable outputs."],
        ["Context Engineering", ["Context window management", "Long prompt handling", "Memory simulation", "Context injection techniques"], "Learners will control AI responses using context effectively."],
        ["Prompt Use Cases", ["Content generation", "Resume & email automation", "Business workflows", "Coding assistance"], "Learners will apply prompts in real-world scenarios."],
        ["Prompt Automation & Productivity", ["Prompt libraries", "Prompt workflows", "Using AI for daily productivity", "Prompt chaining for automation"], "Learners will automate tasks using prompt systems."],
        ["Generative AI Ecosystem", ["Overview of GenAI tools (ChatGPT, Gemini, Claude)", "Model capabilities comparison", "Choosing the right AI tool"], "Learners will select appropriate tools for different tasks."],
        ["AI for Content & Marketing", ["Blog writing", "Social media content", "Ad copy & SEO content", "Content personalization"], "Learners will create production-level content using AI."],
        ["AI for Developers", ["Code generation", "Debugging with AI", "Documentation generation", "Code optimization"], "Learners will improve development productivity using AI."],
        ["Multimodal AI (Text + Image + Video)", ["Image generation basics", "Prompting for images", "Intro to video generation", "Use cases"], "Learners will work with multimodal AI tools."],
        ["Introduction to APIs", ["API fundamentals", "REST concepts", "JSON handling"], "Learners will understand how AI integrates with applications."],
        ["OpenAI API & Integration", ["API setup & keys", "Sending prompts via API", "Handling responses", "Error handling"], "Learners will build AI-powered applications using APIs."],
        ["Building AI Applications", ["AI chatbots", "UI + AI integration", "Use case-based applications"], "Learners will build functional AI applications."],
        ["AI Automation & Workflows", ["Workflow design", "Automation pipelines", "Business use cases (HR, marketing, support)"], "Learners will automate real-world processes using AI."],
        ["Introduction to Agentic AI", ["What is Agentic AI", "Agents vs chatbots", "Autonomous decision-making"], "Learners will understand how AI agents work."],
        ["AI Agent Components", ["Tools, memory, reasoning", "Task execution", "Planning basics"], "Learners will understand core agent architecture."],
        ["Building Basic AI Agents", ["Intro to LangChain / frameworks", "Creating simple agents", "Task automation"], "Learners will build beginner-level AI agents."],
      ] as [string, string[], string][]
    ).map(([title, topics, outcome], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      // Projects shown after a module. Key = module number, value = project numbers.
      // Edit this map to match the brochure page order.
      projectsAfter: ({ 4: [1, 2, 3, 4], 8: [5, 6], 12: [7, 8, 9, 10], 16: [11], 19: [12, 13, 14, 15] } as Record<number, number[]>)[i + 1],
    })),
    outcomes: LW_BENEFITS,
    faqs: LW_FAQS,
    // GenAI learner testimonial videos (name and college as provided).
    videos: [
      // College was missing in the list provided (the column repeated the name), so none is shown.
      { youtubeUrl: "https://www.youtube.com/shorts/S-Rl46SCs6k", name: "Sankalp S Pathak" },
      { youtubeUrl: "https://www.youtube.com/shorts/MqlApeYvLAo", name: "Avi Maanju", college: "Arya College Of Engineering & IT" },
      { youtubeUrl: "https://www.youtube.com/shorts/S6ftj86CsBo", name: "Ananya Singhal", college: "JECRC Foundation" },
      { youtubeUrl: "https://www.youtube.com/shorts/dPZwZj_SLEA", name: "Kanakaboina Ankith Raj", college: "Swami Vivekananda Institute of Technology" },
      { youtubeUrl: "https://www.youtube.com/watch?v=BqLkGoFYZnY", name: "Palak Narang", college: "Model Institute of Engineering & Technology" },
      { youtubeUrl: "https://www.youtube.com/shorts/BZrcdaf01J0", name: "Muskan Mehta", college: "The Technological Institute of Textile and Sciences" },
      // This video is currently PRIVATE on YouTube, so it cannot play on the site.
      // Uncomment once it is set to Public or Unlisted.
      // { youtubeUrl: "https://www.youtube.com/shorts/w00RMkRp1Oc", name: "Venaya Mulani", college: "LNMIIT" },
    ],  },
  // ---- Courses without a brochure/data.ts entry yet. Starter content: replace with final brochure copy. ----
  // TODO: set the real price and Razorpay payment link (these use the standard price and the application form).
  make({
    slug: "data-analytics-visualization-summer-internship",
    shortTitle: "Data Analytics & Visualization",
    seoTitle: "Data Analytics & Visualization Summer Internship 2027 | Live Project & Certificate",
    seoDescription:
      "Learn data analytics: analyze data, create insights and build dashboards with Excel, SQL, Python and Power BI in a 4-6 week summer internship 2027 with live projects and certificate.",
    keywords: ["data analytics summer internship 2027", "data visualization training", "Power BI SQL Python course", "data analyst internship for students"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Turn Raw Data into Decisions with",
    headlineAccent: "Data Analytics & Visualization",
    subheadline: "Learn Data Analytics | Analyze data, create insights, and make data-driven decisions.",
    image: "/assets/Projects/FullStackML.png", // TODO: replace with a Data Analytics image
    topics: ["Excel for Analytics", "SQL & Databases", "Python for Data Analysis", "NumPy & Pandas", "Data Cleaning & Preparation", "Exploratory Data Analysis", "Statistics for Analytics", "Data Visualization with Matplotlib & Seaborn", "Power BI Dashboards", "Storytelling with Data", "Business Case Studies", "Capstone Analytics Project"],
    pricing: { price: "5,500", originalPrice: "8,000", paymentLink: "/application-form" },
    phaseTitles: ["Excel & SQL Foundations", "Python for Data Analysis", "Visualization & Dashboards", "Business Analytics & Capstone"],
    whatYouBuild: [
      { title: "Data Cleaning Pipelines", description: "Prepare messy real-world datasets for analysis." },
      { title: "Exploratory Analysis Reports", description: "Find patterns and insights with statistics and charts." },
      { title: "Interactive Dashboards", description: "Build business dashboards in Power BI." },
      { title: "Capstone Analytics Project", description: "Answer a real business question end to end." },
    ],
    outcomes: [
      "Clean, analyze and visualize data with SQL, Python and Power BI",
      "Turn data into insights for business decisions",
      "Build a dashboard portfolio for interviews",
      "Prepare for data analyst roles",
    ],
    videos: [],
    brochure: brochure("data-analytics"),
  }),
  make({
    slug: "linux-system-administration-summer-internship",
    shortTitle: "LINUX System Administration",
    seoTitle: "Linux System Administration Summer Internship 2027 | Hands-on Labs & Certificate",
    seoDescription:
      "Become a Linux expert: learn Linux administration, file management, permissions and real-time server handling with hands-on labs in a 4-6 week summer internship 2027.",
    keywords: ["linux summer internship 2027", "linux system administration training", "linux server administration course", "RHCSA style training for students"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Run Real Servers with",
    headlineAccent: "Linux System Administration",
    subheadline: "Become a Linux Expert | Learn Linux Administration, file management, permissions & real-time server handling with hands-on labs.",
    image: "/assets/TechStackLogo/linux7.png", // TODO: replace with a Linux image
    topics: ["Linux Fundamentals & Installation", "Linux Commands & Shell", "File System & File Management", "Users, Groups & Permissions", "Package Management", "Process & Service Management", "Disk, Partitions & LVM", "Networking & SSH", "Shell Scripting", "Web, FTP & DNS Servers", "Firewall & SELinux Basics", "Job Scheduling & Logs"],
    pricing: { price: "5,500", originalPrice: "8,000", paymentLink: "/application-form" },
    phaseTitles: ["Linux Basics & Commands", "Users, Permissions & Storage", "Networking & Services", "Scripting, Security & Capstone"],
    whatYouBuild: [
      { title: "Managed Linux Server", description: "Install, configure and secure a Linux server." },
      { title: "User & Permission Setup", description: "Control access with users, groups and permissions." },
      { title: "Automation Scripts", description: "Automate admin tasks with shell scripting." },
      { title: "Capstone Server Project", description: "Host and manage web services on Linux." },
    ],
    outcomes: [
      "Administer Linux servers with confidence",
      "Manage users, files, storage and services",
      "Automate routine tasks with shell scripts",
      "Prepare for DevOps, cloud and sysadmin roles",
    ],
    videos: [],
    brochure: brochure("linux-system-administration"),
  }),
  make({
    slug: "ethical-hacking-cyber-security-summer-internship",
    shortTitle: "Ethical Hacking / Cyber Security",
    seoTitle: "Ethical Hacking & Cyber Security Summer Internship 2027 | Hands-on Labs & Certificate",
    seoDescription:
      "Become an ethical hacker: identify vulnerabilities, secure systems and protect networks with hands-on labs in a 4-6 week cyber security summer internship 2027.",
    keywords: ["ethical hacking summer internship 2027", "cyber security training for students", "penetration testing course", "network security internship"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Find and Fix Vulnerabilities with",
    headlineAccent: "Ethical Hacking / Cyber Security",
    subheadline: "Become an Ethical Hacker | Learn to identify vulnerabilities, secure systems, and protect networks with hands-on labs.",
    image: "/assets/Projects/CloudFullStack.png", // TODO: replace with a Cyber Security image
    topics: ["Cyber Security Fundamentals", "Networking Essentials", "Linux for Security", "Footprinting & Reconnaissance", "Scanning & Enumeration", "Vulnerability Assessment", "System Hacking & Privilege Escalation", "Web Application Security (OWASP Top 10)", "Wireless & Network Attacks", "Malware & Social Engineering Basics", "Cryptography Basics", "Incident Response & Reporting"],
    pricing: { price: "5,500", originalPrice: "8,000", paymentLink: "/application-form" },
    phaseTitles: ["Security & Networking Foundations", "Recon, Scanning & Vulnerabilities", "Attacks & Web Security", "Defense, Reporting & Capstone"],
    whatYouBuild: [
      { title: "Security Lab Setup", description: "A safe, isolated environment for practising attacks." },
      { title: "Vulnerability Assessment Report", description: "Scan systems and document findings." },
      { title: "Web App Penetration Test", description: "Test an application against the OWASP Top 10." },
      { title: "Capstone Security Project", description: "Find, exploit (in a lab) and fix real vulnerabilities." },
    ],
    outcomes: [
      "Identify and assess vulnerabilities ethically",
      "Secure systems and protect networks",
      "Write professional security reports",
      "Prepare for cyber security roles and certifications",
    ],
    videos: [],
    brochure: brochure("ethical-hacking-cyber-security"),
  }),
];

// Order shown in the navbar and used everywhere. These are the 8 courses offered.
const COURSE_ORDER = [
  "generative-ai-machine-learning-summer-internship",
  "mern-stack-web-development-summer-internship",
  "data-science-machine-learning-ai-summer-internship",
  "data-analytics-visualization-summer-internship",
  "linux-system-administration-summer-internship",
  "python-programming-summer-internship",
  "aws-cloud-computing-summer-internship",
  "ethical-hacking-cyber-security-summer-internship",
];

export const projectPages: ProjectPage[] = COURSE_ORDER.map((slug) => {
  const page = allPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing course page for slug: ${slug}`);
  return page;
});
export const getProjectPage = (slug: string) =>
  projectPages.find((p) => p.slug === slug);
