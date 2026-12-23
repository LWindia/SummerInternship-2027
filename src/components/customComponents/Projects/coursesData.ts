// Program registry for the homepage program grid, the counselling pop-up and the
// "Interested program" lists.
//
//   - Add a program:     add an entry to PROGRAMS, then put its id in PROGRAM_ORDER.
//   - Remove / hide one: take its id out of PROGRAM_ORDER (the entry can stay).
//   - Reorder:           change the order of PROGRAM_ORDER. Nothing else changes.
//
// Programs with a course page (`page`) take their payment link and brochure PDF
// from that page (projectPagesData.ts). A program without a real PDF leaves
// `brochurePdfUrl` empty: its "Download Brochure" button then collects the
// student's details and a counsellor shares the brochure (no dummy PDF links).
import { getProjectPage } from "./projectPagesData";

export interface Course {
  id: string;
  title: string;
  description: string;
  /** omit when no artwork exists yet: the card shows a branded title tile */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  applyLink: string; // "Apply Now" target
  /** real PDF only; "" means the brochure is shared by a counsellor on request */
  brochurePdfUrl: string;
  slug?: string; // URL of the course page: /<slug> (omit if there is no page yet)
  /** label on the card image: "new" = green "New", "updated" = yellow "2027 Updated" */
  badge?: "new" | "updated";
}

const APPLY_FALLBACK = "/application-form";

const img = (src: string, alt: string) => ({ src, alt, width: 400, height: 300 });

// Payment link, brochure PDF and slug come from the course page (projectPagesData.ts).
const fromPage = (slug: string) => {
  const p = getProjectPage(slug);
  return {
    slug: p ? slug : undefined,
    applyLink: p?.paymentLink ?? APPLY_FALLBACK,
    brochurePdfUrl: p?.brochurePdfUrl ?? "",
  };
};

const PROGRAMS: Record<string, Omit<Course, "id">> = {
  genai: {
    title: "Mastering GenAI : Prompt Engineering to AI Agents",
    description:
      "Become an AI Builder | Master Prompt Engineering, build Generative AI applications, and create intelligent AI agents with hands-on projects",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896196/Gen_AI.png", "Mastering GenAI summer internship 2027"),
    ...fromPage("generative-ai-machine-learning-summer-internship"),
  },
  mern: {
    title: "MERN Full Stack Web Development",
    description:
      "Become a Full Stack Web Developer | Learn MERN Stack, Frontend & Backend Development with hands-on projects",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896196/MERN.png", "MERN full stack web development summer internship 2027"),
    ...fromPage("mern-stack-web-development-summer-internship"),
  },
  "ai-web": {
    title: "AI Web Development",
    description:
      "Imagine. Prompt. Design. Develop. Launch. | Build websites and full stack apps with Claude Code, Kiro, React and Supabase",
    image: img("https://res.cloudinary.com/dgin6wumo/image/upload/v1798030266/ai_web_qgwjkb.jpg", "AI Web Development summer internship 2027"),
    badge: "new",
    ...fromPage("ai-web-development-summer-internship"),
  },
  "data-science": {
    title: "Data Science with Machine Learning & AI",
    description:
      "Master Data Science, Machine Learning & AI | Build real-world ML models and AI applications",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896197/Data_Science_ML.png", "Data Science with Machine Learning and AI summer internship 2027"),
    ...fromPage("data-science-machine-learning-ai-summer-internship"),
  },
  "data-analytics": {
    title: "Data Analytics & Visualization",
    description:
      "Learn Data Analytics | Analyze data, create insights, and make data-driven decisions",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896196/Data_Analytics.png", "Data Analytics and Visualization summer internship 2027"),
    ...fromPage("data-analytics-visualization-summer-internship"),
  },
  linux: {
    title: "LINUX System Administration",
    description:
      "Become a Linux Expert | Learn Linux Administration, file management, permissions & real-time server handling with hands-on labs",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896197/Linux.png", "Linux System Administration summer internship 2027"),
    ...fromPage("linux-system-administration-summer-internship"),
  },
  python: {
    title: "Python Programming",
    description:
      "Become a Python Developer | Learn Python from basics to advanced and build real-world applications with hands-on projects",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896196/Python.png", "Python programming summer internship 2027"),
    ...fromPage("python-programming-summer-internship"),
  },
  java: {
    title: "Java Programming",
    description:
      "Become a Java Developer | Learn Java from basics to advanced and build real-world applications with hands-on projects",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896197/Java.png", "Java programming summer internship 2027"),
    ...fromPage("java-programming-summer-internship"),
  },
  aws: {
    title: "AWS Cloud Computing",
    description:
      "Become a Cloud Expert with AWS | Master EC2, VPC, S3, IAM & real-time cloud deployment with hands-on labs",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896195/AWS.png", "AWS cloud computing summer internship 2027"),
    badge: "updated", // 2027 Updated Curriculum
    ...fromPage("aws-cloud-computing-summer-internship"),
  },
  mlops: {
    title: "MLOps Engineering",
    description:
      "Machine Learning, DevOps & AWS Cloud | Train models, automate pipelines, deploy with Docker and Kubernetes and monitor performance",
    image: img("https://res.cloudinary.com/dgin6wumo/image/upload/v1798029904/Neural_networks_to_production_1_ztbpdz.png", "MLOps Engineering summer internship 2027"),
    badge: "new",
    ...fromPage("mlops-engineering-machine-learning-devops-aws-summer-internship"),
  },
  devops: {
    title: "DevOps Engineering with AWS Cloud",
    description:
      "Build. Automate. Deploy. Scale. Monitor. | Docker, Jenkins, Kubernetes, Terraform, Argo CD and AWS with hands-on projects",
    image: img("https://res.cloudinary.com/dgin6wumo/image/upload/v1798029904/Neon_DevOps_Infinity_Pipeline_1_efs26c.png", "DevOps Engineering with AWS Cloud summer internship 2027"),
    badge: "new",
    ...fromPage("devops-engineering-aws-cloud-summer-internship"),
  },
  "cyber-security": {
    title: "Ethical Hacking / Cyber Security",
    description:
      "Become an Ethical Hacker | Learn to identify vulnerabilities, secure systems, and protect networks with hands-on labs",
    image: img("https://res.cloudinary.com/ykzebbhr/image/upload/v1796896195/Ethical_hacking.png", "Ethical Hacking and Cyber Security summer internship 2027"),
    ...fromPage("ethical-hacking-cyber-security-summer-internship"),
  },
  // New for 2027. Curriculum, price, artwork and brochure are pending: the card
  // links to the application form and the brochure is shared by a counsellor.
  // When the content arrives: add a course page in projectPagesData.ts and replace
  // the fields below with `...fromPage("<slug>")` plus an `image`.
  "digital-marketing": {
    title: "Digital Marketing",
    description:
      "New for Summer Internship 2027. The full curriculum and brochure are being finalised: talk to a counsellor for program details.",
    image: img("https://res.cloudinary.com/dgin6wumo/image/upload/v1797597836/Digital_Marketing_xwqssm.png", "Digital Marketing summer internship 2027"),
    badge: "new",
    applyLink: APPLY_FALLBACK,
    brochurePdfUrl: "",
  },
  salesforce: {
    title: "Salesforce Administration",
    description:
      "Become a Salesforce Admin | Learn CRM, data modeling, security, automation, reports & dashboards with hands-on projects",
    image: img("/assets/Projects/Salesforce.jpg", "Salesforce Administration summer internship 2027"),
    ...fromPage("salesforce-administration-summer-internship"),
  },
  // ---- AI programs: names, content and order to be confirmed. Template: ----
  // "ai-program-1": {
  //   title: "<approved program name>",
  //   description: "<approved one-line description>",
  //   badge: "new",
  //   applyLink: APPLY_FALLBACK,
  //   brochurePdfUrl: "", // or "/brochures/<file>.pdf" once the PDF is in public/brochures
  // },
};

// Order of the program cards on the homepage (and in the program drop-downs).
// TODO: replace with the final program sequence once it is confirmed.
export const PROGRAM_ORDER: string[] = [
  "genai",
  "mern",
  "ai-web",
  "data-science",
  "data-analytics",
  "linux",
  "python",
  "java",
  "aws",
  "mlops",
  "devops",
  "cyber-security",
  "digital-marketing",
  // "salesforce", // hidden for now (also hidden in projectPagesData.ts COURSE_ORDER)
];

export const courses: Course[] = PROGRAM_ORDER.flatMap((id) => {
  const p = PROGRAMS[id];
  if (!p) {
    if (process.env.NODE_ENV !== "production") console.warn(`PROGRAM_ORDER: unknown program id "${id}"`);
    return [];
  }
  return [{ id, ...p }];
});
