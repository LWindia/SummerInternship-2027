// Content for each course landing page. The URL of every page is `/${slug}`.
// Courses with an official PDF brochure (/brocher) take their curriculum, projects and
// tools from ./brochureCourses.ts (built with fromBrochure) or inline brochure rows
// (Cloud Computing, Mastering GenAI). Prices and payment links come from ./data.ts.
// Java Programming has no brochure yet and still uses starter content.

import { NewData } from "./data";
import type { CourseVideo } from "./CourseVideoTestimonials";
import { BROCHURES, type BrochureCourse } from "./brochureCourses";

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
  // ---- Optional sections, filled for courses built from an official PDF brochure ----
  about?: string[]; // "About the internship" paragraphs
  audience?: string[]; // "Who should join" points
  targetRole?: string; // role named in the brochure, e.g. "Data Analyst"
  roadmap?: { title: string; steps: string[] };
  brochureSource?: { pdf: string; pages: number }; // file in /brocher the content came from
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
    // Hero chips, stats, outcomes and FAQs follow the approved GenAI template.
    mode: "Online & Offline Available",
    price: source.price.trim(),
    originalPrice: source.originalPrice.trim(),
    paymentLink: source.registerLink.trim(),
    brochurePdfUrl: s.brochure, // Dummy - replace with real brochure PDF
    stats: LW_STATS,
    tech: topics.slice(0, 12),
    whatYouBuild: s.whatYouBuild,
    curriculum: phases(s.phaseTitles, topics),
    outcomes: LW_BENEFITS,
    faqs: COMMON_FAQS,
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

// ---- Courses built from an official PDF brochure (content in ./brochureCourses.ts) ----

// Price, original price and payment link from data.ts (the live Razorpay configuration).
const pricingFrom = (dataIndex: number) => ({
  price: NewData.projects[dataIndex].price.trim(),
  originalPrice: NewData.projects[dataIndex].originalPrice.trim(),
  paymentLink: NewData.projects[dataIndex].registerLink.trim(),
});

// Courses that have no data.ts entry yet.
// TODO: set the real price and Razorpay payment link for these courses.
const PENDING_PRICING = { price: "5,500", originalPrice: "8,000", paymentLink: "/application-form" };

const isCapstone = (label: string) => /capstone/i.test(label);

// Course-specific FAQs for brochure courses, answered only from the page's own
// curriculum, tools and projects (which come from the brochure).
const brochureFaqs = (p: ProjectPage) => {
  const minis = p.whatYouBuild.filter((x) => !isCapstone(x.label ?? ""));
  const capstones = p.whatYouBuild.filter((x) => isCapstone(x.label ?? ""));
  const projectText = [
    minis.length ? `${minis.length} mini ${minis.length === 1 ? "project" : "projects"} built alongside the modules` : "",
    capstones.length
      ? `${capstones.length} capstone ${capstones.length === 1 ? "project" : "projects"}: ${capstones.map((x) => x.title).join("; ")}`
      : "",
  ]
    .filter(Boolean)
    .join(", and ");
  return [
    {
      question: `What will I learn in the ${p.shortTitle} summer internship?`,
      answer: `The curriculum has ${p.curriculum.length} modules: ${p.curriculum.map((m) => m.title).join(", ")}.`,
      points: p.curriculum.map((m, i) => `Module ${i + 1}: ${m.title}`),
    },
    {
      question: `Which tools and technologies are covered in ${p.shortTitle}?`,
      answer: `${p.tech.join(", ")}.`,
    },
    {
      question: `Which projects will I build in ${p.shortTitle}?`,
      answer: `You work on ${projectText}.`,
    },
  ];
};

// Brochure courses: shared FAQs first, then the course-specific ones.
const withCourseFaqs = (p: ProjectPage): ProjectPage =>
  p.brochureSource ? { ...p, faqs: [...COMMON_FAQS, ...brochureFaqs(p)] } : p;

interface BrochureSpec {
  brochure: BrochureCourse;
  slug: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headlineAccent: string;
  image: { src: string; alt: string };
  about: string[];
  pricing: { price: string; originalPrice: string; paymentLink: string };
  videos?: CourseVideo[];
}

const fromBrochure = (s: BrochureSpec): ProjectPage => {
  const b = s.brochure;
  return {
    slug: s.slug,
    shortTitle: s.shortTitle,
    seoTitle: s.seoTitle,
    seoDescription: s.seoDescription,
    keywords: s.keywords,
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Industrial Training on",
    headlineAccent: s.headlineAccent,
    subheadline: b.tagline,
    image: s.image,
    duration: "45/60/90 Days",
    mode: "Online & Offline Available",
    ...s.pricing,
    brochurePdfUrl: b.url,
    stats: LW_STATS,
    tech: b.tech,
    whatYouBuild: b.projects.map(([title, points, label]) => ({
      title,
      description: points.join(" "),
      points: points.length ? points : undefined,
      label,
    })),
    curriculum: brochureModules(b.modules, b.projectsAfter),
    outcomes: LW_BENEFITS,
    faqs: COMMON_FAQS, // course-specific FAQs are added by withCourseFaqs()
    videos: s.videos ?? [],
    about: s.about,
    audience: [...(COMMON_FAQS[0].points ?? []), "No prior knowledge required. Training starts from the basics."],
    targetRole: b.targetRole || undefined,
    roadmap: b.roadmap,
    brochureSource: { pdf: b.pdf, pages: b.pages },
  };
};

const CDN = "https://res.cloudinary.com/ykzebbhr/image/upload";

// Cloud Computing keeps its curriculum inline below (verified identical to the brochure).
const BROCHURE_CLOUD = { pdf: "Cloud Computing.pdf", pages: 20, url: "/brochures/cloud-computing.pdf" };

const allPages: ProjectPage[] = [
  // Data Science with Machine Learning & AI. Source: brocher/Data Science with Machine Learning & AI.pdf
  fromBrochure({
    brochure: BROCHURES.ds,
    slug: "data-science-machine-learning-ai-summer-internship",
    shortTitle: "Data Science with Machine Learning & AI",
    seoTitle: "Data Science with Machine Learning & AI Summer Internship 2027 | LinuxWorld",
    seoDescription:
      "Data Science and AI Internship 2027 by LinuxWorld: Python, NumPy, Pandas, EDA, statistics, supervised and unsupervised ML and AI concepts across 10 modules with 15 projects.",
    keywords: [
      "Data Science and AI Internship 2027",
      "Machine Learning Summer Internship 2027",
      "LinuxWorld Summer Internship 2027",
      "Summer Internship for Engineering Students",
      "Python NumPy Pandas machine learning training",
    ],
    headlineAccent: "Data Science with Machine Learning & AI",
    image: { src: `${CDN}/v1796896197/Data_Science_ML.png`, alt: "Data Science with Machine Learning & AI Summer Internship 2027 by LinuxWorld" },
    about: [
      "Data Science, Machine Learning and AI help companies predict customer churn, forecast demand, segment customers and recommend products. The work follows one lifecycle: frame the business problem, prepare the data, analyse it, build a model and turn the result into a decision.",
      "This internship covers that lifecycle in 10 modules: Python for data science, NumPy and Pandas, exploratory data analysis, statistics, machine learning fundamentals, supervised and unsupervised learning, core AI concepts such as NLP, computer vision and deep learning, and model deployment with ethics and best practices. You complete a project after every module and five capstone projects, including churn prediction, demand forecasting and a recommendation system.",
    ],
    pricing: pricingFrom(0),
  }),
  // Cloud Computing (AWS + Azure)
  // Source of truth: LinuxWorld "Summer Industrial Training on CLOUD COMPUTING" brochure.
  // Keep wording exactly as printed. Price and payment link are unchanged (data.ts index 1).
  {
    slug: "aws-cloud-computing-summer-internship",
    shortTitle: "AWS Cloud Computing",
    seoTitle: "Cloud Computing Summer Internship 2027 | AWS & Azure Training | LinuxWorld",
    seoDescription:
      "Cloud Computing Summer Internship 2027 by LinuxWorld: AWS EC2, IAM, S3, VPC, serverless, RDS, CloudWatch, Boto3 automation and Microsoft Azure across 19 modules with 8 projects.",
    keywords: [
      "Cloud Computing Summer Internship 2027",
      "Summer Industrial Training on Cloud Computing",
      "AWS summer internship 2027",
      "Microsoft Azure training",
      "LinuxWorld Summer Internship 2027",
    ],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Industrial Training on",
    headlineAccent: "Cloud Computing",
    subheadline: "Master the Concepts of Cloud Computing",
    image: { src: "/assets/Projects/AWS.png", alt: "Cloud Computing Summer Internship 2027 by LinuxWorld" },
    duration: "45/60/90 Days",
    mode: "Online & Offline Available",
    price: NewData.projects[1].price.trim(),
    originalPrice: NewData.projects[1].originalPrice.trim(),
    paymentLink: NewData.projects[1].registerLink.trim(),
    brochurePdfUrl: BROCHURE_CLOUD.url,
    stats: LW_STATS,
    tech: [
      "AWS",
      "Microsoft Azure",
      "GCP",
      "Amazon EC2",
      "AMI",
      "IAM",
      "MFA",
      "RBAC",
      "Amazon S3",
      "EBS",
      "EFS",
      "VPC",
      "Internet Gateway",
      "NAT",
      "Security Groups",
      "NACL",
      "Load Balancer",
      "Auto Scaling",
      "AWS Lambda",
      "API Gateway",
      "Amazon RDS",
      "DynamoDB",
      "CloudWatch",
      "CloudTrail",
      "Infrastructure as Code",
      "AWS CloudFormation",
      "Python",
      "Boto3",
      "Azure Resource Manager",
      "Azure Virtual Machines",
      "Azure Storage",
      "Azure Virtual Network",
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
    about: [
      "Cloud computing lets companies run applications on infrastructure from providers such as AWS and Microsoft Azure instead of their own data centres, and scale it up or down on demand.",
      "This internship covers 19 modules, from cloud fundamentals and AWS global infrastructure to EC2, IAM, storage, VPC networking, load balancing and auto scaling, serverless computing, databases, monitoring, infrastructure as code, Python automation with Boto3, security and compliance, cost management, Microsoft Azure fundamentals, architecture design principles, industry case studies and emerging trends. You build 3 mini projects alongside the modules and 5 capstone architectures on AWS and Azure.",
    ],
    audience: [...(COMMON_FAQS[0].points ?? []), "No prior knowledge required. Training starts from the basics."],
    brochureSource: { pdf: BROCHURE_CLOUD.pdf, pages: BROCHURE_CLOUD.pages },
  },
  // Python Programming. Source: brocher/Python Programming.pdf
  fromBrochure({
    brochure: BROCHURES.python,
    slug: "python-programming-summer-internship",
    shortTitle: "Python Programming",
    seoTitle: "Python Programming Internship 2027 | Summer Industrial Training | LinuxWorld",
    seoDescription:
      "Python Programming Internship 2027 by LinuxWorld: data types, control flow, data structures, functions, files, exceptions, OOP and automation in 14 modules with 8 mini projects and a capstone.",
    keywords: [
      "Python Programming Internship 2027",
      "Python summer training for students",
      "LinuxWorld Summer Internship 2027",
      "Technical Internship for College Students",
      "Python OOP and automation course",
    ],
    headlineAccent: "Python Programming",
    image: { src: `${CDN}/v1796896196/Python.png`, alt: "Python Programming Summer Internship 2027 by LinuxWorld" },
    about: [
      "Python is used for automation, web development, data science and AI. Its simple syntax makes it a common first programming language for engineering students, and a strong base for almost every other technology track.",
      "Across 14 modules you learn Python from installation to object-oriented programming: data types, operators, control flow, strings, lists, tuples, dictionaries and sets, functions, file handling, exception handling, modules and libraries, OOP, automation with the OS module, and sending emails, WhatsApp messages and SMS from Python. You build 8 mini projects and finish with a CLI-based Student Management System as the capstone project.",
    ],
    pricing: pricingFrom(2),
  }),
  // MERN - Full Stack Web Development. Source: brocher/MERN - Full Stack Web Development.pdf
  fromBrochure({
    brochure: BROCHURES.mern,
    slug: "mern-stack-web-development-summer-internship",
    shortTitle: "MERN Full Stack Web Development",
    seoTitle: "MERN Stack Internship 2027 | Full Stack Web Development Training | LinuxWorld",
    seoDescription:
      "MERN Stack Internship 2027 by LinuxWorld: HTML5, CSS3, JavaScript ES6+, Git, Node.js, Express.js REST APIs, MongoDB, authentication and deployment in 10 modules with 15 projects.",
    keywords: [
      "MERN Stack Internship 2027",
      "Full Stack Web Development Summer Internship 2027",
      "LinuxWorld Summer Internship 2027",
      "Summer Internship for Engineering Students",
      "Node.js Express MongoDB training",
    ],
    headlineAccent: "MERN - Full Stack Web Development",
    image: { src: `${CDN}/v1796896196/MERN.png`, alt: "MERN Full Stack Web Development Summer Internship 2027 by LinuxWorld" },
    about: [
      "A full stack developer builds both sides of a web application: the pages people use in the browser, and the server, APIs and database behind them. Understanding the whole request-response flow is what lets you build and ship a complete product on your own.",
      "This internship covers 10 modules: how the internet and web applications work, HTML5, CSS3 and responsive design, JavaScript fundamentals and modern ES6+, Git and GitHub, backend development with Node.js, REST APIs with Express.js, MongoDB, and authentication, deployment and best practices. Every module ends with a hands-on project, and five capstone projects include a portfolio website, a CRUD management system, an e-commerce or booking application and an admin dashboard.",
    ],
    pricing: pricingFrom(4),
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
      { youtubeUrl: "https://www.youtube.com/shorts/S-Rl46SCs6k", name: "Sankalp S Pathak", college: "JECRC Foundation" },
      { youtubeUrl: "https://www.youtube.com/shorts/MqlApeYvLAo", name: "Avi Maanju", college: "Arya College Of Engineering & IT" },
      { youtubeUrl: "https://www.youtube.com/shorts/S6ftj86CsBo", name: "Ananya Singhal", college: "JECRC Foundation" },
      { youtubeUrl: "https://www.youtube.com/shorts/dPZwZj_SLEA", name: "Kanakaboina Ankith Raj", college: "Swami Vivekananda Institute of Technology" },
      { youtubeUrl: "https://www.youtube.com/watch?v=BqLkGoFYZnY", name: "Palak Narang", college: "Model Institute of Engineering & Technology" },
      { youtubeUrl: "https://www.youtube.com/shorts/BZrcdaf01J0", name: "Muskan Mehta", college: "The Technological Institute of Textile and Sciences" },
      // This video is currently PRIVATE on YouTube, so it cannot play on the site.
      // Uncomment once it is set to Public or Unlisted.
      // { youtubeUrl: "https://www.youtube.com/shorts/w00RMkRp1Oc", name: "Venaya Mulani", college: "LNMIIT" },
    ],  },
  // ---- Java Programming: no official brochure yet. Starter content: replace with final brochure copy. ----
  // TODO: set the real price and Razorpay payment link (these use the standard price and the application form).
  make({
    slug: "java-programming-summer-internship",
    shortTitle: "Java Programming",
    seoTitle: "Java Programming Summer Internship 2027 | Live Project & Certificate",
    seoDescription:
      "Become a Java developer: learn Core Java, OOP, collections, JDBC and build real-world applications with hands-on projects in a summer internship 2027 with certificate.",
    keywords: ["java summer internship 2027", "java programming training for students", "core java OOP course", "java developer internship"],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Industrial Training on",
    headlineAccent: "Java Programming",
    subheadline: "Master the Concepts of Java Programming",
    image: "/assets/Projects/Python.png", // TODO: replace with a Java image
    topics: ["Java Fundamentals", "Data Types, Operators & Control Flow", "Methods & Arrays", "Object-Oriented Programming", "Inheritance & Polymorphism", "Exception Handling", "Collections Framework", "File I/O & Streams", "Multithreading", "JDBC & Databases", "Java 8+ Features (Lambdas & Streams)", "Capstone Java Project"],
    pricing: { price: "5,500", originalPrice: "8,000", paymentLink: "/application-form" },
    phaseTitles: ["Java Basics", "Object-Oriented Programming", "Collections, Threads & I/O", "JDBC & Capstone"],
    whatYouBuild: [
      { title: "Console Applications", description: "Solve real problems with clean, well-structured Java code." },
      { title: "OOP-Based Systems", description: "Design reusable classes, interfaces and packages." },
      { title: "Database-Connected App", description: "Store and fetch data with JDBC." },
      { title: "Capstone Java Project", description: "A complete application with collections, threads and file handling." },
    ],
    outcomes: [
      "Write clean, object-oriented Java code",
      "Use collections, exceptions and multithreading confidently",
      "Connect Java applications to databases",
      "Prepare for Java developer roles and interviews",
    ],
    videos: [],
    brochure: brochure("java-programming"),
  }),
  // Data Analytics & Visualization. Source: brocher/Data Analytics & Visualization.pdf
  fromBrochure({
    brochure: BROCHURES.da,
    slug: "data-analytics-visualization-summer-internship",
    shortTitle: "Data Analytics & Visualization",
    seoTitle: "Data Analytics Summer Internship 2027 | Excel, SQL, Python & Power BI | LinuxWorld",
    seoDescription:
      "Data Analytics Summer Internship 2027 by LinuxWorld: Excel, SQL, Python, data cleaning, EDA and dashboards in Power BI and Tableau across 10 modules with 15 hands-on projects.",
    keywords: [
      "Data Analytics Summer Internship 2027",
      "Data visualization training Power BI Tableau",
      "LinuxWorld Summer Internship 2027",
      "Summer Internship for Engineering Students",
      "Excel SQL Python analytics course",
    ],
    headlineAccent: "Data Analytics & Visualization",
    image: { src: `${CDN}/v1796896196/Data_Analytics.png`, alt: "Data Analytics & Visualization Summer Internship 2027 by LinuxWorld" },
    about: [
      "Data analytics turns raw business data into answers: what happened, why it happened, what is likely to happen next and what should be done. Retail, finance, healthcare, marketing and operations teams use it every day to make decisions.",
      "Over 10 modules you move from Excel basics and advanced Excel reporting to SQL, Python with NumPy and Pandas, data cleaning and preparation, exploratory data analysis, and dashboards in Power BI and Tableau, ending with business reporting and career readiness. Each module ends with a hands-on project, and five capstone projects cover sales performance, customer behaviour, marketing campaigns, operations KPIs and an industry-level analytics case.",
    ],
    pricing: PENDING_PRICING,
  }),
  // Linux Administration. Source: brocher/Linux Admin.pdf
  fromBrochure({
    brochure: BROCHURES.linux,
    slug: "linux-system-administration-summer-internship",
    shortTitle: "LINUX System Administration",
    seoTitle: "Linux Administration Internship 2027 | RHEL, Shell Scripting & Networking | LinuxWorld",
    seoDescription:
      "Linux Administration Internship 2027 by LinuxWorld: commands, processes, file system, users, permissions, shell scripting, storage and networking on RHEL in 15 modules with hands-on projects.",
    keywords: [
      "Linux Administration Internship 2027",
      "Linux system administration summer training",
      "LinuxWorld Summer Internship 2027",
      "Technical Internship for College Students",
      "RHEL shell scripting course",
    ],
    headlineAccent: "Linux Administration",
    image: { src: `${CDN}/v1796896197/Linux.png`, alt: "Linux Administration Summer Internship 2027 by LinuxWorld" },
    about: [
      "Linux runs most servers, cloud platforms and DevOps pipelines, so system administrators, cloud engineers and DevOps engineers all need to work confidently on the Linux command line.",
      "In 15 modules you set up a lab on Oracle VirtualBox and learn Linux fundamentals, basic commands, process and service management, the Linux file system, shell variables, text editors, input/output and pipes, archiving and backup, user and group management, permissions and security, shell scripting, storage and disk management, and networking. Mini projects are built along the way, and the course ends with a shell scripting capstone project.",
    ],
    pricing: PENDING_PRICING,
  }),
  // Cyber Security & Ethical Hacking. Source: brocher/Cyber Security & Ethical Hacking.pdf
  fromBrochure({
    brochure: BROCHURES.cyber,
    slug: "ethical-hacking-cyber-security-summer-internship",
    shortTitle: "Ethical Hacking / Cyber Security",
    seoTitle: "Cyber Security Internship 2027 | Ethical Hacking Summer Training | LinuxWorld",
    seoDescription:
      "Cyber Security Internship 2027 by LinuxWorld: Kali Linux, recon, Nmap, Metasploit, OWASP Top 10, Burp Suite, wireless, Active Directory and bug bounty across 25 modules with 15 projects.",
    keywords: [
      "Cyber Security Internship 2027",
      "Ethical Hacking Summer Internship 2027",
      "LinuxWorld Summer Internship 2027",
      "Summer Internship for Engineering Students",
      "Kali Linux Metasploit Burp Suite training",
    ],
    headlineAccent: "Ethical Hacking & Cyber Security",
    image: { src: `${CDN}/v1796896195/Ethical_hacking.png`, alt: "Ethical Hacking & Cyber Security Summer Internship 2027 by LinuxWorld" },
    about: [
      "Ethical hacking is the authorised practice of testing systems, networks and applications the way an attacker would, so the weaknesses can be fixed before they are misused. Security teams need people who understand both attack and defence.",
      "This internship follows that full cycle across 25 modules: lab setup and Linux essentials, reconnaissance, scanning and vulnerability analysis, system hacking, privilege escalation, web application hacking (OWASP Top 10), password, network and wireless attacks, Python for cybersecurity, payloads, Active Directory, bug bounty, anonymity, cloud and mobile security basics, malware analysis, blue-team defence, and CTF and reporting. Every technique is practised in a lab environment, with 12 mini projects and 3 capstone projects, including a full penetration test.",
    ],
    pricing: PENDING_PRICING,
  }),
  // Salesforce Administration. Source: brocher/Salesforce Administration.pdf
  fromBrochure({
    brochure: BROCHURES.sf,
    slug: "salesforce-administration-summer-internship",
    shortTitle: "Salesforce Administration",
    seoTitle: "Salesforce Internship 2027 | Salesforce Administration Summer Training | LinuxWorld",
    seoDescription:
      "Salesforce Internship 2027 by LinuxWorld: CRM, data modelling, security, automation, data management, reports, dashboards, Lightning, Sales and Service Cloud in 12 modules with 15 projects.",
    keywords: [
      "Salesforce Internship 2027",
      "Salesforce Administration summer training",
      "LinuxWorld Summer Internship 2027",
      "Technical Internship for College Students",
      "Salesforce admin CRM course",
    ],
    headlineAccent: "Salesforce Administration",
    image: { src: "/assets/Projects/Salesforce.jpg", alt: "Salesforce Administration Summer Internship 2027 by LinuxWorld" },
    about: [
      "Salesforce is a cloud-based CRM platform used by sales, service and marketing teams. A Salesforce administrator configures objects, security, automation, reports and dashboards so these teams can manage leads, customers and support cases without writing code.",
      "This internship covers 12 modules: Salesforce fundamentals, objects and data modelling, user management and security, automation with workflow rules, Process Builder and approval processes, data management, reports and dashboards, Chatter, Lightning components and UI customisation, Sales Cloud and Service Cloud, change sets and deployment, Salesforce Einstein analytics, and certification guidance. You complete a project after every module and three capstone projects: a lead-to-opportunity sales pipeline, a case management system and an analytics dashboard.",
    ],
    pricing: PENDING_PRICING,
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
  "java-programming-summer-internship",
  "aws-cloud-computing-summer-internship",
  "ethical-hacking-cyber-security-summer-internship",
  // Hidden for now (page, menus, search and sitemap). Uncomment to show again;
  // also re-enable its card in coursesData.ts and its option in ApplicationForm.tsx.
  // "salesforce-administration-summer-internship",
];

export const projectPages: ProjectPage[] = COURSE_ORDER.map((slug) => {
  const page = allPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing course page for slug: ${slug}`);
  return withCourseFaqs(page);
});
export const getProjectPage = (slug: string) =>
  projectPages.find((p) => p.slug === slug);
