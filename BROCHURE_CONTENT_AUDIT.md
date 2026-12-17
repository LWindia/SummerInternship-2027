# Brochure Content Audit

Source folder: `brocher/` (8 PDFs, originals unchanged). Public copies: `public/brochures/` (SHA-256 identical to the originals).

All eight PDFs are image-only (no text layer, no OCR installed). Every page was rendered to an image with `pdftoppm` and read visually; tall curriculum pages were spot-checked at higher resolution (Salesforce page 5 sliced at 70 dpi matched the transcription). Extracted content is stored once in `src/components/customComponents/Projects/brochureCourses.ts` (Cloud Computing curriculum stays inline in `projectPagesData.ts`). Nothing parses PDFs at runtime.

## Summary

| Course | PDF pages | Modules (PDF / site) | Topics (PDF / site) | Projects (PDF / site) | Brochure download | Status |
|---|---|---|---|---|---|---|
| Cloud Computing | 20 | 19 / 19 | 105 / 105 | 8 / 8 | `/brochures/cloud-computing.pdf` | Verified |
| Ethical Hacking / Cyber Security | 22 | 25 / 25 | 81 / 81 | 15 / 15 | `/brochures/cyber-security-ethical-hacking.pdf` | Verified |
| Data Analytics & Visualization | 10 | 10 / 10 | 107 / 107 | 15 / 15 | `/brochures/data-analytics-visualization.pdf` | Verified |
| Data Science with Machine Learning & AI | 10 | 10 / 10 | 65 / 65 | 15 / 15 | `/brochures/data-science-machine-learning-ai.pdf` | Verified |
| LINUX System Administration | 9 | 15 / 15 | 66 / 66 | 3 / 3 | `/brochures/linux-administration.pdf` | Verified |
| MERN Full Stack Web Development | 10 | 10 / 10 | 70 / 70 | 15 / 15 | `/brochures/mern-full-stack-web-development.pdf` | Verified |
| Python Programming | 9 | 14 / 14 | 47 / 47 | 9 / 9 | `/brochures/python-programming.pdf` | Verified |
| Salesforce Administration | 10 | 12 / 12 | 68 / 68 | 15 / 15 | `/brochures/salesforce-administration.pdf` | Verified |

Site counts were measured from the rendered production HTML (module title headings, topic list items and project cards), not from the source data.

## Files

Modified:

- `src/components/customComponents/Projects/projectPagesData.ts`: brochure-based builder (`fromBrochure`), new page fields (about, audience, targetRole, roadmap, brochureSource), course-specific FAQs, Salesforce page, Cloud tools/about/SEO, brochure URLs.
- `src/components/customComponents/Projects/CourseSections.tsx`: About the Internship (with Who should join and Tools & Technologies), Learning Roadmap and Certification sections.
- `src/components/customComponents/Projects/ProjectPageView.tsx`: renders the new sections.
- `src/components/customComponents/Projects/CourseCurriculum.tsx`: project cards handle untitled projects and projects without points.
- `src/components/customComponents/Projects/coursesData.ts`: homepage cards take brochure URLs from the course page; Salesforce card added.
- `src/app/[slug]/page.tsx`: Course structured data (provider LinuxWorld, syllabus sections, absolute URLs) and BreadcrumbList.
- `src/app/layout.tsx`: `metadataBase` so canonical and Open Graph URLs are absolute.
- `src/components/customComponents/application-form/ApplicationForm.tsx`: course dropdown lists the current courses; existing submission values kept.
- `src/components/customComponents/Testimonials/data.ts`: fixed a pre-existing broken image path (`DSC_3450.jpg` -> `DSC_3450.JPG`).

Created:

- `src/components/customComponents/Projects/brochureCourses.ts` (extracted brochure content)
- `src/lib/site.ts` (site URL), `src/app/sitemap.ts` (sitemap.xml)
- `public/brochures/*.pdf` (8 files), `public/assets/Projects/Salesforce.jpg`
- `BROCHURE_CONTENT_AUDIT.md`

## Cloud Computing

- PDF: `brocher/Cloud Computing.pdf` (20 pages)
- Route: `/aws-cloud-computing-summer-internship`
- Brochure download: `/brochures/cloud-computing.pdf` (HTTP 200, application/pdf)
- Cover title: Summer Industrial Training on CLOUD COMPUTING; tagline: Master the Concepts of Cloud Computing

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate | Company boilerplate (not course content) |
| 3 | Golden Ticket highlights, audience, benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 4 | Modules 1-4 | Curriculum and projects section |
| 5 | Mini Project 1, Modules 5-6, Mini Project 2, Module 7, Mini Project 3 | Curriculum and projects section |
| 6 | Modules 8-11 | Curriculum and projects section |
| 7 | Modules 12-14 | Curriculum and projects section |
| 8 | Modules 15-18 | Curriculum and projects section |
| 9 | Module 19 | Curriculum and projects section |
| 10 | Capstone Projects 1-5 | Curriculum and projects section |
| 11 | Certificates | Certification section |
| 12 | Dream Job screenshots (boilerplate) | Not course-specific (alumni, testimonials, initiatives or contact) |
| 13 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 14 | Placement stories | Not course-specific (alumni, testimonials, initiatives or contact) |
| 15 | Placement stories | Not course-specific (alumni, testimonials, initiatives or contact) |
| 16 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 17 | Google reviews | Not course-specific (alumni, testimonials, initiatives or contact) |
| 18 | Our Initiatives | Not course-specific (alumni, testimonials, initiatives or contact) |
| 19 | National Level Initiatives photos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 20 | Back cover / contact | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Fundamentals of Cloud Computing (6 topics)
2. Cloud Ecosystem & Providers (5 topics)
3. AWS Global Infrastructure & Architecture (5 topics)
4. Compute Services (Amazon EC2) (6 topics)
5. Identity & Access Management (IAM) (6 topics)
6. Cloud Storage Services (6 topics)
7. Networking in Cloud (VPC) (6 topics)
8. Load Balancing & Auto Scaling (5 topics)
9. Serverless Computing (5 topics)
10. Database Services (5 topics)
11. Monitoring, Logging & Observability (4 topics)
12. Automation & Infrastructure Management (4 topics)
13. Python for Cloud Automation (Boto3) (13 topics)
14. Cloud Security & Compliance (5 topics)
15. Cost Management & Optimization (4 topics)
16. Microsoft Azure Fundamentals (7 topics)
17. Cloud Architecture Design Principles (5 topics)
18. Industry Use Cases & Case Studies (4 topics)
19. Emerging Trends in Cloud (4 topics)

### Projects

1. Mini Project 1: Static Website Hosting
2. Mini Project 2: Secure Access Design
3. Mini Project 3: Custom VPC Design
4. Capstone Project 1: Scalable Web App Architecture (AWS)
5. Capstone Project 2: Secure Cloud Infrastructure Design (AWS)
6. Capstone Project 3: Multi-Tier Application Architecture
7. Capstone Project 4: Cloud Automation using Python (Boto3)
8. Capstone Project 5: Microsoft Azure Application Architecture

### Technologies (37)

AWS, Microsoft Azure, GCP, Amazon EC2, AMI, Amazon S3, IAM, MFA, RBAC, VPC, NAT, NACL, Security Groups, EBS, EFS, Application Load Balancer, Network Load Balancer, Auto Scaling, AWS Lambda, API Gateway, Amazon RDS, DynamoDB, CloudWatch, CloudTrail, AWS CloudFormation, Infrastructure as Code (IaC), Python, Boto3 (AWS SDK), Azure Resource Manager, Azure Virtual Machines, Azure Storage (Blob, Disk, File), Azure Virtual Network, Azure Identity & Access Management, Azure Monitoring, Well-Architected Framework, Edge Computing, AI/ML

### Notes

- Curriculum, outcomes, projects and project placement were already on the site and an independent re-extraction found no differences.
- Tool list extended from 20 to 32 items with tools named in the brochure (AMI, MFA, RBAC, NAT, NACL, Azure Resource Manager, Azure VMs, Azure Storage, Azure Virtual Network, etc.).

### Missing or unreadable

- Certificate sample body text on p11 is faded/blurred (partially legible only).

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Ethical Hacking / Cyber Security

- PDF: `brocher/Cyber Security & Ethical Hacking.pdf` (22 pages)
- Route: `/ethical-hacking-cyber-security-summer-internship`
- Brochure download: `/brochures/cyber-security-ethical-hacking.pdf` (HTTP 200, application/pdf)
- Cover title: Ethical Hacking & Cyber Security; tagline: Master the Concepts of Cyber Security

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on Ethical Hacking & Cyber Security | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate and stats | Company boilerplate (not course content) |
| 3 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 4 | Divider: Cybersecurity & Ethical Hacking | Not course-specific (alumni, testimonials, initiatives or contact) |
| 5 | Modules 1-4, Project 1 | Curriculum and projects section |
| 6 | Modules 5-8, Projects 2-3 | Curriculum and projects section |
| 7 | Modules 9-12, Projects 4-5 | Curriculum and projects section |
| 8 | Modules 13-16, Projects 6-7 | Curriculum and projects section |
| 9 | Modules 17-20, Projects 8-9 | Curriculum and projects section |
| 10 | Modules 21-24, Projects 10-11 | Curriculum and projects section |
| 11 | Module 25, Project 11 (CTF) | Curriculum and projects section |
| 12 | Capstone Projects 1-3 | Curriculum and projects section |
| 13 | Certificates | Certification section |
| 14 | Dream job chat screenshots | Not course-specific (alumni, testimonials, initiatives or contact) |
| 15 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 16 | Placement stories | Not course-specific (alumni, testimonials, initiatives or contact) |
| 17 | Placement stories | Not course-specific (alumni, testimonials, initiatives or contact) |
| 18 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 19 | Google reviews | Not course-specific (alumni, testimonials, initiatives or contact) |
| 20 | Our Initiatives | Not course-specific (alumni, testimonials, initiatives or contact) |
| 21 | National level initiatives photos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 22 | Back cover, contact | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Foundations of Cybersecurity & Ethical Hacking (4 topics)
2. Networking & OS Fundamentals (4 topics)
3. Lab Setup & Linux Essentials (4 topics)
4. Information Gathering & Reconnaissance (4 topics)
5. Scanning & Enumeration (4 topics)
6. Vulnerability Analysis (3 topics)
7. System Hacking & Exploitation (3 topics)
8. Privilege Escalation (3 topics)
9. Post Exploitation & Persistence (3 topics)
10. Web Application Hacking (OWASP Top 10) (4 topics)
11. Advanced Web Attacks (4 topics)
12. Password Attacks & Cracking (3 topics)
13. Network Attacks (Practical) (3 topics)
14. Wireless Security (4 topics)
15. Python for Cybersecurity (4 topics)
16. Advanced Exploitation (3 topics)
17. Payload Development & Evasion (3 topics)
18. Active Directory Security (3 topics)
19. Bug Bounty & Real-World Hacking (3 topics)
20. Anonymity & OPSEC (3 topics)
21. Cloud Security (AWS Basics) (3 topics)
22. Mobile Security (Basics) (2 topics)
23. Malware Analysis (Basic) (2 topics)
24. Blue Team & Defensive (3 topics)
25. CTF & Reporting (2 topics)

### Projects

1. Mini Project (printed as Project 1): Setup a Complete Ethical Hacking Lab Environment
2. Mini Project (printed as Project 2): Perform Complete Recon + Enumeration on Target Machine
3. Mini Project (printed as Project 3): Exploit a Vulnerable Machine using Metasploit
4. Mini Project (printed as Project 4): Perform Full Attack Chain (Recon -> Exploit -> PrivEsc)
5. Mini Project (printed as Project 5): Exploit a Vulnerable Web Application (DVWA/WebGoat)
6. Mini Project (printed as Project 6): Perform MITM Attack in Lab Environment
7. Mini Project (printed as Project 7): Build a Python Port Scanner / Brute Forcer
8. Mini Project (printed as Project 8): Generate & Test Custom Payload with Evasion
9. Mini Project (printed as Project 9): Perform Bug Bounty Style Recon on Live Target (Safe Scope)
10. Mini Project (printed as Project 10): Find Misconfigured S3 Bucket (Lab Simulation)
11. Mini Project (printed as Project 11): Analyze Security Logs & Detect Attack Pattern
12. Mini Project (printed as 'Project 11', duplicate number): Solve Mini CTF Challenge & Submit Report
13. Capstone Project 1: Full Penetration Testing Project
14. Capstone Project 2: Bug Bounty Simulation Project
15. Capstone Project 3: Enterprise Network Attack Simulation

### Technologies (48)

Kali Linux, VMware, VirtualBox, Linux, Windows, TCP/IP, OSI Model, WHOIS, DNS, Google dorking, theHarvester, Sherlock, Nmap, Gobuster, SMB, FTP, SSH, Nessus, OpenVAS, Metasploit Framework, SUID, sudo, OWASP Top 10, SQL Injection, XSS, CSRF, Burp Suite, DVWA, WebGoat, Hydra, Hashcat, Wireshark, Aircrack-ng, WPA/WPA2, Python, Msfvenom, Kerberos, Active Directory, HackerOne, Bugcrowd, TOR, Proxychains, VPN, AWS, S3, IAM, APK, SIEM

### Notes

- Mini projects are printed as "Project 1"-"Project 11" with "Project 11" used twice (after Module 24 and Module 25). The site numbers them Mini Project 1-12.
- Module 8 learning outcome repeats Module 4 ("collect target information effectively") and Module 11 repeats Module 10. Kept as printed.
- Roadmap built from the cover graphic (Scan > Analyze > Exploit > Secure > Defend > Defend > Monitor); the duplicated "Defend" is shown once.
- Mini projects have titles only (no bullet points) in the brochure.

### Missing or unreadable

- None in course content.

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Data Analytics & Visualization

- PDF: `brocher/Data Analytics & Visualization.pdf` (10 pages)
- Route: `/data-analytics-visualization-summer-internship`
- Brochure download: `/brochures/data-analytics-visualization.pdf` (HTTP 200, application/pdf)
- Cover title: Summer Industrial Training on DATA ANALYTICS & VISUALIZATION; tagline: Master the Concepts of Data Analytics

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on Data Analytics & Visualization | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate with stats | Company boilerplate (not course content) |
| 3 | National Level Initiatives photo collage | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | Master the Concepts of Data Analytics: Modules 1-10 with Projects 1-10 | Curriculum and projects section |
| 6 | Capstone Projects 1-5 | Curriculum and projects section |
| 7 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 9 | Certificates (two) | Certification section |
| 10 | Back cover, contact, QR | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Introduction to Data Analytics & Business Context (17 topics)
2. Data Fundamentals & Excel Basics (14 topics)
3. Advanced Excel for Analytics & Reporting (9 topics)
4. SQL for Data Analytics (16 topics)
5. Python for Data Analytics (10 topics)
6. Data Cleaning & Preparation Techniques (8 topics)
7. Exploratory Data Analysis (EDA) (8 topics)
8. Data Visualization & BI Tools (9 topics)
9. Business Analytics & Reporting (8 topics)
10. Analytics Best Practices & Career Readiness (8 topics)

### Projects

1. Project 1: Business Problem Understanding
2. Project 2: Excel Data Cleaning
3. Project 3: Excel Sales Analysis Dashboard
4. Project 4: Insight Discovery through EDA
5. Project 5: Python Data Processing
6. Project 6: Data Preparation Strategy
7. Project 7: EDA Insight Report
8. Project 8: BI Dashboard Project
9. Project 9: Business Performance Report
10. Project 10: End-to-End Data Analytics Case Study
11. Capstone Project 1: Sales Performance Analysis
12. Capstone Project 2: Customer Behavior Analysis
13. Capstone Project 3: Marketing Campaign Analysis
14. Capstone Project 4: Operations & KPI Dashboard
15. Capstone Project 5: Industry-Level Data Analytics Project

### Technologies (11)

Excel, VLOOKUP, XLOOKUP, INDEX-MATCH, Pivot Tables, SQL, Python, NumPy, Pandas, Power BI, Tableau

### Notes

- Roadmap is the Data Analytics lifecycle printed in Module 1.
- Project bullet order inside two-column boxes follows the reading order of the layout.

### Missing or unreadable

- None in course content.

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Data Science with Machine Learning & AI

- PDF: `brocher/Data Science with Machine Learning & AI.pdf` (10 pages)
- Route: `/data-science-machine-learning-ai-summer-internship`
- Brochure download: `/brochures/data-science-machine-learning-ai.pdf` (HTTP 200, application/pdf)
- Cover title: Summer Industrial Training on DATA SCIENCE WITH MACHINE LEARNING & AI; tagline: Master the Concepts of Data Science with ML & AI

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on Data Science with Machine Learning & AI | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate and stats | Company boilerplate (not course content) |
| 3 | National Level Initiatives photos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | Curriculum: 10 modules with learning outcomes and 10 interleaved projects | Curriculum and projects section |
| 6 | 5 Capstone Projects | Curriculum and projects section |
| 7 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 9 | Two certificates | Certification section |
| 10 | Back cover, contact, QR | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Introduction to Data Science, Machine Learning & AI (8 topics)
2. Python Programming for Data Science (7 topics)
3. Data Analysis with NumPy & Pandas (6 topics)
4. Exploratory Data Analysis (EDA) (6 topics)
5. Statistics for Data Science (7 topics)
6. Machine Learning Fundamentals (6 topics)
7. Supervised Machine Learning (7 topics)
8. Unsupervised Machine Learning (5 topics)
9. Artificial Intelligence Concepts (7 topics)
10. Model Deployment, Ethics & Best Practices (6 topics)

### Projects

1. Project 1: Business Problem Framing
2. Project 2: Python-Based Data Processing
3. Project 3: Data Cleaning & Preparation
4. Project 4: Insight Discovery through EDA
5. Project 5: Statistical Decision Support
6. Project 6: ML Feasibility Assessment
7. Project 7: Predictive Modeling
8. Project 8: Customer Segmentation
9. Project 9: AI Use-Case Design
10. Project 10: End-to-End ML Workflow
11. Capstone Project 1: Customer Churn Prediction
12. Capstone Project 2: Customer Segmentation & Profiling
13. Capstone Project 3: Sales / Demand Forecasting
14. Capstone Project 4: AI-Based Recommendation System
15. Capstone Project 5: Business-First Data Science Project

### Technologies (16)

Python, NumPy, Pandas, CSV, Excel, JSON, Linear Regression, Logistic Regression, Decision Trees, K-Nearest Neighbors, Naive Bayes, K-Means, Hierarchical Clustering, Natural Language Processing, Computer Vision, Deep Learning

### Notes

- Roadmap is the Data Science lifecycle printed in Module 1.
- Brochure names no software tools beyond Python, NumPy and Pandas; algorithm and AI concept names are listed as technologies.

### Missing or unreadable

- Page 9 certificate body text is blurred/faded (course title on certificate not fully legible)

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## LINUX System Administration

- PDF: `brocher/Linux Admin.pdf` (9 pages)
- Route: `/linux-system-administration-summer-internship`
- Brochure download: `/brochures/linux-administration.pdf` (HTTP 200, application/pdf)
- Cover title: LINUX V9 ADMINISTRATION; tagline: Master the Concepts of Linux Admin

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on LINUX V9 ADMINISTRATION, LinuxWorld logo, illustration, contacts | Hero title, tagline, roadmap where printed |
| 2 | About Us, Present/Future, four statistics | Company boilerplate (not course content) |
| 3 | National Level Initiatives photo collage (no text beyond heading) | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | Curriculum 'Master the Concepts of Linux Admin': 15 modules with learning outcomes and 3 mini projects | Curriculum and projects section |
| 6 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 7 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Certificates (two) sample | Certification section |
| 9 | Back cover with contact details and QR code | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Linux Fundamentals (5 topics)
2. Installation & Lab Setup (7 topics)
3. Basic Linux Commands (4 topics)
4. Process & Service Management (4 topics)
5. Linux File System (5 topics)
6. Shell Variables & Environment (4 topics)
7. Text Editors (4 topics)
8. Input/Output & Pipes (3 topics)
9. Archiving & Backup (3 topics)
10. User & Group Management (4 topics)
11. Permissions & Security (5 topics)
12. Shell Scripting (5 topics)
13. Storage & Disk Management (4 topics)
14. Networking in Linux (5 topics)
15. Capstone Project - Shell Scripting (4 topics)

### Projects

1. Mini Project 1: Design a directory hierarchy and perform file operations (copy, move, delete, rename)
2. Mini Project 2: Create a basic calculator script & automate user creation using variables
3. Mini Project 3: Capture command outputs into files and merge/analyze using pipes

### Technologies (45)

Linux, RHEL, RHEL 10, Ubuntu, CentOS Stream, Oracle VirtualBox, Bash, systemctl, ps, top, htop, kill, vi/vim, nano, tar, gzip, bzip2, xz, useradd, usermod, passwd, groupadd, groupmod, sudo, chown, chgrp, ACL, nmcli, ip, SSH, ping, netstat, ss, mount, umount, df, du, lsblk, DNS, DHCP, MBR, GPT, Shell Scripting, Cloud, DevOps

### Notes

- Cover title prints "LINUX V9 ADMINISTRATION"; the site uses "Linux Administration" in the hero.
- Module 15 is "Capstone Project - Shell Scripting" with topics and no printed learning outcome; it is kept as a module.
- Mini projects have no separate names; the printed sentence is used as the title.
- Roadmap built from the cover flow (Install > Configure > Monitor > Secure > Automate > Backup).

### Missing or unreadable

- Page 8: text on the certificate sample and the letter is blurred/faint; only the legible parts were transcribed

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## MERN Full Stack Web Development

- PDF: `brocher/MERN - Full Stack Web Development.pdf` (10 pages)
- Route: `/mern-stack-web-development-summer-internship`
- Brochure download: `/brochures/mern-full-stack-web-development.pdf` (HTTP 200, application/pdf)
- Cover title: MERN - FULL STACK WEB DEVELOPMENT; tagline: Master the Concepts of Web Development

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover with MERN title and logos | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate and stats | Company boilerplate (not course content) |
| 3 | National Level Initiatives photo collage | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, audience, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | Long page: 10 modules with 10 mini projects | Curriculum and projects section |
| 6 | 5 Capstone Projects | Curriculum and projects section |
| 7 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 9 | Two certificates | Certification section |
| 10 | Back cover, contact, QR | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Web & Internet Fundamentals (8 topics)
2. HTML5 – Web Page Structure (7 topics)
3. CSS3 – Styling & Responsive Design (8 topics)
4. JavaScript Fundamentals (8 topics)
5. Advanced JavaScript (ES6+) (6 topics)
6. Git & GitHub – Version Control (6 topics)
7. Backend Development with Node.js (7 topics)
8. Express.js & REST APIs (7 topics)
9. Database Integration – MongoDB (6 topics)
10. Authentication, Deployment & Best Practices (7 topics)

### Projects

1. Project 1: Website Architecture Analysis
2. Project 2: Multi-Page Static Website
3. Project 3: Responsive Business Website
4. Project 4: Interactive Web Application
5. Project 5: JavaScript Feature Builder
6. Project 6: Git Collaboration Project
7. Project 7: Backend Server Development
8. Project 8: RESTful API Project
9. Project 9: Database-Driven Backend
10. Project 10: Authentication, Deployment & Best Practices
11. Capstone Project 1: Personal Portfolio Website
12. Capstone Project 2: CRUD Management System
13. Capstone Project 3: E-Commerce / Booking Application
14. Capstone Project 4: Admin Dashboard Application
15. Capstone Project 5: Industry-Level Full Stack Application

### Technologies (26)

HTML5, CSS3, Flexbox, CSS Grid, JavaScript, ES6+, DOM, Promises, async/await, localStorage, sessionStorage, Git, GitHub, Node.js, NPM, Express.js, REST API, MongoDB, JWT, HTTP, HTTPS, SSL, DNS, MVC, Role-Based Access Control, React (cover logo only)

### Notes

- No module in the brochure covers React (it appears only as a logo on the covers). React is not listed as a covered technology and the copy does not claim it.
- Mini project titles are the printed banner titles.

### Missing or unreadable

- p9: text on the certificate samples is faded/blurred (second certificate body blurred); not course-specific

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Python Programming

- PDF: `brocher/Python Programming.pdf` (9 pages)
- Route: `/python-programming-summer-internship`
- Brochure download: `/brochures/python-programming.pdf` (HTTP 200, application/pdf)
- Cover title: PYTHON PROGRAMMING; tagline: Master the Concepts of Python Programming

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on PYTHON PROGRAMMING, LinuxWorld logo, phone numbers, summerinternship.in | Hero title, tagline, roadmap where printed |
| 2 | About Us boilerplate, The Present / The Future, statistics | Company boilerplate (not course content) |
| 3 | National Level Initiatives photo collage | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | Course roadmap: Modules 1-14 with learning outcomes, 8 mini projects, Module 15 capstone | Curriculum and projects section |
| 6 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 7 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Two certificates | Certification section |
| 9 | Back cover with contact details and QR code | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Introduction to Python (4 topics)
2. Python Basics & Data Types (4 topics)
3. Operators & Expressions (3 topics)
4. Control Flow (4 topics)
5. Strings & String Handling (4 topics)
6. Lists & Tuples (3 topics)
7. Dictionaries & Sets (3 topics)
8. Functions (4 topics)
9. File Handling (3 topics)
10. Exception Handling (2 topics)
11. Modules & Libraries (2 topics)
12. Object-Oriented Programming (4 topics)
13. Python Automation Basics (3 topics)
14. Communication using Python (4 topics)

### Projects

1. Mini Project 1: Number Guessing Game with attempts tracking
2. Mini Project 2: Password Strength Checker
3. Mini Project 3: To-Do List Manager (CLI-based)
4. Mini Project 4: Calculator using Functions
5. Mini Project 5: Student Record File System
6. Mini Project 6: Bank Account System
7. Mini Project 7: Bulk File Organizer
8. Mini Project 8: Automated Notification Sender
9. Module 15 - Capstone Project: Student Management System (CLI-Based)

### Technologies (8)

Python, Anaconda, SMTP, WhatsApp, SMS APIs, OS module, Lambda functions, f-strings

### Notes

- Mini projects have titles only (no bullet points).
- "Module 15 - Capstone Project: Student Management System (CLI-Based)" is shown as the capstone project after Module 14.
- Module 13 first bullet printed as "t OS module"; corrected to "OS module".

### Missing or unreadable

- Page 8: certificate course title text and the letter body are faded/blurred in the print itself

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Salesforce Administration

- PDF: `brocher/Salesforce Administration.pdf` (10 pages)
- Route: `/salesforce-administration-summer-internship`
- Brochure download: `/brochures/salesforce-administration.pdf` (HTTP 200, application/pdf)
- Cover title: Summer Industrial Training on SALESFORCE ADMINISTRATION; tagline: Master the Concepts of Data Analytics

### Page-by-page mapping

| Page | Content | Used on the website |
|---|---|---|
| 1 | Cover: Summer Industrial Training on SALESFORCE ADMINISTRATION | Hero title, tagline, roadmap where printed |
| 2 | About Us | Company boilerplate (not course content) |
| 3 | National Level Initiatives photos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 4 | Golden Ticket highlights, eligibility, 8 benefits | Stats, outcomes, Who should join (site values kept, see conflicts) |
| 5 | 12 modules with learning outcomes and 12 mini projects | Curriculum and projects section |
| 6 | 3 Capstone Projects | Curriculum and projects section |
| 7 | Alumni company logos | Not course-specific (alumni, testimonials, initiatives or contact) |
| 8 | Testimonials | Not course-specific (alumni, testimonials, initiatives or contact) |
| 9 | Certificates | Certification section |
| 10 | Back cover / contact | Hero title, tagline, roadmap where printed |

### Curriculum modules

1. Salesforce Overview & Fundamentals (5 topics)
2. Salesforce Objects & Data Modeling (5 topics)
3. User Management & Security (8 topics)
4. Salesforce Automation (4 topics)
5. Data Management (7 topics)
6. Reports & Dashboards (7 topics)
7. Salesforce Chatter & Collaboration (4 topics)
8. Lightning Components & UI Customization (6 topics)
9. Sales Cloud & Service Cloud (13 topics)
10. Advanced Salesforce Concepts (3 topics)
11. Salesforce Analytics & AI Overview (3 topics)
12. Career & Certification Guidance (3 topics)

### Projects

1. Project 1: Project 1
2. Project 2: Project 2
3. Project 3: Project 3
4. Project 4: Project 4
5. Project 5: Project 5
6. Project 6: Project 6
7. Project 7: Project 7
8. Project 8: Project 8
9. Project 9: Project 9
10. Project 10: Project 10
11. Project 11: Project 11
12. Project 12: Project 12
13. Capstone Project 1: Lead-to-Opportunity Sales Pipeline
14. Capstone Project 2: Case Management & Customer Support System
15. Capstone Project 3: Salesforce Analytics & Dashboard for Business Insights

### Technologies (21)

Salesforce, Sales Cloud, Service Cloud, Lightning Components, Lightning Pages, Schema Builder, Workflow Rules, Process Builder, Approval Process, Data Import Wizard, Data Loader, Sandbox, Chatter, AppExchange, Change Sets, Knowledge Base, Web-to-Lead, Web-to-Case, Salesforce Einstein, Cloud Computing, CRM

### Notes

- Page 5 header is a copy-paste error in the brochure ("Data Analytics Pro" / "Master the Concepts of Data Analytics"). The site uses "Master the Concepts of Salesforce Administration".
- Mini projects 1-12 have no printed titles; cards show the label and printed tasks only.
- Course image is the brochure cover (public/assets/Projects/Salesforce.jpg) because no Salesforce course image existed.

### Missing or unreadable

- Page 5 was a very tall image downscaled; module text was legible but learning outcomes may have minor wording errors
- Page 9 certificate samples are blurred; only header text readable

Verification status: all modules, topics, learning outcomes and projects implemented and counted in the rendered page.

## Conflicts between the brochures and the live website

Commercial and time-sensitive values set on the live site were kept. The brochures say:

| Item | Brochures | Website (kept) |
|---|---|---|
| Duration | Cloud, Cyber: 60/90 Days. DA, DS, Linux, MERN, Python, Salesforce: 45/60 Days; benefit list "30 / 45 / 60 Days" | Hero chip "45/60/90 Days", stat card "6/8 Weeks", benefits "45/60/90 Days" (as requested earlier) |
| Training starts | May / June | May / June / July |
| Program rating | 9.9/10 (Cloud, Cyber), 9.6/10 (others) | Replaced by "Internship Certificate" card (as requested earlier) |
| Eligibility | 3rd and final year (Cloud, Cyber); 2nd, 3rd and final year (others) | 1st, 2nd, 3rd and final year (as requested earlier) |
| Modes | Online & Offline | Online & Offline (FAQ encourages offline) |

Other notes:

- The site duration is inconsistent with itself ("6/8 Weeks" stat card vs "45/60/90 Days" chip and benefits). Both values came from earlier requests; please confirm one.
- Prices: Data Analytics, Linux, Cyber Security and Salesforce have no entry in `data.ts`, so they show the placeholder price (Rs 5,500 / 8,000) and Apply Now opens `/application-form` instead of a Razorpay link. Brochures contain no prices.
- Brochures list placement stories with salary figures and alumni company logos. These were not added to course pages.
- No brochure contains a careers / job roles section. Only the "Top 1% <role>" headline is used, as a "Career goal" line.
- Mastering GenAI and Java Programming have no brochure in `brocher/`; their pages were not changed and their Download Brochure buttons still point to placeholder URLs.

## Testing

- `npx tsc --noEmit`: pass. `npm run lint`: 0 errors (existing warnings only). `npm run build`: pass, 20 static pages including 10 course pages and `sitemap.xml`.
- Production server (`next start`) with headless Chrome over the DevTools protocol: 8 brochure course pages x 6 widths (375, 390, 768, 1024, 1440, 1920 px) = 48 runs. No horizontal scrolling, no off-screen elements, no clipped headings, no broken images, no console errors or hydration warnings.
- All 8 PDFs return HTTP 200 `application/pdf`. All 10 homepage course links return 200. Apply targets are the existing Razorpay links or `/application-form`.
- Not tested: brochure lead form submission, application form submission and payments (these would create real Google Sheet rows, emails or payments).
