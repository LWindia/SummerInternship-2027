// Content for each course landing page. The URL of every page is `/${slug}`.
// Courses with an official PDF brochure (/brocher) take their curriculum, projects and
// tools from ./brochureCourses.ts (built with fromBrochure) or inline brochure rows
// (Cloud Computing, Mastering GenAI). Prices and payment links come from ./data.ts.
// Java Programming has no brochure yet and still uses starter content.

import { NewData } from "./data";
import type { CourseVideo } from "./CourseVideoTestimonials";
import { BROCHURES, type BrochureCourse } from "./brochureCourses";
import type { CareerExplorerData } from "./careerExplorerTypes";
import {
  DS_CAREER_EXPLORER,
  DS_INTRO,
  DS_MODULES,
  DS_PROJECTS,
  DS_PROJECTS_AFTER,
  DS_TAGLINE,
  DS_TECH,
} from "./dataScience2027";
import {
  LINUX_CAREER_EXPLORER,
  LINUX_INTRO,
  LINUX_MODULES,
  LINUX_PROJECTS,
  LINUX_PROJECTS_AFTER,
  LINUX_TAGLINE,
  LINUX_TECH,
} from "./linux2027";
import {
  MERN_CAREER_EXPLORER,
  MERN_INTRO,
  MERN_MODULES,
  MERN_PROJECTS,
  MERN_PROJECTS_AFTER,
  MERN_TAGLINE,
  MERN_TECH,
  MERN_VIDEOS,
} from "./mern2027";
import {
  PYTHON_CAREER_EXPLORER,
  PYTHON_INTRO,
  PYTHON_MODULES,
  PYTHON_PROJECTS,
  PYTHON_PROJECTS_AFTER,
  PYTHON_TAGLINE,
  PYTHON_TECH,
  PYTHON_VIDEOS,
} from "./python2027";
import {
  GENAI_CAREER_EXPLORER,
  GENAI_MODULES,
  GENAI_PROJECTS,
  GENAI_PROJECTS_AFTER,
  GENAI_TAGLINE,
  GENAI_TECH,
} from "./genai2027";
import {
  MLOPS_CAREER_EXPLORER,
  MLOPS_INTRO,
  MLOPS_MODULES,
  MLOPS_PROJECTS,
  MLOPS_PROJECTS_AFTER,
  MLOPS_TAGLINE,
  MLOPS_TECH,
  MLOPS_VIDEOS,
} from "./mlops2027";
import {
  DEVOPS_CAREER_EXPLORER,
  DEVOPS_INTRO,
  DEVOPS_MODULES,
  DEVOPS_PROJECTS,
  DEVOPS_PROJECTS_AFTER,
  DEVOPS_TAGLINE,
  DEVOPS_TECH,
  DEVOPS_VIDEOS,
} from "./devops2027";
import { COURSE_NAMES } from "./courseNames";
import { AWS_CAREER_EXPLORER, CYBER_CAREER_EXPLORER, DA_CAREER_EXPLORER, JAVA_CAREER_EXPLORER } from "./careerExplorers";
import {
  AIWEB_CAREER_EXPLORER,
  AIWEB_FAQS,
  AIWEB_INTRO,
  AIWEB_MODULES,
  AIWEB_PROJECTS,
  AIWEB_PROJECTS_AFTER,
  AIWEB_TAGLINE,
  AIWEB_TECH,
} from "./aiweb2027";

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
  brochurePdfUrl: string; // "" = no PDF yet (brochure shared by a counsellor)
  stats: { value: string; label: string }[];
  tech: string[];
  // points: optional bullet list, shown instead of description when present
  // label: optional card label, e.g. "Mini Project 1" (default "Project 01")
  // tag: optional highlight pill, e.g. "Summer 2027 Capstone Project"
  // intro: optional paragraph above the points; a point ending in ":" is a sub-heading
  // tech: optional "Technologies" line
  whatYouBuild: { title: string; description: string; points?: string[]; label?: string; tag?: string; intro?: string; tech?: string[] }[];
  // outcome: optional "Learning Outcome" line, shown only when present
  // projectsAfter: optional project numbers (1-based, from whatYouBuild) shown right
  // after this module. If any module sets it, the page uses the large
  // "modules + projects in between" curriculum layout instead of the roadmap.
  // tag: optional highlight pill on the module, e.g. "New in Summer 2027"
  curriculum: { week: string; title: string; topics: string[]; outcome?: string; projectsAfter?: number[]; tag?: string }[];
  curriculumTag?: string; // pill above the Course Content heading, e.g. "2027 Updated Curriculum"
  // Career Opportunities section below the course content. Use `careerExplorer` (the
  // interactive explorer; modules/projects are numbers from this page's curriculum and
  // project list). `careers` is the simple role-list fallback for courses without
  // explorer data yet.
  careerExplorer?: CareerExplorerData;
  careers?: string[];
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
  extraFaqs?: { question: string; answer: string; points?: string[] }[]; // appended after the course-specific FAQs
  navTitle?: string; // full official course name, shown in the navbar, breadcrumb and hero title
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
    brochurePdfUrl: s.brochure,
    stats: LW_STATS,
    tech: topics.slice(0, 12),
    whatYouBuild: s.whatYouBuild,
    curriculum: phases(s.phaseTitles, topics),
    outcomes: LW_BENEFITS,
    faqs: COMMON_FAQS,
    videos: s.videos,
  };
};

// No official PDF yet: "" makes the Download Brochure form collect the student's
// details so a counsellor can share the brochure (never a dummy link in production).
// When the PDF arrives, put it in public/brochures and use "/brochures/<file>.pdf".
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const brochure = (_name: string) => "";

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

export const isCapstone = (p: { label?: string; tag?: string }) => /capstone|major/i.test(`${p.label ?? ""} ${p.tag ?? ""}`);

// Course-specific FAQs for brochure courses, answered only from the page's own
// curriculum, tools and projects (which come from the brochure).
const brochureFaqs = (p: ProjectPage) => {
  const minis = p.whatYouBuild.filter((x) => !isCapstone(x));
  const capstones = p.whatYouBuild.filter((x) => isCapstone(x));
  const smallWord = p.whatYouBuild.some((x) => /minor/i.test(x.label ?? "")) ? "minor" : "mini";
  const bigWord = capstones.every((x) => /major/i.test(x.label ?? "")) ? "major" : "capstone";
  const projectText = [
    minis.length ? `${minis.length} ${smallWord} ${minis.length === 1 ? "project" : "projects"} built alongside the modules` : "",
    capstones.length
      ? `${capstones.length} ${bigWord} ${capstones.length === 1 ? "project" : "projects"}: ${capstones.map((x) => x.title).join("; ")}`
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
  p.brochureSource ? { ...p, faqs: [...COMMON_FAQS, ...brochureFaqs(p), ...(p.extraFaqs ?? [])] } : p;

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
// Courses without a brochure PDF yet: fromBrochure() only needs the (empty) shell.
const NO_BROCHURE: BrochureCourse = {
  pdf: "",
  pages: 0,
  url: "",
  title: "",
  tagline: "",
  targetRole: "",
  tech: [],
  modules: [],
  projects: [],
  projectsAfter: {},
};
const BROCHURE_CLOUD = { pdf: "Cloud Computing.pdf", pages: 20, url: "/brochures/cloud-computing.pdf" };

const allPages: ProjectPage[] = [
  // Data Science with Machine Learning & Artificial Intelligence: Summer 2027 curriculum
  // (content in ./dataScience2027.ts). The PDF in /brocher is the previous 10-module
  // version and only supplies the download link until a new PDF is available.
  {
    ...fromBrochure({
      brochure: BROCHURES.ds,
      slug: "data-science-machine-learning-ai-summer-internship",
      shortTitle: "Data Science with Machine Learning & AI",
      seoTitle: "Data Science with Machine Learning & AI Summer Internship 2027 | LinuxWorld",
      seoDescription:
        "Data Science and AI Internship 2027 by LinuxWorld: Python, Pandas, statistics, supervised and unsupervised ML, deep learning, CNN, computer vision, NLP, RNN and reinforcement learning across 12 modules with 6 minor projects and 1 major project.",
      keywords: [
        "Data Science and AI Internship 2027",
        "Machine Learning Summer Internship 2027",
        "Deep Learning and Computer Vision Internship 2027",
        "NLP and Reinforcement Learning Training",
        "LinuxWorld Summer Internship 2027",
        "Summer Internship for Engineering Students",
      ],
      headlineAccent: "Data Science with Machine Learning & AI",
      image: { src: `${CDN}/v1796896197/Data_Science_ML.png`, alt: "Data Science with Machine Learning & Artificial Intelligence Summer Internship 2027 by LinuxWorld" },
      about: [
        "Data Science with Machine Learning & Artificial Intelligence: " + DS_TAGLINE + ".",
        DS_INTRO,
      ],
      pricing: pricingFrom(0),
    }),
    subheadline: DS_TAGLINE,
    duration: "45/60 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: DS_TECH,
    whatYouBuild: DS_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: DS_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag,
      projectsAfter: DS_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: DS_CAREER_EXPLORER,
    roadmap: undefined,
    // Learner testimonial videos for this course. Himanshu Verma has two different videos.
    videos: [
      { youtubeUrl: "https://youtube.com/shorts/1NC4mbaMrPs", name: "Himanshu Verma", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/hWJPnNM55lo", name: "Divya Choudhary", college: "Sobhasaria Group of Institution, Sikar" },
      { youtubeUrl: "https://youtube.com/shorts/uBjopOFud-Y", name: "Neeraj", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/v96QeSMQpQM", name: "Nikhil Kumar", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/Ju2bKoqTIXM", name: "Piyush Lalwani", college: "Poornima University" },
      { youtubeUrl: "https://youtube.com/shorts/u9XQTVMZr4M", name: "Yash Choudhary", college: "Sobhasaria Group of Institution, Sikar" },
      { youtubeUrl: "https://youtube.com/shorts/OUzhWh0BlDY", name: "Sumit Panwar", college: "Sobhasaria Group of Institution, Sikar" },
      { youtubeUrl: "https://youtube.com/shorts/2jmkrV44S_E", name: "Devashish Nohal", college: "Sobhasaria Group of Institution, Sikar" },
      { youtubeUrl: "https://youtube.com/shorts/PbUOjSCZZyM", name: "Sunidhi Runthala", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/HIQ-XmZQXmM", name: "Raunak Jayalwal", college: "Sobhasaria Group of Institution, Sikar" },
      { youtubeUrl: "https://youtube.com/shorts/g7UJ3d3nY_8", name: "Sonu Jangir", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/VVbwDJyqt30", name: "Priyavartika Shekhawat", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/emeDKlSrNWU", name: "Devanshi Mann", college: "SKIT Jaipur" },
      { youtubeUrl: "https://youtube.com/shorts/mRobfOUUCNE", name: "Priya", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/prpIsB1iDFg", name: "Muskan Jangir", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/xS5OgPrI4kU", name: "Khushi Agrawal", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtu.be/8B2ULxvENp0", name: "Sakshi Agrawal", college: "BKBIET Pilani" },
      { youtubeUrl: "https://youtube.com/shorts/_BbsjqqA9gg", name: "Harshit Sharma", college: "Shekhawati college, sikar" },
      { youtubeUrl: "https://youtube.com/shorts/vRGF7-SKI8o", name: "Himanshu Verma", college: "BKBIET Pilani" },
    ],
  },
  // Cloud Computing: "AI-Native Cloud Engineering & Automation", Summer Industrial
  // Training 2027 (2027 Updated Curriculum, as supplied). Keep wording as printed.
  // Price and payment link are unchanged (data.ts index 1).
  {
    slug: "aws-cloud-computing-summer-internship",
    shortTitle: "AWS Cloud Computing",
    seoTitle: "AWS Cloud Computing Summer Internship 2027 | AI-Native Cloud Engineering & Automation | LinuxWorld",
    seoDescription:
      "AWS Cloud Computing Summer Internship 2027 by LinuxWorld: Linux, EC2, IAM, VPC, S3, RDS, serverless, Docker, ECS, Terraform, GitHub Actions, CloudOps and Amazon Bedrock across 12 modules with 5 minor projects and a capstone.",
    keywords: [
      "AWS Cloud Computing Summer Internship 2027",
      "AI-Native Cloud Engineering & Automation",
      "Summer Industrial Training on Cloud Computing",
      "AWS Terraform Docker training for students",
      "LinuxWorld Summer Internship 2027",
    ],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Industrial Training on",
    headlineAccent: "Cloud Computing",
    subheadline: "Master Cloud Infrastructure, Application Deployment, Cloud Automation, Security & CloudOps",
    image: { src: "/assets/Projects/AWS.png", alt: "AWS Cloud Computing Summer Internship 2027 by LinuxWorld" },
    duration: "45/60/90 Days",
    mode: "Online & Offline Available",
    price: NewData.projects[1].price.trim(),
    originalPrice: NewData.projects[1].originalPrice.trim(),
    paymentLink: NewData.projects[1].registerLink.trim(),
    brochurePdfUrl: BROCHURE_CLOUD.url,
    stats: LW_STATS,
    // "Technologies You Will Work With"
    tech: [
      "AWS",
      "Linux",
      "Docker",
      "Terraform",
      "Python",
      "Boto3",
      "Git",
      "GitHub Actions",
      "Amazon ECS",
      "Amazon RDS",
      "CloudWatch",
      "Amazon Bedrock",
    ],
    curriculumTag: "2027 Updated Curriculum",
    // Minor Projects follow Modules 2, 4, 6, 7 and 10; the capstone follows Module 12.
    whatYouBuild: [
      {
        label: "Minor Project 01",
        title: "CloudLaunch – Live Application Hosting Platform",
        points: [
          "Deploy a live web application on AWS",
          "Configure the Linux server environment",
          "Implement secure remote access",
          "Automate server initialization",
          "Troubleshoot application availability issues",
        ],
        tech: ["Linux", "Amazon EC2", "SSH", "User Data"],
      },
      {
        label: "Minor Project 02",
        title: "CloudVault – Secure Enterprise Network",
        points: [
          "Design a custom enterprise VPC",
          "Configure public and private subnets",
          "Implement controlled internet access",
          "Secure internal application servers",
          "Configure routing and network access policies",
        ],
        tech: ["AWS VPC", "IAM", "EC2", "Security Groups", "Route Tables"],
      },
      {
        label: "Minor Project 03",
        title: "ScaleX – High-Availability Application Platform",
        points: [
          "Deploy an application across multiple cloud servers",
          "Implement automated traffic distribution",
          "Configure dynamic infrastructure scaling",
          "Integrate a managed database",
          "Simulate server failures and automatic recovery",
        ],
        tech: ["EC2", "ELB", "Auto Scaling", "RDS", "CloudWatch"],
      },
      {
        label: "Minor Project 04",
        title: "EventFlow – Automated Cloud Document Processing System",
        points: [
          "Develop an automated document processing application",
          "Trigger backend operations on file upload",
          "Manage asynchronous processing tasks",
          "Send automated processing notifications",
          "Monitor the complete serverless workflow",
        ],
        tech: ["S3", "Lambda", "API Gateway", "SQS", "SNS"],
      },
      {
        label: "Minor Project 05",
        title: "CloudPilot – Automated Cloud Deployment System",
        points: [
          "Automate infrastructure provisioning using Terraform",
          "Manage application source code using GitHub",
          "Automate container image creation",
          "Publish container images to Amazon ECR",
          "Automatically deploy application updates on AWS",
        ],
        tech: ["Terraform", "GitHub Actions", "Docker", "Amazon ECR", "Amazon ECS"],
      },
      {
        label: "Major Industry Project",
        tag: "Summer 2027 Capstone Project",
        title: "ShopCloud – Enterprise E-Commerce Application Deployment on AWS",
        intro:
          "Deploy a complete e-commerce application on AWS using a secure, scalable and highly available cloud infrastructure inspired by real-world online shopping platforms.",
        points: [
          "Application Features:",
          "Customer registration and authentication",
          "Product catalog and search functionality",
          "Shopping cart management",
          "Order placement and tracking",
          "Product image management",
          "Admin and inventory management dashboard",
          "Automated order confirmation notifications",
          "Infrastructure Engineering:",
          "Design a secure multi-tier cloud architecture",
          "Configure custom VPC with public and private subnets",
          "Provision cloud infrastructure using Terraform",
          "Application Deployment:",
          "Containerize the e-commerce application using Docker",
          "Manage application images using Amazon ECR",
          "Deploy the application using Amazon ECS",
          "Automate application deployments using GitHub Actions",
          "Database & Storage Management:",
          "Manage application data using Amazon RDS",
          "Store product images using Amazon S3",
          "Configure global content delivery using Amazon CloudFront",
          "Implement database backups and recovery",
          "Scalability & Availability:",
          "Distribute application traffic using Application Load Balancer",
          "Configure automatic application scaling",
          "Implement application health checks",
          "Simulate infrastructure failures and recovery",
          "Cloud Automation:",
          "Automate order processing using Amazon SQS",
          "Implement event-driven operations using AWS Lambda",
          "Send order notifications using Amazon SNS",
          "CloudOps & Security:",
          "Configure production monitoring using CloudWatch",
          "Implement secure access using IAM roles",
          "Monitor application performance and infrastructure health",
          "Perform AI-assisted incident troubleshooting",
          "Analyze and optimize cloud infrastructure costs",
        ],
      },
    ].map((p) => ({ ...p, description: p.intro ?? p.points.filter((x) => !x.endsWith(":")).join(" ") })),
    curriculum: (
      [
        ["Cloud Computing & the Modern Technology Ecosystem", ["Understanding how modern IT companies operate on the cloud", "Evolution from traditional infrastructure to cloud computing", "Cloud service models: IaaS, PaaS and SaaS", "Public, private, hybrid and multi-cloud environments", "Understanding virtualization, elasticity and scalability", "Introduction to AWS, Microsoft Azure and Google Cloud", "Understanding global infrastructure, Regions and Availability Zones", "AWS Management Console and AWS CLI", "Cloud billing, budgets and resource management", "Understanding the responsibilities of a Cloud Engineer"], "You will learn how modern organizations utilize cloud technologies, how global cloud infrastructure operates and the fundamental skills required to begin your career in cloud engineering."],
        ["Linux Administration & Cloud Server Deployment", ["Essential Linux commands for Cloud Engineers", "Linux filesystem and permission management", "User, package and service management", "Managing processes and system logs", "Understanding virtual machines and Amazon EC2", "Instance types and workload selection", "Amazon Machine Images (AMI)", "Remote server management using SSH", "Automated server configuration using User Data", "Deploying web applications on cloud servers", "Troubleshooting Linux servers and application failures"], "You will learn how to launch, configure and manage Linux-based cloud servers, host live applications and troubleshoot common server-related problems."],
        ["Cloud Identity, Security & Access Management", ["Understanding the AWS Shared Responsibility Model", "IAM users, groups, roles and policies", "Identity-based and resource-based permissions", "Role-Based Access Control (RBAC)", "Principle of least privilege", "Multi-Factor Authentication (MFA)", "Temporary credentials using AWS STS", "Introduction to AWS IAM Identity Center", "Secure application authentication using IAM roles", "Managing secrets using AWS Secrets Manager", "Troubleshooting cloud access and permission issues"], "You will learn how to protect cloud infrastructure, manage identities and permissions, secure sensitive application information and implement enterprise access management practices."],
        ["Cloud Network Engineering & Connectivity", ["Networking fundamentals for Cloud Engineers", "IP addressing, CIDR and subnetting", "Designing Virtual Private Cloud (VPC) infrastructure", "Public and private subnet architecture", "Internet Gateway and NAT Gateway", "Route tables and network traffic management", "Security Groups and Network ACLs", "VPC Peering and VPC Endpoints", "DNS management using Amazon Route 53", "Understanding VPC Flow Logs", "Cloud networking and connectivity troubleshooting"], "You will learn how to design secure cloud networks, isolate application infrastructure, manage network communication and troubleshoot real-world connectivity issues."],
        ["Cloud Storage & Global Content Delivery", ["Understanding object, block and file storage", "Amazon S3 architecture and bucket management", "Storage classes and lifecycle automation", "S3 versioning, encryption and access control", "Amazon EBS volumes and snapshots", "Amazon EFS and shared file storage", "Cloud backup and data recovery", "Static website hosting using Amazon S3", "Global Content Delivery Network using Amazon CloudFront", "Secure S3 origin access using OAC", "Pre-signed URLs for secure file sharing", "Storage performance and cost optimization"], "You will learn how to securely store, manage and protect application data, automate storage management and deliver website content efficiently to users across the globe."],
        ["Scalable Applications & Cloud Database Engineering", ["Understanding multi-tier application architectures", "Application and Network Load Balancers", "Target groups and application health checks", "EC2 launch templates", "Auto Scaling Groups and scaling policies", "Designing highly available applications", "Relational vs NoSQL databases", "Amazon RDS architecture and deployment", "Database security and connectivity", "Multi-AZ deployments, backups and Read Replicas", "Amazon DynamoDB fundamentals", "Application failure simulation and recovery"], "You will learn how to build scalable cloud applications, distribute user traffic across multiple servers, integrate managed databases and design infrastructure capable of recovering from failures."],
        ["Serverless Computing & Event-Driven Applications", ["Introduction to serverless computing", "Understanding event-driven architecture", "Developing cloud functions using AWS Lambda", "Building REST APIs using Amazon API Gateway", "Asynchronous processing using Amazon SQS", "Automated notifications using Amazon SNS", "Event scheduling using Amazon EventBridge", "S3 event-triggered applications", "Integrating serverless services into business workflows", "Managing permissions for serverless applications", "Monitoring and debugging serverless applications"], "You will learn how to build backend APIs, automate business processes and develop event-driven applications without managing traditional cloud servers.", "2027 Enhanced"],
        ["Containerization & Cloud-Native Application Deployment", ["Introduction to cloud-native application architecture", "Virtual machines vs containers", "Docker architecture and fundamentals", "Working with Docker images and containers", "Creating Dockerfiles for applications", "Containerizing existing applications", "Container image management using Amazon ECR", "Deploying applications using Amazon ECS", "Serverless container deployment using AWS Fargate", "Container networking and scaling concepts", "Introduction to Kubernetes and Amazon EKS"], "You will learn how to package applications into containers, manage container images and deploy modern applications using cloud-based container orchestration services.", "New in Summer 2027"],
        ["Infrastructure as Code with Terraform", ["Introduction to Infrastructure as Code (IaC)", "Traditional infrastructure vs programmable infrastructure", "Terraform architecture and workflow", "Terraform providers and resources", "Variables, outputs and data sources", "Terraform state management", "Remote state using Amazon S3", "Automated provisioning of AWS infrastructure", "Creating reusable infrastructure configurations", "Infrastructure validation and change management", "Infrastructure cleanup and resource lifecycle management"], "You will learn how to create, modify and manage cloud infrastructure using code instead of manual configuration, enabling consistent, repeatable and automated infrastructure deployments.", "New in Summer 2027"],
        ["Cloud Automation & Continuous Deployment", ["Git fundamentals and version control", "GitHub repository management", "Python scripting for cloud automation", "Introduction to Boto3 and AWS SDK", "Programmatic cloud resource management", "Automating EC2 and S3 operations", "Automated backup and snapshot management", "Cloud resource inventory generation", "Introduction to CI/CD pipelines", "Automated application deployment using GitHub Actions", "Secure pipeline authentication using OIDC", "Application updates and rollback strategies"], "You will learn how to automate repetitive cloud operations using Python and develop CI/CD pipelines that automatically build and deploy applications whenever source code changes.", "New in Summer 2027"],
        ["CloudOps, Production Monitoring & Cost Optimization", ["Understanding real-world CloudOps responsibilities", "Infrastructure monitoring using Amazon CloudWatch", "Creating monitoring dashboards and automated alerts", "Application and infrastructure log management", "Log analysis using CloudWatch Logs Insights", "Cloud infrastructure auditing using CloudTrail", "Incident management and troubleshooting", "Root Cause Analysis (RCA)", "Security threat detection using Amazon GuardDuty", "Introduction to Cloud Financial Operations (FinOps)", "Cloud cost analysis using AWS Cost Explorer", "Identifying idle and underutilized cloud resources", "Resource rightsizing and cost optimization strategies"], "You will learn how to monitor production cloud infrastructure, investigate incidents, analyze application logs, identify security risks and optimize cloud infrastructure expenditure.", "New in Summer 2027"],
        ["AI for Cloud Engineers & Intelligent Cloud Operations", ["Understanding the role of AI in modern cloud engineering", "Introduction to Generative AI services on AWS", "Amazon Bedrock and foundation model fundamentals", "AI-assisted cloud infrastructure planning", "Generating and validating Terraform configurations using AI", "AI-assisted Linux and cloud troubleshooting", "Intelligent cloud log analysis", "AI-assisted incident investigation", "AI-powered cloud security and cost analysis", "Building automated cloud operations workflows", "Secure and responsible use of AI tools in cloud environments"], "You will learn how to use AI-powered tools to improve your productivity as a Cloud Engineer, accelerate infrastructure provisioning, troubleshoot production issues and automate everyday cloud operations.", "New in Summer 2027"],
      ] as [string, string[], string, string?][]
    ).map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag,
      projectsAfter: ({ 2: [1], 4: [2], 6: [3], 7: [4], 10: [5], 12: [6] } as Record<number, number[]>)[i + 1],
    })),
    careers: [
      "Cloud Engineer",
      "AWS Cloud Engineer",
      "CloudOps Engineer",
      "Cloud Support Engineer",
      "Cloud Infrastructure Engineer",
      "Cloud Automation Engineer",
      "Junior DevOps Engineer",
      "Junior Site Reliability Engineer",
      "Cloud Security Associate",
      "Cloud Technical Support Engineer",
    ],
    outcomes: LW_BENEFITS,
    faqs: LW_FAQS,
    // YouTube learner videos for this course, e.g. { youtubeUrl: "https://youtube.com/shorts/VIDEO_ID", name: "Learner Name", college: "College Name" }
    videos: [],
    about: [
      "AI-Native Cloud Engineering & Automation: master cloud infrastructure, application deployment, cloud automation, security and CloudOps.",
      "This internship covers 12 modules, from cloud computing fundamentals and Linux server deployment to IAM security, VPC networking, storage and content delivery, scalable applications and databases, serverless computing, containers with Docker and Amazon ECS, Infrastructure as Code with Terraform, automation and CI/CD with Python, Boto3 and GitHub Actions, CloudOps, monitoring and cost optimization, and AI for cloud engineers with Amazon Bedrock. You build 5 minor projects alongside the modules and finish with ShopCloud, an enterprise e-commerce deployment on AWS.",
    ],
    audience: [...(COMMON_FAQS[0].points ?? []), "No prior knowledge required. Training starts from the basics."],
    brochureSource: { pdf: BROCHURE_CLOUD.pdf, pages: BROCHURE_CLOUD.pages },
  },
  // Python Programming. Source: brocher/Python Programming.pdf
  {
    ...fromBrochure({
    brochure: BROCHURES.python,
    slug: "python-programming-summer-internship",
    shortTitle: "Python Programming",
    seoTitle: "Python Programming Internship 2027 | Fundamentals to Real-World Applications | LinuxWorld",
    seoDescription:
      "Python Programming Internship 2027 by LinuxWorld: logic, data structures, OOP, SQL and SQLite, API integration, automation and testing across 10 modules with 6 minor projects and 1 major project.",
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
      "Python Programming: " + PYTHON_TAGLINE + ".",
      PYTHON_INTRO,
    ],
    pricing: pricingFrom(2),
  }),
    subheadline: PYTHON_TAGLINE,
    duration: "45/60 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: PYTHON_TECH,
    whatYouBuild: PYTHON_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: PYTHON_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag,
      projectsAfter: PYTHON_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: PYTHON_CAREER_EXPLORER,
    roadmap: undefined,
    videos: PYTHON_VIDEOS,
  },
  // MERN - Full Stack Web Development. Source: brocher/MERN - Full Stack Web Development.pdf
  {
    ...fromBrochure({
    brochure: BROCHURES.mern,
    slug: "mern-stack-web-development-summer-internship",
    shortTitle: "MERN Full Stack Web Development",
    seoTitle: "MERN Full Stack Web Development Internship 2027 | React, Node, MongoDB | LinuxWorld",
    seoDescription:
      "MERN Stack Internship 2027 by LinuxWorld: HTML5, CSS3, Tailwind, JavaScript, Git, React.js, Node.js, Express.js REST APIs, MongoDB, JWT authentication and deployment across 10 modules with 5 minor projects and 1 major project.",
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
      "MERN – Full Stack Web Development: " + MERN_TAGLINE + ".",
      MERN_INTRO,
    ],
    pricing: pricingFrom(4),
  }),
    subheadline: MERN_TAGLINE,
    duration: "45/60 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: MERN_TECH,
    whatYouBuild: MERN_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: MERN_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag,
      projectsAfter: MERN_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: MERN_CAREER_EXPLORER,
    roadmap: undefined,
    videos: MERN_VIDEOS,
  },
  // AI Web Development: Summer 2027 curriculum (content in ./aiweb2027.ts), same page
  // structure as Data Science. No brochure PDF yet: the Download Brochure form collects the
  // student's details and a counsellor shares the brochure. TODO: real price and payment link.
  {
    ...fromBrochure({
      brochure: NO_BROCHURE,
      slug: "ai-web-development-summer-internship",
      shortTitle: "AI Web Development",
      seoTitle: "AI Web Development Summer Internship 2027 | Claude Code, Kiro, React & Supabase | LinuxWorld",
      seoDescription:
        "AI Web Development Internship 2027 by LinuxWorld: build websites and full stack applications with Claude Code and Kiro, React.js, Tailwind CSS, Supabase, LLM APIs, Razorpay and Vercel across 10 modules with 5 minor projects and 1 major project.",
      keywords: [
        "AI Web Development Internship 2027",
        "Claude Code and Kiro training",
        "AI-powered full stack development course",
        "React Supabase summer training",
        "LinuxWorld Summer Internship 2027",
        "Summer Internship for Engineering Students",
      ],
      headlineAccent: "AI Web Development – Build Modern Websites & Applications Using AI",
      image: { src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1798030266/ai_web_qgwjkb.jpg", alt: "AI Web Development Summer Internship 2027 by LinuxWorld" },
      about: [
        "AI Web Development: " + AIWEB_TAGLINE + ".",
        AIWEB_INTRO,
      ],
      pricing: PENDING_PRICING,
    }),
    subheadline: AIWEB_TAGLINE,
    duration: "45 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: AIWEB_TECH,
    whatYouBuild: AIWEB_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: AIWEB_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag: tag || undefined,
      projectsAfter: AIWEB_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: AIWEB_CAREER_EXPLORER,
    extraFaqs: AIWEB_FAQS,
    roadmap: undefined,
    // No learner videos supplied for this course yet.
    videos: [],
  },
  // Mastering GenAI : Prompt Engineering to AI Agents
  // Source of truth: LinuxWorld brochure PDF. Keep wording exactly as printed.
  // Price and payment link are unchanged (data.ts index 5).
  {
    slug: "generative-ai-machine-learning-summer-internship",
    shortTitle: "Mastering Generative AI",
    seoTitle: "Mastering Generative AI: Prompt Engineering, LLMs & RAG | Summer Training & Internship 2027 | LinuxWorld",
    seoDescription:
      "Mastering Generative AI Summer Training & Internship 2027 by LinuxWorld: prompt engineering, LLM APIs, open-source LLMs, vector databases, LangChain, RAG and multimodal AI across 10 modules with 5 minor projects and 1 major project (45 days, 67.5 hours).",
    keywords: [
      "Mastering Generative AI",
      "Prompt Engineering LLMs and RAG",
      "Generative AI Summer Internship 2027",
      "LangChain RAG training",
      "LinuxWorld Summer Internship 2027",
    ],
    badge: "100% Project based Summer Industrial Training 2027",
    headline: "Summer Training & Internship 2027:",
    headlineAccent: "Mastering Generative AI – Prompt Engineering, LLMs & RAG",
    subheadline: GENAI_TAGLINE,
    image: {
      src: "/assets/Projects/GenAIML.png",
      alt: "Mastering Generative AI: Prompt Engineering, LLMs & RAG",
    },
    duration: "45 Days",
    mode: "Online & Offline Available",
    price: NewData.projects[5].price.trim(),
    originalPrice: NewData.projects[5].originalPrice.trim(),
    paymentLink: NewData.projects[5].registerLink.trim(),
    brochurePdfUrl: brochure("mastering-genai"), // TODO: official GenAI brochure PDF
    stats: [
      { value: "45 Days", label: "Duration" },
      { value: "1.5 Hours", label: "Daily Duration" },
      { value: "67.5 Hours", label: "Total Training" },
      { value: "Beginner to Intermediate", label: "Level" },
      { value: "5 Minor + 1 Major", label: "Projects" },
    ],
    tech: GENAI_TECH,
    whatYouBuild: GENAI_PROJECTS.map((p) => ({ ...p, description: p.intro })),
    curriculum: GENAI_MODULES.map(([title, topics, outcome], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      projectsAfter: GENAI_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: GENAI_CAREER_EXPLORER,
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
  // Linux V10 System Administration: Summer 2027 curriculum (content in ./linux2027.ts),
  // same page structure as Data Science. The PDF in /brocher is the previous V9 version
  // and only supplies the download link until a new PDF is available.
  {
    ...fromBrochure({
      brochure: BROCHURES.linux,
      slug: "linux-system-administration-summer-internship",
      shortTitle: "LINUX System Administration",
      seoTitle: "Linux V10 System Administration Summer Internship 2027 | RHEL 10 | LinuxWorld",
      seoDescription:
        "Linux V10 System Administration Internship 2027 by LinuxWorld: RHEL 10, users and permissions, LVM storage, networking, Firewalld, SELinux, Apache, NFS, backup and troubleshooting across 14 modules with 6 minor projects and 1 major project.",
      keywords: [
        "Linux Administration Internship 2027",
        "Linux V10 System Administration",
        "RHEL 10 Summer Training 2027",
        "Firewalld SELinux LVM Training",
        "LinuxWorld Summer Internship 2027",
        "Summer Internship for Engineering Students",
      ],
      headlineAccent: "Linux V10 System Administration",
      image: { src: `${CDN}/v1796896197/Linux.png`, alt: "Linux V10 System Administration Summer Internship 2027 by LinuxWorld" },
      about: [
        "Linux V10 System Administration: " + LINUX_TAGLINE + ".",
        LINUX_INTRO,
      ],
      pricing: PENDING_PRICING,
    }),
    subheadline: LINUX_TAGLINE,
    duration: "45/60 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: LINUX_TECH,
    whatYouBuild: LINUX_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: LINUX_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag,
      projectsAfter: LINUX_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: LINUX_CAREER_EXPLORER,
    roadmap: undefined,
    // Learner testimonial videos for this course: none supplied for Linux yet.
    videos: [],
  },
  // MLOps Engineering. Summer 2027 curriculum (content in ./mlops2027.ts), same page structure as
  // Data Science. No brochure PDF yet: the Download Brochure form collects the student's
  // details and a counsellor shares the brochure. TODO: real price and payment link.
  {
    ...fromBrochure({
      brochure: NO_BROCHURE,
      slug: "mlops-engineering-machine-learning-devops-aws-summer-internship",
      shortTitle: "MLOps Engineering",
      seoTitle: "MLOps Engineering Summer Internship 2027 | Machine Learning, DevOps & AWS Cloud | LinuxWorld",
      seoDescription:
        "MLOps Engineering Internship 2027 by LinuxWorld: MLflow, DVC, FastAPI, Docker, Kubernetes, Terraform, Jenkins, Airflow, Argo CD and model monitoring on AWS across 14 modules with 7 minor projects and 1 major project.",
      keywords: [
        "MLOps Engineering Internship 2027",
        "MLOps Summer Training",
        "Machine Learning DevOps AWS course",
        "MLflow Kubernetes Airflow training",
        "LinuxWorld Summer Internship 2027",
        "Summer Internship for Engineering Students",
      ],
      headlineAccent: "MLOps Engineering – Machine Learning, DevOps & AWS Cloud",
      image: { src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1798029904/Neural_networks_to_production_1_ztbpdz.png", alt: "MLOps Engineering Summer Internship 2027 by LinuxWorld" },
      about: [
        "MLOps Engineering – Machine Learning, DevOps & AWS Cloud: " + MLOPS_TAGLINE + ".",
        MLOPS_INTRO,
      ],
      pricing: PENDING_PRICING,
    }),
    subheadline: MLOPS_TAGLINE,
    duration: "45 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: MLOPS_TECH,
    whatYouBuild: MLOPS_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: MLOPS_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag: tag || undefined,
      projectsAfter: MLOPS_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: MLOPS_CAREER_EXPLORER,
    roadmap: undefined,
    videos: MLOPS_VIDEOS,
  },
  // DevOps Engineering with AWS Cloud. Summer 2027 curriculum (content in ./devops2027.ts), same page structure as
  // Data Science. No brochure PDF yet: the Download Brochure form collects the student's
  // details and a counsellor shares the brochure. TODO: real price and payment link.
  {
    ...fromBrochure({
      brochure: NO_BROCHURE,
      slug: "devops-engineering-aws-cloud-summer-internship",
      shortTitle: "DevOps Engineering with AWS Cloud",
      seoTitle: "DevOps Engineering with AWS Cloud Summer Internship 2027 | Docker, Kubernetes, Terraform | LinuxWorld",
      seoDescription:
        "DevOps Engineering Internship 2027 by LinuxWorld: Linux, Git, AWS, Docker, Jenkins CI/CD, Kubernetes, Helm, Terraform, Ansible, Argo CD, Prometheus and Grafana across 11 modules with 6 minor projects and 1 major project.",
      keywords: [
        "DevOps Engineering Internship 2027",
        "DevOps with AWS Cloud Summer Training",
        "Docker Kubernetes Terraform course",
        "Jenkins CI/CD Argo CD training",
        "LinuxWorld Summer Internship 2027",
        "Summer Internship for Engineering Students",
      ],
      headlineAccent: "DevOps Engineering with AWS Cloud",
      image: { src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1798029904/Neon_DevOps_Infinity_Pipeline_1_efs26c.png", alt: "DevOps Engineering with AWS Cloud Summer Internship 2027 by LinuxWorld" },
      about: [
        "DevOps Engineering with AWS Cloud: " + DEVOPS_TAGLINE + ".",
        DEVOPS_INTRO,
      ],
      pricing: PENDING_PRICING,
    }),
    subheadline: DEVOPS_TAGLINE,
    duration: "45 Days",
    curriculumTag: "2027 Updated Curriculum",
    tech: DEVOPS_TECH,
    whatYouBuild: DEVOPS_PROJECTS.map((p) => ({
      ...p,
      description: p.intro,
    })),
    curriculum: DEVOPS_MODULES.map(([title, topics, outcome, tag], i) => ({
      week: `Module ${i + 1}`,
      title,
      topics,
      outcome,
      tag: tag || undefined,
      projectsAfter: DEVOPS_PROJECTS_AFTER[i + 1],
    })),
    careerExplorer: DEVOPS_CAREER_EXPLORER,
    roadmap: undefined,
    videos: DEVOPS_VIDEOS,
  },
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
  // "mern-stack-web-development-summer-internship", // hidden for now (page, menus, search and sitemap)
  "ai-web-development-summer-internship",
  "data-science-machine-learning-ai-summer-internship",
  "data-analytics-visualization-summer-internship",
  "linux-system-administration-summer-internship",
  "python-programming-summer-internship",
  "java-programming-summer-internship",
  "aws-cloud-computing-summer-internship",
  "mlops-engineering-machine-learning-devops-aws-summer-internship",
  "devops-engineering-aws-cloud-summer-internship",
  "ethical-hacking-cyber-security-summer-internship",
  // Hidden for now (page, menus, search and sitemap). Uncomment to show again;
  // also re-enable its card in coursesData.ts and its option in ApplicationForm.tsx.
  // "salesforce-administration-summer-internship",
];

// Career Explorer for the brochure courses that do not set their own above.
const CAREER_EXPLORERS: Record<string, CareerExplorerData> = {
  "aws-cloud-computing-summer-internship": AWS_CAREER_EXPLORER,
  "data-analytics-visualization-summer-internship": DA_CAREER_EXPLORER,
  "java-programming-summer-internship": JAVA_CAREER_EXPLORER,
  "ethical-hacking-cyber-security-summer-internship": CYBER_CAREER_EXPLORER,
};
// Razorpay payment links per course (supplied by LinuxWorld). They replace the links from
// data.ts / the placeholder, so every course page, card and CTA pays through its own link.
const PAYMENT_LINKS: Record<string, string> = {
  "generative-ai-machine-learning-summer-internship": "https://rzp.io/rzp/efNT3bV0",
  "data-science-machine-learning-ai-summer-internship": "https://rzp.io/rzp/4CKrRtf",
  "data-analytics-visualization-summer-internship": "https://rzp.io/rzp/sPm1E29d",
  "linux-system-administration-summer-internship": "https://rzp.io/rzp/a8jqfdw",
  "python-programming-summer-internship": "https://rzp.io/rzp/so3bCtz",
  "java-programming-summer-internship": "https://rzp.io/rzp/PfcaS8dX",
  "aws-cloud-computing-summer-internship": "https://rzp.io/rzp/VKQ8zXNW",
  "ethical-hacking-cyber-security-summer-internship": "https://rzp.io/rzp/NRQPDY6r",
  "mlops-engineering-machine-learning-devops-aws-summer-internship": "https://rzp.io/rzp/rn4zjdDF",
  "devops-engineering-aws-cloud-summer-internship": "https://rzp.io/rzp/ZULS6HK5",
  // "Summer Training on AI MERN Development": used for both MERN and AI Web Development
  // until it is confirmed which course it belongs to.
  "mern-stack-web-development-summer-internship": "https://rzp.io/rzp/83fBVXJE",
  "ai-web-development-summer-internship": "https://rzp.io/rzp/83fBVXJE",
};
export const projectPages: ProjectPage[] = COURSE_ORDER.map((slug) => {
  const page = allPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing course page for slug: ${slug}`);
  // Official course name and subtitle (courseNames.ts) become the page title and subtitle.
  const name = COURSE_NAMES[slug];
  const named = name
    ? {
        ...page,
        navTitle: name.title,
        seoTitle: `${name.title} | LinuxWorld`,
        headline: "",
        headlineAccent: name.title,
        subheadline: name.subtitle,
      }
    : page;
  return withCourseFaqs({ ...named, paymentLink: PAYMENT_LINKS[slug] ?? page.paymentLink, careerExplorer: page.careerExplorer ?? CAREER_EXPLORERS[slug] });
});
export const getProjectPage = (slug: string) =>
  projectPages.find((p) => p.slug === slug);
