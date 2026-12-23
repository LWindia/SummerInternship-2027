// DevOps Engineering with AWS Cloud: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (11 modules, 6 minor projects,
// 1 major project; 45 days). Used by projectPagesData.ts. Topics ending with ":" are sub-headings.
import type { CareerExplorerData } from "./careerExplorerTypes";

export const DEVOPS_TAGLINE = "Build. Automate. Deploy. Scale. Monitor.";

export const DEVOPS_INTRO =
  "An industry-oriented training program that takes you from Linux and Git to a complete DevOps workflow on AWS: Docker, Jenkins CI/CD, Kubernetes, Helm, Terraform, Ansible, GitOps with Argo CD, monitoring and DevSecOps.";

// "Technologies & Tools You Will Learn"
export const DEVOPS_TECH = [
  "Linux",
  "Bash",
  "Git",
  "GitHub",
  "AWS",
  "Docker",
  "Jenkins",
  "GitHub Actions",
  "Kubernetes",
  "Amazon EKS",
  "Helm",
  "Terraform",
  "Ansible",
  "Argo CD",
  "Prometheus",
  "Grafana",
  "CloudWatch",
  "Amazon ECR",
  "Trivy",
  "K3d",
];

// [title, topics, learning outcome, tag]
export const DEVOPS_MODULES: [string, string[], string, string][] = [
  [
    "DevOps Foundations & Linux Essentials",
    [
      "Introduction to DevOps and its lifecycle",
      "Traditional software development vs DevOps",
      "Understanding Continuous Integration and Continuous Delivery",
      "Linux architecture and command-line fundamentals",
      "File systems, users, groups and permissions",
      "Linux process and service management",
      "Software package management",
      "Introduction to Bash Shell Scripting",
      "Automating repetitive tasks using shell scripts",
    ],
    "You will understand modern DevOps practices and develop the Linux administration and automation skills required to manage application environments.",
    "",
  ],
  [
    "Source Code Management & Collaborative Engineering",
    [
      "Introduction to Git and version control",
      "Local and remote repositories",
      "Git commit, push and pull operations",
      "Branching and merging strategies",
      "GitHub repository management",
      "Pull requests and code reviews",
      "Merge conflict resolution",
      "Collaborative development workflows",
    ],
    "You will manage application source code and collaborate with development teams using professional Git and GitHub workflows.",
    "",
  ],
  [
    "AWS Cloud Infrastructure for DevOps",
    [
      "Introduction to Cloud Computing and AWS",
      "AWS Regions and Availability Zones",
      "Identity and Access Management (IAM)",
      "Launching and managing EC2 instances",
      "Elastic Block Store (EBS)",
      "Amazon VPC and networking fundamentals",
      "Public and private subnets",
      "Internet Gateway and route tables",
      "Security Groups",
      "Application Load Balancer",
      "Amazon S3 storage",
      "Introduction to Amazon ECR",
      "Introduction to Amazon EKS",
      "AWS CloudWatch fundamentals",
    ],
    "You will configure AWS Cloud infrastructure and understand how DevOps engineers use cloud services to host, secure and manage applications.",
    "AWS Cloud Integration",
  ],
  [
    "Application Containerization with Docker",
    [
      "Introduction to containerization",
      "Virtual machines vs containers",
      "Docker architecture and components",
      "Working with Docker images and containers",
      "Building custom images using Dockerfiles",
      "Multi-stage Docker builds",
      "Docker networking and volumes",
      "Environment variable management",
      "Multi-container applications using Docker Compose",
      "Docker Hub and Amazon ECR integration",
    ],
    "You will containerize applications, create reusable Docker images and manage multi-container application environments.",
    "",
  ],
  [
    "Continuous Integration & Automated Delivery",
    [
      "Understanding CI/CD architecture",
      "Introduction to Jenkins",
      "Installing and configuring Jenkins",
      "Jenkins jobs and pipelines",
      "Declarative pipeline using Jenkinsfile",
      "GitHub integration and webhooks",
      "Automated application builds and testing",
      "Building and pushing Docker images",
      "Managing pipeline credentials",
      "Introduction to GitHub Actions",
    ],
    "You will create automated CI/CD pipelines that build, test and package applications whenever developers make source code changes.",
    "",
  ],
  [
    "Kubernetes & Cloud-Native Application Management",
    [
      "Introduction to Kubernetes and its architecture",
      "Creating a Kubernetes cluster using K3d",
      "Kubernetes Pods and ReplicaSets",
      "Deployments and Services",
      "ClusterIP, NodePort and LoadBalancer",
      "Kubernetes namespaces",
      "ConfigMaps and Secrets",
      "Persistent Volumes and Persistent Volume Claims",
      "Ingress and application routing",
      "Rolling updates and rollbacks",
      "Application scaling and self-healing",
      "Introduction to Horizontal Pod Autoscaling",
      "Kubernetes cluster fundamentals on Amazon EKS",
    ],
    "You will deploy, scale, manage and troubleshoot containerized applications using Kubernetes in local and AWS Cloud environments.",
    "Amazon EKS Integration",
  ],
  [
    "Kubernetes Application Packaging with Helm",
    [
      "Introduction to Helm and its architecture",
      "Understanding Helm charts",
      "Installing applications using Helm",
      "Creating custom Helm charts",
      "Working with templates and values",
      "Environment-specific configurations",
      "Helm upgrades and rollbacks",
      "Managing reusable Kubernetes application packages",
    ],
    "You will package Kubernetes applications into reusable Helm charts and simplify their installation and configuration across multiple environments.",
    "",
  ],
  [
    "AWS Infrastructure Automation with Terraform",
    [
      "Introduction to Infrastructure as Code (IaC)",
      "Terraform architecture and workflow",
      "Terraform providers and resources",
      "Variables, outputs and locals",
      "Terraform state management",
      "Terraform initialization, planning and execution",
      "Creating AWS infrastructure using Terraform",
      "Terraform modules",
      "Remote state management using Amazon S3",
      "Understanding infrastructure changes and drift",
    ],
    "You will automate the creation and management of AWS infrastructure using reusable Terraform configurations instead of manual provisioning.",
    "",
  ],
  [
    "Server Configuration Automation with Ansible",
    [
      "Introduction to configuration management",
      "Understanding Ansible architecture",
      "Inventory and managed hosts",
      "Ansible ad-hoc commands",
      "Writing YAML-based playbooks",
      "Executing automated configuration tasks",
      "Variables and handlers",
      "Automated software installation and server configuration",
    ],
    "You will automate software installations, server configurations and repetitive infrastructure management tasks across multiple Linux servers.",
    "",
  ],
  [
    "GitOps & Continuous Delivery with Argo CD",
    [
      "Introduction to GitOps",
      "Traditional deployment vs GitOps-based deployment",
      "Git as a single source of truth",
      "Desired state vs actual state",
      "Introduction to Argo CD",
      "Connecting GitHub repositories with Argo CD",
      "Automated application synchronization",
      "Configuration drift detection",
      "Self-healing and rollback mechanisms",
      "Deploying Helm-based applications through Argo CD",
    ],
    "You will automate Kubernetes application deployments using GitOps and manage application configurations directly through Git repositories.",
    "",
  ],
  [
    "Observability, DevSecOps & Troubleshooting",
    [
      "Introduction to monitoring and observability",
      "Prometheus architecture and metrics collection",
      "Introduction to PromQL",
      "Grafana dashboards and visualization",
      "Monitoring application and infrastructure health",
      "Introduction to alerting mechanisms",
      "AWS CloudWatch monitoring",
      "Container image vulnerability scanning using Trivy",
      "Secure management of credentials and secrets",
      "Troubleshooting CI/CD pipeline failures",
      "Kubernetes application troubleshooting",
    ],
    "You will monitor infrastructure and applications, identify performance issues, detect container vulnerabilities and troubleshoot common DevOps failures.",
    "",
  ],
];

export interface DevopsProject {
  label: string;
  tag?: string;
  title: string;
  intro: string;
  points: string[];
  tech?: string[];
}

const minor = (n: number, title: string, intro: string, tech: string[]): DevopsProject => ({
  label: `Minor Project ${n}`,
  title,
  intro,
  points: [],
  tech,
});

// Minor Projects 1-6 follow Modules 1, 3, 4, 5, 6 and 8; the Major Project closes the course.
export const DEVOPS_PROJECTS: DevopsProject[] = [
  minor(
    1,
    "Automated Linux Server Health Monitor",
    "Develop a shell-based automation system that monitors server resources, identifies unhealthy services and generates system health reports.",
    ["Linux", "Bash", "Cron", "Systemd"]
  ),
  minor(
    2,
    "Secure & Load-Balanced Web Infrastructure on AWS",
    "Build a cloud-based web infrastructure using a custom VPC, EC2 instances, controlled network access and an Application Load Balancer.",
    ["AWS VPC", "EC2", "IAM", "Security Groups", "ALB"]
  ),
  minor(
    3,
    "Containerizing a Multi-Tier Web Application",
    "Containerize a complete web application consisting of a frontend, backend and database with persistent storage and internal networking.",
    ["Docker", "Dockerfile", "Docker Compose", "Docker Networks", "Volumes"]
  ),
  minor(
    4,
    "Zero-Touch Application Build & Release Pipeline",
    "Develop an automated pipeline that detects GitHub code changes, tests the application, builds a Docker image and publishes it to a container registry.",
    ["Jenkins", "GitHub", "Docker", "Amazon ECR"]
  ),
  minor(
    5,
    "Self-Healing & Scalable Application Infrastructure",
    "Deploy an application on Kubernetes that distributes network traffic, automatically replaces failed containers and supports application scaling and rolling updates.",
    ["Kubernetes", "K3d", "Deployments", "Services", "HPA"]
  ),
  minor(
    6,
    "One-Command AWS Infrastructure Provisioning",
    "Develop a reusable Terraform configuration that automatically creates networking, security groups, EC2 instances and other required AWS resources for an application environment.",
    ["Terraform", "AWS VPC", "EC2", "Security Groups", "Amazon S3"]
  ),
  {
    label: "Major Project – Summer 2027",
    tag: "Industry-Oriented Major Project",
    title: "End-to-End DevOps Automation for a Cloud-Native Food Delivery Platform on AWS",
    intro:
      "Implement a complete DevOps infrastructure for a sample food delivery application, automating everything from source code management and infrastructure provisioning to continuous deployment, container security and application monitoring.",
    tech: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Helm", "Argo CD", "Grafana"],
    points: [
      "Major Project Architecture:",
      "Developer & GitHub Repository: Application source code",
      "Jenkins CI Pipeline: Build → Test → Docker Build → Trivy Scan",
      "Amazon ECR: Container image registry",
      "GitOps Repository & Helm Charts: Version-controlled application configuration",
      "Argo CD: Automated continuous deployment",
      "AWS Cloud – Amazon EKS: Infrastructure provisioned using Terraform, running the Frontend, Backend API, Database and Application Load Balancing",
      "Prometheus, Grafana and CloudWatch: Application monitoring, metrics and alerts",
      "Major Project Components:",
      "1. AWS Cloud Infrastructure:",
      "Create and configure AWS networking infrastructure",
      "Provision required cloud resources using Terraform",
      "Configure IAM roles and security groups",
      "Set up the Amazon EKS environment",
      "2. Application Containerization:",
      "Containerize frontend and backend components",
      "Create optimized Docker images",
      "Publish images to Amazon ECR",
      "3. Automated CI/CD Pipeline:",
      "Integrate GitHub with Jenkins",
      "Automate application builds and testing",
      "Scan container images using Trivy",
      "Automate container image releases",
      "4. Kubernetes Application Management:",
      "Deploy application components using Kubernetes",
      "Configure Services, ConfigMaps and Secrets",
      "Implement application scaling and self-healing",
      "Package application configurations using Helm",
      "5. GitOps-Based Continuous Deployment:",
      "Configure Argo CD",
      "Implement Git-based deployment automation",
      "Manage configuration drift and synchronization",
      "Perform application upgrades and rollbacks",
      "6. Monitoring & Operational Intelligence:",
      "Configure Prometheus and Grafana",
      "Monitor application availability and performance",
      "Configure infrastructure health monitoring",
      "Simulate and troubleshoot application failures",
      "Major Project Learning Outcome:",
      "You will implement a complete end-to-end DevOps workflow on AWS Cloud using the same categories of tools and practices used in modern software engineering and IT infrastructure teams.",
    ],
  },
];

export const DEVOPS_PROJECTS_AFTER: Record<number, number[]> = { 1: [1], 3: [2], 4: [3], 5: [4], 6: [5], 8: [6], 11: [7] };

// Career Explorer data. Module and project numbers refer to DEVOPS_MODULES /
// DEVOPS_PROJECTS above (projects 1-6 are the minor projects).
export const DEVOPS_CAREER_EXPLORER: CareerExplorerData = {
  programName: "DevOps Engineering with AWS Cloud",
  defaultRole: 0,
  roles: [
    {
      name: "DevOps Engineer",
      icon: "layers",
      level: "Entry-level career pathway",
      description: "Automate building, testing, releasing and operating applications end to end.",
      skills: ["Linux", "Git", "Docker", "Jenkins", "Kubernetes", "Terraform"],
      modules: [1, 2, 4, 5, 6],
      projects: [1, 3, 4],
      major: "Automated CI/CD Pipeline",
    },
    {
      name: "Cloud DevOps Engineer",
      icon: "bot",
      level: "Specialization pathway",
      description: "Deploy and operate applications on AWS using automation and Infrastructure as Code.",
      skills: ["AWS", "Terraform", "Amazon EKS", "Amazon ECR", "IAM", "CloudWatch"],
      modules: [3, 6, 8, 10],
      projects: [2, 5, 6],
      major: "AWS Cloud Infrastructure",
    },
    {
      name: "Cloud Infrastructure Engineer",
      icon: "network",
      level: "Specialization pathway",
      description: "Design secure, load-balanced cloud networks and compute environments.",
      skills: ["Amazon VPC", "EC2", "IAM", "Security Groups", "ALB", "Terraform"],
      modules: [3, 8, 9],
      projects: [2, 6],
      major: "AWS Cloud Infrastructure",
    },
    {
      name: "CI/CD Engineer",
      icon: "flask",
      level: "Specialization pathway",
      description: "Build pipelines that test, scan, package and publish every code change automatically.",
      skills: ["Jenkins", "Jenkinsfile", "GitHub Actions", "Docker", "Trivy", "Amazon ECR"],
      modules: [2, 4, 5, 10],
      projects: [3, 4],
      major: "Automated CI/CD Pipeline",
    },
    {
      name: "Infrastructure Automation Engineer",
      icon: "chart",
      level: "Specialization pathway",
      description: "Replace manual setup with reusable Terraform code and Ansible playbooks.",
      skills: ["Terraform", "Ansible", "Bash", "YAML", "AWS", "Terraform Modules"],
      modules: [1, 8, 9],
      projects: [1, 6],
      major: "AWS Cloud Infrastructure",
    },
    {
      name: "Junior Kubernetes Engineer",
      icon: "microscope",
      level: "Entry-level career pathway",
      description: "Deploy, scale and troubleshoot containerized applications on Kubernetes and Amazon EKS.",
      skills: ["Kubernetes", "K3d", "Helm", "Amazon EKS", "HPA", "Argo CD"],
      modules: [4, 6, 7, 10],
      projects: [3, 5],
      major: "Kubernetes Application Management",
    },
    {
      name: "Site Reliability Engineer (Entry-Level)",
      icon: "eye",
      level: "Entry-level career pathway",
      description: "Keep applications available through monitoring, alerting and troubleshooting.",
      skills: ["Prometheus", "Grafana", "PromQL", "CloudWatch", "Troubleshooting", "Linux"],
      modules: [1, 6, 11],
      projects: [1, 5],
      major: "Monitoring & Operational Intelligence",
    },
    {
      name: "CloudOps Engineer",
      icon: "message",
      level: "Entry-level career pathway",
      description: "Operate and monitor cloud environments, and fix pipeline and deployment failures.",
      skills: ["AWS", "CloudWatch", "Trivy", "Secrets Management", "Linux", "Troubleshooting"],
      modules: [3, 8, 11],
      projects: [2, 6],
      major: "Monitoring & Operational Intelligence",
    },
  ],
};

// Learner testimonial videos ("DevOps with Cloud Computing" in the sheet
// "Summer Testimonial - Youtube link"). The sheet gives no college names, so cards show the name only.
export const DEVOPS_VIDEOS = [
  { youtubeUrl: "https://youtube.com/shorts/kE2P42NeLCA", name: "Shalley Mittal" },
  { youtubeUrl: "https://youtube.com/shorts/5cfzbLxPSuw", name: "Satish Parmar" },
  { youtubeUrl: "https://youtube.com/shorts/DaUY4Jj_8Zg", name: "Aditya Wardhan" },
  { youtubeUrl: "https://youtube.com/shorts/xapnukFbmZI", name: "Varsha" },
  { youtubeUrl: "https://youtube.com/shorts/T_KgfLWYr90", name: "Ritu Sharma" },
  { youtubeUrl: "https://youtu.be/BWMDRnpuvQ4", name: "Parmita Dhara" },
  { youtubeUrl: "https://youtube.com/shorts/1ZUYmY3Fth0", name: "Vishal Bhargav" },
  { youtubeUrl: "https://youtube.com/shorts/eYVr9QbTpfo", name: "Ashu Chahar" },
  { youtubeUrl: "https://youtube.com/shorts/YcecKZjLmMo", name: "Karan Rathore" },
];
