// Course cards shown on the homepage (8 courses).
// Courses that have a landing page link to it via `slug`; the rest have no page yet.
import { getProjectPage } from "./projectPagesData";

export interface Course {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  applyLink: string; // "Apply Now" target
  brochurePdfUrl: string;
  slug?: string; // URL of the course page: /<slug> (omit if there is no page yet)
}

const brochure = (name: string) => `https://example.com/brochures/${name}-brochure.pdf`; // Dummy - replace with real PDFs
const APPLY_FALLBACK = "/application-form";

const img = (src: string, alt: string) => ({ src, alt, width: 400, height: 300 });

// Payment link and slug come from the course page when one exists.
const fromPage = (slug: string) => {
  const p = getProjectPage(slug);
  return { slug: p ? slug : undefined, applyLink: p?.paymentLink ?? APPLY_FALLBACK };
};

export const courses: Course[] = [
  {
    title: "Mastering GenAI : Prompt Engineering to AI Agents",
    description:
      "Become an AI Builder | Master Prompt Engineering, build Generative AI applications, and create intelligent AI agents with hands-on projects",
    image: img("/assets/Projects/GenAIML.png", "Mastering GenAI summer internship 2027"),
    ...fromPage("generative-ai-machine-learning-summer-internship"),
    brochurePdfUrl: brochure("mastering-genai"),
  },
  {
    title: "MERN Full Stack Web Development",
    description:
      "Become a Full Stack Web Developer | Learn MERN Stack, Frontend & Backend Development with hands-on projects",
    image: img("/assets/Projects/MERN.png", "MERN full stack web development summer internship 2027"),
    ...fromPage("mern-stack-web-development-summer-internship"),
    brochurePdfUrl: brochure("mern-stack"),
  },
  {
    title: "Data Science with Machine Learning & AI",
    description:
      "Master Data Science, Machine Learning & AI | Build real-world ML models and AI applications",
    image: img("/assets/Projects/MLAI.png", "Data Science with Machine Learning and AI summer internship 2027"),
    ...fromPage("data-science-machine-learning-ai-summer-internship"),
    brochurePdfUrl: brochure("data-science-ml-ai"),
  },
  {
    title: "Data Analytics & Visualization",
    description:
      "Learn Data Analytics | Analyze data, create insights, and make data-driven decisions",
    // TODO: replace with a Data Analytics image (also set in projectPagesData.ts).
    image: img("/assets/Projects/FullStackML.png", "Data Analytics and Visualization summer internship 2027"),
    ...fromPage("data-analytics-visualization-summer-internship"),
    brochurePdfUrl: brochure("data-analytics"),
  },
  {
    title: "LINUX System Administration",
    description:
      "Become a Linux Expert | Learn Linux Administration, file management, permissions & real-time server handling with hands-on labs",
    // TODO: replace with a Linux image (also set in projectPagesData.ts).
    image: img("/assets/TechStackLogo/linux7.png", "Linux System Administration summer internship 2027"),
    ...fromPage("linux-system-administration-summer-internship"),
    brochurePdfUrl: brochure("linux-system-administration"),
  },
  {
    title: "Python Programming",
    description:
      "Become a Python Developer | Learn Python from basics to advanced and build real-world applications with hands-on projects",
    image: img("/assets/Projects/Python.png", "Python programming summer internship 2027"),
    ...fromPage("python-programming-summer-internship"),
    brochurePdfUrl: brochure("python-programming"),
  },
  {
    title: "AWS Cloud Computing",
    description:
      "Become a Cloud Expert with AWS | Master EC2, VPC, S3, IAM & real-time cloud deployment with hands-on labs",
    image: img("/assets/Projects/AWS.png", "AWS cloud computing summer internship 2027"),
    ...fromPage("aws-cloud-computing-summer-internship"),
    brochurePdfUrl: brochure("cloud-computing"),
  },
  {
    title: "Ethical Hacking / Cyber Security",
    description:
      "Become an Ethical Hacker | Learn to identify vulnerabilities, secure systems, and protect networks with hands-on labs",
    // TODO: replace with a Cyber Security image (also set in projectPagesData.ts).
    image: img("/assets/Projects/CloudFullStack.png", "Ethical Hacking and Cyber Security summer internship 2027"),
    ...fromPage("ethical-hacking-cyber-security-summer-internship"),
    brochurePdfUrl: brochure("ethical-hacking-cyber-security"),
  },
];
