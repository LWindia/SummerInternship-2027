// Hero visuals for every course page, in the approved GenAI template style:
// the shared 3D HeroShowcase panel (icon + icon, two-line title) with three floating
// tool cards on each side. Cards show tools and topics from each course's curriculum.
// GenAI and Cloud Computing keep their own files (GenAIShowcase, CloudShowcase).
import React from "react";
import Image from "next/image";
import {
  Activity,
  BarChart3,
  Boxes,
  BrainCircuit,
  Braces,
  Bug,
  Cloud,
  Coffee,
  Database,
  FileCode2,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  Headphones,
  Layers,
  LayoutDashboard,
  LineChart,
  Mail,
  MessageSquare,
  Network,
  Palette,
  PieChart,
  Radar,
  Route,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sheet,
  Sigma,
  Table2,
  Terminal,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import HeroShowcase, { type ShowcaseConfig } from "./HeroShowcase";

const ICON = "h-6 w-6 sm:h-8 sm:w-8";
const CENTER = "h-10 w-10 sm:h-14 sm:w-14";
const CENTER_RIGHT = "h-7 w-7 text-white sm:h-10 sm:w-10";

const logo = (src: string, extra = "") => (
  <Image src={src} alt="" width={40} height={40} className={`${ICON} object-contain ${extra}`} />
);
const PYTHON = logo("/assets/TechStackLogo/pythonLogo.svg");
const MONGODB = logo("/assets/TechStackLogo/mogodbLogo.svg");
const TUX = logo("/assets/TechStackLogo/linux7.png");

const SHOWCASES: Record<string, ShowcaseConfig> = {
  "mern-stack-web-development-summer-internship": {
    centerLeft: <Braces className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Server className={CENTER_RIGHT} />,
    titleTop: "Full Stack",
    titleBottom: "MERN",
    left: [
      { label: "HTML5", icon: <FileCode2 className={`${ICON} text-[#E34F26]`} /> },
      { label: "CSS3", icon: <Palette className={`${ICON} text-[#1572B6]`} /> },
      { label: "JavaScript", icon: <Braces className={`${ICON} text-[#F7DF1E]`} /> },
    ],
    right: [
      { label: "Node.js", icon: <Server className={`${ICON} text-[#5FA04E]`} /> },
      { label: "Express.js", icon: <Route className={`${ICON} text-white`} /> },
      { label: "MongoDB", icon: MONGODB },
    ],
  },
  "data-science-machine-learning-ai-summer-internship": {
    centerLeft: <BrainCircuit className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Sigma className={CENTER_RIGHT} />,
    titleTop: "Data Science",
    titleBottom: "ML + AI",
    left: [
      { label: "Python", icon: PYTHON },
      { label: "NumPy", icon: <Sigma className={`${ICON} text-[#4DABCF]`} /> },
      { label: "Pandas", icon: <Table2 className={`${ICON} text-white`} /> },
    ],
    right: [
      { label: "Machine Learning", icon: <BrainCircuit className={`${ICON} text-lw-red`} /> },
      { label: "Deep Learning", icon: <Network className={`${ICON} text-white`} /> },
      { label: "NLP", icon: <MessageSquare className={`${ICON} text-lw-red`} /> },
    ],
  },
  "data-analytics-visualization-summer-internship": {
    centerLeft: <BarChart3 className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <PieChart className={CENTER_RIGHT} />,
    titleTop: "Data Analytics",
    titleBottom: "Visualization",
    left: [
      { label: "Excel", icon: <Sheet className={`${ICON} text-[#21A366]`} /> },
      { label: "SQL", icon: <Database className={`${ICON} text-white`} /> },
      { label: "Python", icon: PYTHON },
    ],
    right: [
      { label: "Power BI", icon: <BarChart3 className={`${ICON} text-[#F2C811]`} /> },
      { label: "Tableau", icon: <PieChart className={`${ICON} text-[#E97627]`} /> },
      { label: "EDA", icon: <LineChart className={`${ICON} text-lw-red`} /> },
    ],
  },
  "linux-system-administration-summer-internship": {
    centerLeft: <Terminal className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Server className={CENTER_RIGHT} />,
    titleTop: "Linux",
    titleBottom: "Administration",
    left: [
      { label: "RHEL", icon: TUX },
      { label: "Bash", icon: <Terminal className={`${ICON} text-white`} /> },
      { label: "Shell Scripting", icon: <FileCode2 className={`${ICON} text-lw-red`} /> },
    ],
    right: [
      { label: "Permissions", icon: <ShieldCheck className={`${ICON} text-lw-red`} /> },
      { label: "Storage", icon: <HardDrive className={`${ICON} text-white`} /> },
      { label: "Networking", icon: <Network className={`${ICON} text-lw-red`} /> },
    ],
  },
  "python-programming-summer-internship": {
    centerLeft: (
      <Image src="/assets/TechStackLogo/pythonLogo.svg" alt="" width={56} height={56} className={`${CENTER} object-contain`} />
    ),
    centerRight: <Terminal className={CENTER_RIGHT} />,
    titleTop: "Python",
    titleBottom: "Programming",
    left: [
      { label: "Python", icon: PYTHON },
      { label: "OOP", icon: <Boxes className={`${ICON} text-white`} /> },
      { label: "File Handling", icon: <FileText className={`${ICON} text-lw-red`} /> },
    ],
    right: [
      { label: "Functions", icon: <Braces className={`${ICON} text-lw-red`} /> },
      { label: "Automation", icon: <Workflow className={`${ICON} text-white`} /> },
      { label: "Email & SMS", icon: <Mail className={`${ICON} text-lw-red`} /> },
    ],
  },
  "java-programming-summer-internship": {
    centerLeft: <Coffee className={`${CENTER} text-[#F89820]`} strokeWidth={1.75} />,
    centerRight: <Braces className={CENTER_RIGHT} />,
    titleTop: "Java",
    titleBottom: "Programming",
    left: [
      { label: "Core Java", icon: <Coffee className={`${ICON} text-[#F89820]`} /> },
      { label: "OOP", icon: <Boxes className={`${ICON} text-white`} /> },
      { label: "Collections", icon: <Layers className={`${ICON} text-lw-red`} /> },
    ],
    right: [
      { label: "JDBC", icon: <Database className={`${ICON} text-lw-red`} /> },
      { label: "Multithreading", icon: <GitBranch className={`${ICON} text-white`} /> },
      { label: "Exceptions", icon: <Bug className={`${ICON} text-lw-red`} /> },
    ],
  },
  "ethical-hacking-cyber-security-summer-internship": {
    centerLeft: <ShieldCheck className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Bug className={CENTER_RIGHT} />,
    titleTop: "Ethical Hacking",
    titleBottom: "Cyber Security",
    left: [
      { label: "Kali Linux", icon: <Terminal className={`${ICON} text-[#557C94]`} /> },
      { label: "Nmap", icon: <Radar className={`${ICON} text-white`} /> },
      { label: "Metasploit", icon: <Bug className={`${ICON} text-lw-red`} /> },
    ],
    right: [
      { label: "Burp Suite", icon: <Globe className={`${ICON} text-[#FF6633]`} /> },
      { label: "Wireshark", icon: <Activity className={`${ICON} text-[#1679A7]`} /> },
      { label: "OWASP Top 10", icon: <ShieldAlert className={`${ICON} text-lw-red`} /> },
    ],
  },
  "mlops-engineering-machine-learning-devops-aws-summer-internship": {
    centerLeft: <BrainCircuit className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Workflow className={CENTER_RIGHT} />,
    titleTop: "MLOps",
    titleBottom: "Engineering",
    left: [
      { label: "MLflow", icon: <LineChart className={`${ICON} text-[#0194E2]`} /> },
      { label: "Docker", icon: <Boxes className={`${ICON} text-[#2496ED]`} /> },
      { label: "Kubernetes", icon: <Network className={`${ICON} text-[#326CE5]`} /> },
    ],
    right: [
      { label: "AWS", icon: <Cloud className={`${ICON} text-[#FF9900]`} /> },
      { label: "Airflow", icon: <Workflow className={`${ICON} text-lw-red`} /> },
      { label: "Monitoring", icon: <Activity className={`${ICON} text-white`} /> },
    ],
  },
  "devops-engineering-aws-cloud-summer-internship": {
    centerLeft: <GitBranch className={`${CENTER} text-white`} strokeWidth={1.75} />,
    centerRight: <Cloud className={CENTER_RIGHT} />,
    titleTop: "DevOps",
    titleBottom: "with AWS Cloud",
    left: [
      { label: "Docker", icon: <Boxes className={`${ICON} text-[#2496ED]`} /> },
      { label: "Jenkins", icon: <Workflow className={`${ICON} text-lw-red`} /> },
      { label: "Kubernetes", icon: <Network className={`${ICON} text-[#326CE5]`} /> },
    ],
    right: [
      { label: "Terraform", icon: <Layers className={`${ICON} text-[#7B42BC]`} /> },
      { label: "AWS", icon: <Cloud className={`${ICON} text-[#FF9900]`} /> },
      { label: "Grafana", icon: <Activity className={`${ICON} text-[#F46800]`} /> },
    ],
  },
  "salesforce-administration-summer-internship": {
    centerLeft: <Cloud className={`${CENTER} text-[#00A1E0]`} strokeWidth={1.75} />,
    centerRight: <Users className={CENTER_RIGHT} />,
    titleTop: "Salesforce",
    titleBottom: "Administration",
    left: [
      { label: "CRM", icon: <Users className={`${ICON} text-[#00A1E0]`} /> },
      { label: "Sales Cloud", icon: <TrendingUp className={`${ICON} text-white`} /> },
      { label: "Service Cloud", icon: <Headphones className={`${ICON} text-lw-red`} /> },
    ],
    right: [
      { label: "Automation", icon: <Workflow className={`${ICON} text-lw-red`} /> },
      { label: "Dashboards", icon: <LayoutDashboard className={`${ICON} text-white`} /> },
      { label: "Lightning", icon: <Zap className={`${ICON} text-[#F2C811]`} /> },
    ],
  },
};

// Hero visual for a course, or undefined when it has none.
export function courseShowcase(slug: string): React.ReactNode | undefined {
  const config = SHOWCASES[slug];
  return config ? <HeroShowcase config={config} /> : undefined;
}
