// Course content extracted from the official LinuxWorld PDF brochures in /brocher.
// Generated once during development (do not parse PDFs at runtime). Public copies live in
// /public/brochures. Edit here to change curriculum, projects or tools of a brochure course.
// Topics ending with ":" are sub-headings inside a module, as printed in the brochure.

export type BrochureModule = [title: string, topics: string[], outcome: string];
export type BrochureProject = [title: string, points: string[], label: string];

export interface BrochureCourse {
  pdf: string; // original file name in /brocher
  pages: number;
  url: string; // public download URL
  title: string; // title as printed on the cover
  tagline: string;
  targetRole: string; // role named in the brochure headline ("Top 1% ...")
  tech: string[];
  modules: BrochureModule[];
  projects: BrochureProject[];
  projectsAfter: Record<number, number[]>; // module number -> project numbers shown after it
  roadmap?: { title: string; steps: string[] };
}

export const BROCHURES = {
  cyber: {
    "pdf": "Cyber Security & Ethical Hacking.pdf",
    "pages": 22,
    "url": "/brochures/cyber-security-ethical-hacking.pdf",
    "title": "Ethical Hacking & Cyber Security",
    "tagline": "Master the Concepts of Cyber Security",
    "targetRole": "",
    "tech": [
      "Kali Linux",
      "VMware",
      "VirtualBox",
      "Linux",
      "Windows",
      "TCP/IP",
      "OSI Model",
      "WHOIS",
      "DNS",
      "Google dorking",
      "theHarvester",
      "Sherlock",
      "Nmap",
      "Gobuster",
      "SMB",
      "FTP",
      "SSH",
      "Nessus",
      "OpenVAS",
      "Metasploit Framework",
      "SUID",
      "sudo",
      "OWASP Top 10",
      "SQL Injection",
      "XSS",
      "CSRF",
      "Burp Suite",
      "DVWA",
      "WebGoat",
      "Hydra",
      "Hashcat",
      "Wireshark",
      "Aircrack-ng",
      "WPA/WPA2",
      "Python",
      "Msfvenom",
      "Kerberos",
      "Active Directory",
      "HackerOne",
      "Bugcrowd",
      "TOR",
      "Proxychains",
      "VPN",
      "AWS",
      "S3",
      "IAM",
      "APK",
      "SIEM"
    ],
    "modules": [
      [
        "Foundations of Cybersecurity & Ethical Hacking",
        [
          "Introduction to Cybersecurity & Ethical Hacking",
          "Types of Hackers & Attack Lifecycle",
          "Legal & Ethical Concepts",
          "Cyber Kill Chain"
        ],
        "Learners will understand cybersecurity fundamentals and attack lifecycle."
      ],
      [
        "Networking & OS Fundamentals",
        [
          "TCP/IP, OSI Model",
          "Ports, Protocols",
          "Windows vs Linux",
          "Basic troubleshooting"
        ],
        "Learners will understand networking from an attacker perspective."
      ],
      [
        "Lab Setup & Linux Essentials",
        [
          "Kali Linux setup",
          "Virtualization (VMware/VirtualBox)",
          "Linux commands & permissions",
          "File system & process management"
        ],
        "Learners will build a hacking lab and use Linux effectively."
      ],
      [
        "Information Gathering & Reconnaissance",
        [
          "OSINT techniques",
          "WHOIS, DNS, Google dorking",
          "theHarvester, Sherlock",
          "Subdomain enumeration"
        ],
        "Learners will collect target information effectively."
      ],
      [
        "Scanning & Enumeration",
        [
          "Nmap (advanced scanning)",
          "Service detection",
          "SMB, FTP, SSH enumeration",
          "Gobuster"
        ],
        "Learners will identify attack surface and vulnerabilities."
      ],
      [
        "Vulnerability Analysis",
        [
          "Nessus/OpenVAS",
          "CVE & exploit mapping",
          "Risk analysis"
        ],
        "Learners will identify and prioritize vulnerabilities."
      ],
      [
        "System Hacking & Exploitation",
        [
          "Metasploit Framework",
          "Exploiting services",
          "Reverse & Bind shells"
        ],
        "Learners will gain system access using exploits."
      ],
      [
        "Privilege Escalation",
        [
          "Windows & Linux escalation",
          "SUID, sudo misconfig",
          "Token abuse"
        ],
        "Learners will collect target information effectively."
      ],
      [
        "Post Exploitation & Persistence",
        [
          "Maintaining access",
          "Credential harvesting",
          "Lateral movement basics"
        ],
        "Learners will control compromised systems."
      ],
      [
        "Web Application Hacking (OWASP Top 10)",
        [
          "SQL Injection",
          "XSS",
          "Broken Access Control",
          "Authentication flaws"
        ],
        "Learners will perform advanced web attacks."
      ],
      [
        "Advanced Web Attacks",
        [
          "CSRF",
          "File upload vulnerabilities",
          "Business logic flaws",
          "Burp Suite Intruder"
        ],
        "Learners will perform advanced web attacks."
      ],
      [
        "Password Attacks & Cracking",
        [
          "Hydra",
          "Hashcat",
          "Wordlists"
        ],
        "Learners will perform password attacks."
      ],
      [
        "Network Attacks (Practical)",
        [
          "ARP Spoofing (MITM)",
          "Packet sniffing (Wireshark)",
          "Session hijacking"
        ],
        "Learners will perform network-level attacks."
      ],
      [
        "Wireless Security",
        [
          "Monitor mode",
          "Deauthentication attack",
          "Aircrack-ng",
          "WPA/WPA2 cracking"
        ],
        "Learners will perform wireless attacks."
      ],
      [
        "Python for Cybersecurity",
        [
          "Scripting basics",
          "Port scanner",
          "Brute force tool",
          "Automation"
        ],
        "Learners will build custom hacking tools."
      ],
      [
        "Advanced Exploitation",
        [
          "Buffer overflow basics",
          "Shellcode",
          "Exploit modification"
        ],
        "Learners will understand deeper exploitation concepts."
      ],
      [
        "Payload Development & Evasion",
        [
          "Msfvenom advanced",
          "AV bypass basics",
          "Obfuscation"
        ],
        "Learners will create undetectable payloads."
      ],
      [
        "Active Directory Security",
        [
          "AD Enumeration",
          "Kerberos attacks",
          "Lateral movement"
        ],
        "Learners will attack enterprise environments."
      ],
      [
        "Bug Bounty & Real-World Hacking",
        [
          "Recon methodology",
          "HackerOne/Bugcrowd",
          "Reporting vulnerabilities"
        ],
        "Learners will start real-world hacking."
      ],
      [
        "Anonymity & OPSEC",
        [
          "TOR",
          "Proxychains",
          "VPN"
        ],
        "Learners will stay anonymous while testing."
      ],
      [
        "Cloud Security (AWS Basics)",
        [
          "S3 misconfigurations",
          "IAM issues",
          "Cloud attack surface"
        ],
        "Learners will identify cloud vulnerabilities."
      ],
      [
        "Mobile Security (Basics)",
        [
          "APK analysis",
          "Mobile vulnerabilities"
        ],
        "Learners will understand mobile security basics."
      ],
      [
        "Malware Analysis (Basic)",
        [
          "Static vs dynamic analysis",
          "Behavior analysis"
        ],
        "Learners will analyze malware safely."
      ],
      [
        "Blue Team & Defensive",
        [
          "SIEM basics",
          "Log analysis",
          "Incident response"
        ],
        "Learners will understand defense mechanisms."
      ],
      [
        "CTF & Reporting",
        [
          "Capture The Flag challenges",
          "Report writing"
        ],
        "Learners will document findings professionally."
      ]
    ],
    "projects": [
      [
        "Setup a Complete Ethical Hacking Lab Environment",
        [],
        "Mini Project 1"
      ],
      [
        "Perform Complete Recon + Enumeration on Target Machine",
        [],
        "Mini Project 2"
      ],
      [
        "Exploit a Vulnerable Machine using Metasploit",
        [],
        "Mini Project 3"
      ],
      [
        "Perform Full Attack Chain (Recon → Exploit → PrivEsc)",
        [],
        "Mini Project 4"
      ],
      [
        "Exploit a Vulnerable Web Application (DVWA/WebGoat)",
        [],
        "Mini Project 5"
      ],
      [
        "Perform MITM Attack in Lab Environment",
        [],
        "Mini Project 6"
      ],
      [
        "Build a Python Port Scanner / Brute Forcer",
        [],
        "Mini Project 7"
      ],
      [
        "Generate & Test Custom Payload with Evasion",
        [],
        "Mini Project 8"
      ],
      [
        "Perform Bug Bounty Style Recon on Live Target (Safe Scope)",
        [],
        "Mini Project 9"
      ],
      [
        "Find Misconfigured S3 Bucket (Lab Simulation)",
        [],
        "Mini Project 10"
      ],
      [
        "Analyze Security Logs & Detect Attack Pattern",
        [],
        "Mini Project 11"
      ],
      [
        "Solve Mini CTF Challenge & Submit Report",
        [],
        "Mini Project 12"
      ],
      [
        "Full Penetration Testing Project",
        [
          "Perform end-to-end attack (Recon → Exploit → Report)",
          "Identify vulnerabilities in system & web app",
          "Submit professional pentest report"
        ],
        "Capstone Project 1"
      ],
      [
        "Bug Bounty Simulation Project",
        [
          "Perform real-world recon methodology",
          "Identify vulnerabilities in safe targets",
          "Write responsible disclosure report"
        ],
        "Capstone Project 2"
      ],
      [
        "Enterprise Network Attack Simulation",
        [
          "Simulate Active Directory attack",
          "Perform lateral movement & privilege escalation",
          "Demonstrate complete attack chain"
        ],
        "Capstone Project 3"
      ]
    ],
    "projectsAfter": {
      "3": [
        1
      ],
      "5": [
        2
      ],
      "7": [
        3
      ],
      "9": [
        4
      ],
      "11": [
        5
      ],
      "13": [
        6
      ],
      "15": [
        7
      ],
      "17": [
        8
      ],
      "19": [
        9
      ],
      "21": [
        10
      ],
      "24": [
        11
      ],
      "25": [
        12,
        13,
        14,
        15
      ]
    },
    "roadmap": {
      "title": "Attack & Defense Workflow",
      "steps": [
        "Scan",
        "Analyze",
        "Exploit",
        "Secure",
        "Defend",
        "Monitor"
      ]
    }
  },
  da: {
    "pdf": "Data Analytics & Visualization.pdf",
    "pages": 10,
    "url": "/brochures/data-analytics-visualization.pdf",
    "title": "Summer Industrial Training on DATA ANALYTICS & VISUALIZATION",
    "tagline": "Master the Concepts of Data Analytics",
    "targetRole": "Data Analyst",
    "tech": [
      "Excel",
      "VLOOKUP",
      "XLOOKUP",
      "INDEX-MATCH",
      "Pivot Tables",
      "SQL",
      "Python",
      "NumPy",
      "Pandas",
      "Power BI",
      "Tableau"
    ],
    "modules": [
      [
        "Introduction to Data Analytics & Business Context",
        [
          "What Data Analytics means in modern organizations",
          "How companies use data to make decisions",
          "Difference between:",
          "Data Analytics",
          "Data Science",
          "Business Intelligence",
          "Role & responsibilities of a Data Analyst",
          "Daily tasks of a Data Analyst in industry",
          "Types of Analytics in detail:",
          "Descriptive (What happened?)",
          "Diagnostic (Why did it happen?)",
          "Predictive (What will happen?)",
          "Prescriptive (What should be done?)",
          "Data Analytics lifecycle:",
          "Business Problem → Data Collection → Data Cleaning → Analysis → Insight → Decision",
          "Industries using Data Analytics (Retail, Finance, Healthcare, Marketing, Operations)",
          "Why data-driven decisions outperform gut feeling"
        ],
        "Students will understand how data analytics helps organizations make informed, data-driven decisions."
      ],
      [
        "Data Fundamentals & Excel Basics",
        [
          "Understanding data types:",
          "Numerical",
          "Categorical",
          "Date & Time",
          "Structured vs Semi-Structured vs Unstructured data",
          "Rows, columns, records & attributes",
          "Common data quality issues",
          "Introduction to Excel as an analytics tool",
          "Sorting & filtering techniques",
          "Conditional formatting for analysis",
          "Basic Excel formulas:",
          "SUM, AVERAGE, COUNT",
          "IF, AND, OR",
          "Data validation rules"
        ],
        "Students will be able to organize, analyze, and validate data using Excel for basic analytics tasks."
      ],
      [
        "Advanced Excel for Analytics & Reporting",
        [
          "Logical functions in detail",
          "Lookup functions (VLOOKUP, XLOOKUP, INDEX-MATCH)",
          "Text functions for cleaning data",
          "Date & time functions",
          "Pivot Tables ? deep dive",
          "Pivot Charts",
          "Grouping & filtering data in pivots",
          "Creating summary reports",
          "Excel dashboard fundamentals"
        ],
        "Students will be able to analyze, summarize, and visualize data in Excel, and create interactive dashboards for reporting."
      ],
      [
        "SQL for Data Analytics",
        [
          "Why databases are used in analytics",
          "Introduction to relational databases",
          "Tables, rows, columns & keys",
          "Basic SQL queries:",
          "SELECT",
          "WHERE",
          "ORDER BY",
          "Filtering & sorting data",
          "Aggregate functions:",
          "COUNT, SUM, AVG, MIN, MAX",
          "GROUP BY & HAVING",
          "Joins explained with use cases:",
          "INNER JOIN",
          "LEFT JOIN",
          "RIGHT JOIN",
          "Subqueries & nested queries"
        ],
        "Students will be able to retrieve, filter, summarize, and combine data from relational databases using SQL queries."
      ],
      [
        "Python for Data Analytics",
        [
          "Why Python is used in analytics",
          "Python basics & syntax",
          "Variables & data types",
          "Conditional logic & loops",
          "Functions & reusable code",
          "File handling",
          "Introduction to NumPy",
          "Introduction to Pandas",
          "Reading CSV & Excel data",
          "Basic data manipulation"
        ],
        "Students will be able to use Python for reading, manipulating, and analyzing data for business insights."
      ],
      [
        "Data Cleaning & Preparation Techniques",
        [
          "Importance of clean data",
          "Handling missing values (drop, fill, replace)",
          "Duplicate detection & removal",
          "Outlier identification",
          "Data type corrections",
          "Standardization & normalization",
          "Data consistency checks",
          "Creating reusable data cleaning steps"
        ],
        "Students will be able to clean and preprocess datasets to prepare them for accurate analysis."
      ],
      [
        "Exploratory Data Analysis (EDA)",
        [
          "Purpose of EDA",
          "Descriptive statistics",
          "Understanding data distribution",
          "Trend & pattern analysis",
          "Correlation analysis",
          "Identifying business insights",
          "Asking the right questions from data",
          "Storytelling with numbers"
        ],
        "Students will be able to explore datasets, identify patterns, and generate actionable insights for business decisions."
      ],
      [
        "Data Visualization & BI Tools",
        [
          "Principles of effective data visualization",
          "Choosing the right chart for data",
          "KPIs & metrics design",
          "Dashboard design best practices",
          "Introduction to Power BI / Tableau",
          "Connecting data sources",
          "Creating interactive visuals",
          "Filters & slicers",
          "Publishing dashboards"
        ],
        "Students will be able to create interactive dashboards and visualize data to communicate business insights effectively."
      ],
      [
        "Business Analytics & Reporting",
        [
          "Understanding business KPIs in depth",
          "Revenue, growth & profitability metrics",
          "Customer metrics (retention, churn)",
          "Cohort analysis basics",
          "Operational metrics",
          "Reporting for stakeholders",
          "Data storytelling for management",
          "Decision-oriented reporting"
        ],
        "Students will be able to analyze business metrics and create insightful reports to support data-driven decision-making."
      ],
      [
        "Analytics Best Practices & Career Readiness",
        [
          "End-to-end analytics workflow",
          "Data ethics & privacy",
          "Documentation standards",
          "Version control basics for analysts",
          "Presentation skills",
          "Interview preparation",
          "Resume & portfolio building",
          "How to explain projects in interviews"
        ],
        "Students will be able to complete analytics projects end-to-end, follow professional standards, and present their work confidently for career opportunities."
      ]
    ],
    "projects": [
      [
        "Business Problem Understanding",
        [
          "Choose a real business problem",
          "Identify what questions data should answer",
          "Understand business goals",
          "Define expected analytical output"
        ],
        "Project 1"
      ],
      [
        "Excel Data Cleaning",
        [
          "Clean a raw business dataset",
          "Apply data validation rules",
          "Handle missing and incorrect values",
          "Prepare analysis-ready Excel file"
        ],
        "Project 2"
      ],
      [
        "Excel Sales Analysis Dashboard",
        [
          "Analyze sales dataset",
          "Identify trends & top performers",
          "Create pivot tables",
          "Build management-level dashboard"
        ],
        "Project 3"
      ],
      [
        "Insight Discovery through EDA",
        [
          "Write SQL queries on business data",
          "Generate analytical insights using SQL",
          "Join multiple tables"
        ],
        "Project 4"
      ],
      [
        "Python Data Processing",
        [
          "Load dataset using Pandas",
          "Clean & transform data",
          "Generate analysis output using Python"
        ],
        "Project 5"
      ],
      [
        "Data Preparation Strategy",
        [
          "Define cleaning rules",
          "Prepare clean dataset for analysis",
          "Apply transformations"
        ],
        "Project 6"
      ],
      [
        "EDA Insight Report",
        [
          "Perform EDA on real dataset",
          "Convert analysis into business insights",
          "Identify trends, risks & opportunities"
        ],
        "Project 7"
      ],
      [
        "BI Dashboard Project",
        [
          "Design interactive dashboard",
          "Present insights clearly",
          "Visualize KPIs"
        ],
        "Project 8"
      ],
      [
        "Business Performance Report",
        [
          "Define KPIs",
          "Analyze business performance",
          "Prepare executive-level report"
        ],
        "Project 9"
      ],
      [
        "End-to-End Data Analytics Case Study",
        [
          "Business problem → Data → Analysis → Insight",
          "Insight presentation",
          "Final report preparation"
        ],
        "Project 10"
      ],
      [
        "Sales Performance Analysis",
        [
          "Sales trend analysis",
          "Region-wise performance",
          "Growth & decline insights",
          "Business recommendations"
        ],
        "Capstone Project 1"
      ],
      [
        "Customer Behavior Analysis",
        [
          "Customer segmentation",
          "Purchase patterns",
          "Retention & churn insights"
        ],
        "Capstone Project 2"
      ],
      [
        "Marketing Campaign Analysis",
        [
          "Campaign metrics analysis",
          "ROI calculation",
          "Channel effectiveness"
        ],
        "Capstone Project 3"
      ],
      [
        "Operations & KPI Dashboard",
        [
          "Operational KPIs",
          "Interactive BI dashboard",
          "Management insights"
        ],
        "Capstone Project 4"
      ],
      [
        "Industry-Level Data Analytics Project",
        [
          "Real-world business problem",
          "Excel + SQL + Python + BI tools",
          "End-to-end analytics execution",
          "Insight-driven recommendations"
        ],
        "Capstone Project 5"
      ]
    ],
    "projectsAfter": {
      "1": [
        1
      ],
      "2": [
        2
      ],
      "3": [
        3
      ],
      "4": [
        4
      ],
      "5": [
        5
      ],
      "6": [
        6
      ],
      "7": [
        7
      ],
      "8": [
        8
      ],
      "9": [
        9
      ],
      "10": [
        10,
        11,
        12,
        13,
        14,
        15
      ]
    },
    "roadmap": {
      "title": "Data Analytics Lifecycle",
      "steps": [
        "Business Problem",
        "Data Collection",
        "Data Cleaning",
        "Analysis",
        "Insight",
        "Decision"
      ]
    }
  },
  ds: {
    "pdf": "Data Science with Machine Learning & AI.pdf",
    "pages": 10,
    "url": "/brochures/data-science-machine-learning-ai.pdf",
    "title": "Summer Industrial Training on DATA SCIENCE WITH MACHINE LEARNING & AI",
    "tagline": "Master the Concepts of Data Science with ML & AI",
    "targetRole": "Data Scientist",
    "tech": [
      "Python",
      "NumPy",
      "Pandas",
      "CSV",
      "Excel",
      "JSON",
      "Linear Regression",
      "Logistic Regression",
      "Decision Trees",
      "K-Nearest Neighbors",
      "Naive Bayes",
      "K-Means",
      "Hierarchical Clustering",
      "Natural Language Processing",
      "Computer Vision",
      "Deep Learning"
    ],
    "modules": [
      [
        "Introduction to Data Science, Machine Learning & AI",
        [
          "What Data Science, Machine Learning, and AI mean in business terms",
          "Difference between Data Science, Data Analytics, Machine Learning, and AI",
          "Role, responsibilities, and expectations of a Data Scientist & ML Engineer",
          "Data Science lifecycle:",
          "Business Problem → Data → Analysis → Model → Insight → Decision",
          "Types of data: Structured, Semi-Structured, Unstructured",
          "Industries using Data Science, ML & AI with real-world use cases",
          "Why data-driven & AI-driven decisions outperform intuition"
        ],
        "Students will understand how Data Science, Machine Learning, and AI create value and support better decision-making."
      ],
      [
        "Python Programming for Data Science",
        [
          "Python fundamentals and syntax",
          "Data types and variables",
          "Conditional statements and loops",
          "Functions and modules",
          "Working with files",
          "Exception handling",
          "Writing clean and reusable Python code"
        ],
        "Students will gain the ability to write structured and efficient Python programs for problem-solving."
      ],
      [
        "Data Analysis with NumPy & Pandas",
        [
          "NumPy arrays and mathematical operations",
          "Pandas Series and DataFrames",
          "Reading data from CSV, Excel, JSON",
          "Data filtering, sorting, and aggregation",
          "Handling missing values and duplicates",
          "Data transformation techniques"
        ],
        "Students will be able to manipulate, clean, and analyze data efficiently using Python libraries."
      ],
      [
        "Exploratory Data Analysis (EDA)",
        [
          "Importance of EDA in Data Science",
          "Descriptive statistics and summaries",
          "Univariate, bivariate, and multivariate analysis",
          "Distribution and trend analysis",
          "Correlation and relationship discovery",
          "Turning analysis into insights"
        ],
        "Students will be able to explore and analyze datasets to uncover patterns and insights for data-driven decision-making."
      ],
      [
        "Statistics for Data Science",
        [
          "Mean, median, variance, standard deviation",
          "Probability fundamentals",
          "Common probability distributions",
          "Correlation vs causation",
          "Hypothesis testing concepts",
          "Confidence intervals",
          "Statistical reasoning in decision-making"
        ],
        "Students will be able to analyze data using basic statistics and probability concepts for decision-making."
      ],
      [
        "Machine Learning Fundamentals",
        [
          "What Machine Learning is and why it is used",
          "Supervised vs unsupervised learning",
          "Regression, classification, clustering (concept level)",
          "Overfitting and underfitting",
          "Model evaluation basics",
          "When Machine Learning should NOT be used"
        ],
        "Students will understand the core concepts of Machine Learning and how it is applied in real-world scenarios."
      ],
      [
        "Supervised Machine Learning",
        [
          "Linear regression",
          "Logistic regression",
          "Decision trees",
          "K-Nearest Neighbors",
          "Naive Bayes",
          "Model training and testing",
          "Performance metrics (accuracy, precision, recall, F1-score)"
        ],
        "Students will be able to implement basic supervised machine learning models and evaluate their performance."
      ],
      [
        "Unsupervised Machine Learning",
        [
          "Clustering concepts",
          "K-Means clustering",
          "Hierarchical clustering",
          "Dimensionality reduction basics",
          "Pattern and segment discovery"
        ],
        "Students will be able to identify patterns and group data effectively using clustering techniques."
      ],
      [
        "Artificial Intelligence Concepts",
        [
          "What Artificial Intelligence is",
          "AI vs Machine Learning vs Deep Learning",
          "Rule-based systems vs learning systems",
          "Natural Language Processing overview",
          "Computer Vision overview",
          "AI use cases in real industries",
          "Ethical AI and bias awareness"
        ],
        "Students will gain a clear understanding of AI, its applications, and ethical considerations in real-world scenarios."
      ],
      [
        "Model Deployment, Ethics & Best Practices",
        [
          "End-to-end ML lifecycle",
          "Basics of model deployment",
          "Monitoring model performance",
          "Data and model versioning",
          "Bias, fairness, and governance",
          "Documentation and best practices"
        ],
        "Students will understand how ML models are built, deployed, monitored, and maintained responsibly in real-world applications."
      ]
    ],
    "projects": [
      [
        "Business Problem Framing",
        [
          "Learn to think like a Data Scientist",
          "Identify a real business problem (churn, fraud, demand, recommendation)",
          "Convert it into a Data Science / ML problem statement",
          "Define: Business objective | Required data | Expected analytical or ML output"
        ],
        "Project 1"
      ],
      [
        "Python-Based Data Processing",
        [
          "Build data logic using Python",
          "Apply business rules and transformations",
          "Read and process datasets",
          "Generate meaningful outputs",
          "Deliverable: Python data processing script"
        ],
        "Project 2"
      ],
      [
        "Data Cleaning & Preparation",
        [
          "Prepare raw data for analysis",
          "Handle missing values, duplicates, & inconsistencies",
          "Inspect dataset structure and columns",
          "Create clean, analysis-ready data",
          "Deliverable: Cleaned dataset with processing steps"
        ],
        "Project 3"
      ],
      [
        "Insight Discovery through EDA",
        [
          "Extract insights that matter",
          "Identify key trends, risks, & opportunities",
          "Perform detailed EDA on a real dataset",
          "Translate findings into business language",
          "Deliverable: EDA insight report (decision-oriented)"
        ],
        "Project 4"
      ],
      [
        "Statistical Decision Support",
        [
          "Validate assumptions using statistics",
          "Apply statistical tests",
          "Frame a business hypothesis",
          "Interpret results correctly",
          "Deliverable: Statistical validation report"
        ],
        "Project 5"
      ],
      [
        "ML Feasibility Assessment",
        [
          "Decide if ML makes sense",
          "Identify suitable ML approach",
          "Check dataset size, structure, and labels",
          "Justify feasibility or rejection",
          "Deliverable: ML feasibility and approach document"
        ],
        "Project 6"
      ],
      [
        "Predictive Modeling",
        [
          "Build prediction models",
          "Evaluate and compare performance",
          "Train supervised ML models",
          "Improve model results",
          "Deliverable: Predictive ML model with evaluation"
        ],
        "Project 7"
      ],
      [
        "Customer Segmentation",
        [
          "Discover hidden patterns",
          "Create customer profiles",
          "Segment customers using clustering",
          "Provide business recommendations",
          "Deliverable: Customer segmentation report"
        ],
        "Project 8"
      ],
      [
        "AI Use-Case Design",
        [
          "Design an AI solution",
          "Select appropriate AI approach",
          "Identify an AI-solvable business problem",
          "Identify risks and ethical concerns",
          "Deliverable: AI solution design document"
        ],
        "Project 9"
      ],
      [
        "End-to-End ML Workflow",
        [
          "Think like a production Data Scientist",
          "Include data, evaluation, and ethics",
          "Design complete ML workflow",
          "Deliverable: End-to-end ML workflow document"
        ],
        "Project 10"
      ],
      [
        "Customer Churn Prediction",
        [
          "Data cleaning and EDA",
          "Supervised ML model",
          "Churn risk analysis",
          "Business recommendations"
        ],
        "Capstone Project 1"
      ],
      [
        "Customer Segmentation & Profiling",
        [
          "Clustering-based segmentation",
          "Customer behavior analysis",
          "Targeting strategy"
        ],
        "Capstone Project 2"
      ],
      [
        "Sales / Demand Forecasting",
        [
          "Time-based data analysis",
          "Trend and seasonality",
          "Forecasting models",
          "Business impact analysis"
        ],
        "Capstone Project 3"
      ],
      [
        "AI-Based Recommendation System",
        [
          "Pattern learning",
          "Recommendation logic",
          "Evaluation strategy"
        ],
        "Capstone Project 4"
      ],
      [
        "Business-First Data Science Project",
        [
          "Start from a real business problem",
          "Apply Data Science, ML, and AI concepts",
          "End-to-end execution",
          "Insights and recommendations",
          "Placement-ready & interview-ready project"
        ],
        "Capstone Project 5"
      ]
    ],
    "projectsAfter": {
      "1": [
        1
      ],
      "2": [
        2
      ],
      "3": [
        3
      ],
      "4": [
        4
      ],
      "5": [
        5
      ],
      "6": [
        6
      ],
      "7": [
        7
      ],
      "8": [
        8
      ],
      "9": [
        9
      ],
      "10": [
        10,
        11,
        12,
        13,
        14,
        15
      ]
    },
    "roadmap": {
      "title": "Data Science Lifecycle",
      "steps": [
        "Business Problem",
        "Data",
        "Analysis",
        "Model",
        "Insight",
        "Decision"
      ]
    }
  },
  linux: {
    "pdf": "Linux Admin.pdf",
    "pages": 9,
    "url": "/brochures/linux-administration.pdf",
    "title": "LINUX V9 ADMINISTRATION",
    "tagline": "Master the Concepts of Linux Admin",
    "targetRole": "Linux Administrator",
    "tech": [
      "Linux",
      "RHEL",
      "RHEL 10",
      "Ubuntu",
      "CentOS Stream",
      "Oracle VirtualBox",
      "Bash",
      "systemctl",
      "ps",
      "top",
      "htop",
      "kill",
      "vi/vim",
      "nano",
      "tar",
      "gzip",
      "bzip2",
      "xz",
      "useradd",
      "usermod",
      "passwd",
      "groupadd",
      "groupmod",
      "sudo",
      "chown",
      "chgrp",
      "ACL",
      "nmcli",
      "ip",
      "SSH",
      "ping",
      "netstat",
      "ss",
      "mount",
      "umount",
      "df",
      "du",
      "lsblk",
      "DNS",
      "DHCP",
      "MBR",
      "GPT",
      "Shell Scripting",
      "Cloud",
      "DevOps"
    ],
    "modules": [
      [
        "Linux Fundamentals",
        [
          "What is Linux? Kernel & OS concept",
          "History and evolution of Linux",
          "Linux distributions overview (RHEL, Ubuntu, CentOS Stream)",
          "Role of Linux in Cloud, DevOps & Servers",
          "CLI vs GUI"
        ],
        "Learners will understand Linux fundamentals, including its kernel & OS concepts, evolution, popular distributions, & its role in cloud, DevOps, & servers, along with differences between CLI and GUI."
      ],
      [
        "Installation & Lab Setup",
        [
          "Introduction to Virtualization",
          "Installing Oracle VirtualBox",
          "Creating Virtual Machines (CPU, RAM, Storage planning)",
          "Installing RHEL 10 step-by-step",
          "Network configuration during installation",
          "Registering RHEL & enabling repositories",
          "Snapshot & clone concepts"
        ],
        "Learners will understand virtualization, set up VirtualBox, create and configure virtual machines, install RHEL, manage networking and repositories, and use snapshots and cloning."
      ],
      [
        "Basic Linux Commands",
        [
          "Structure of Linux commands",
          "File & directory commands (pwd, ls, cd, mkdir, rm, cp, mv)",
          "System utilities (date, uptime, hostname, uname, which, cal, bc)",
          "Help commands (man, --help)"
        ],
        "Learners will understand Linux command structure, use file and directory commands, work with system utilities, and access help using man and --help."
      ],
      [
        "Process & Service Management",
        [
          "Understanding processes",
          "Commands: ps, top, htop, kill",
          "Foreground & background jobs",
          "Managing services using systemctl (start, stop, enable, status)"
        ],
        "Learners will understand processes, manage tasks using commands like ps, top, htop, and kill, handle foreground and background jobs, and control services using systemctl."
      ],
      [
        "Linux File System",
        [
          "Linux directory structure (/, /home, /etc, /var, /usr)",
          "Absolute vs relative paths",
          "File types in Linux",
          "Viewing files (cat, less, head, tail)",
          "Searching files (find, locate)"
        ],
        "Learners will understand the Linux directory structure, work with paths and file types, view file contents, and search for files using basic commands."
      ],
      [
        "Shell Variables & Environment",
        [
          "Environment variables (PATH, HOME, USER)",
          "Creating and exporting variables",
          "Special variables ($0, $$, $?, $USER)",
          "Customizing Bash prompt (.bashrc)"
        ],
        "Learners will manage environment variables, create and export special variables, and customize the Bash prompt in Linux."
      ],
      [
        "Text Editors",
        [
          "Working with vi/vim editor",
          "Modes (insert, command, visual)",
          "Editing, saving, searching text",
          "Nano basics"
        ],
        "Learners will use vi/vim and nano editors, understand modes, and perform basic editing, saving, and text search operations in Linux."
      ],
      [
        "Input/Output & Pipes",
        [
          "Standard input, output, error",
          "Redirection operators (>, >>, <, 2>)",
          "Pipes"
        ],
        "Learners will understand standard input, output, and error, and use redirection and pipes to control data flow in Linux."
      ],
      [
        "Archiving & Backup",
        [
          "tar command (create, extract, list)",
          "Compression (gzip, bzip2, xz)",
          "Backup strategies and scheduling basics"
        ],
        "Learners will use tar and compression tools, and understand basic backup and scheduling techniques in Linux."
      ],
      [
        "User & Group Management",
        [
          "User concepts (UID, GID)",
          "Creating/modifying users (useradd, usermod, passwd)",
          "Group management (groupadd, groupmod)",
          "sudo access configuration"
        ],
        "Learners will manage users and groups in Linux, understand UID/GID concepts, and configure sudo access."
      ],
      [
        "Permissions & Security",
        [
          "File permissions (r, w, x)",
          "Numeric (octal) permissions",
          "Ownership (chown, chgrp)",
          "Access Control Lists (ACL)",
          "Basic security practices"
        ],
        "Learners will manage file permissions, ownership, and ACLs in Linux, and apply basic security practices."
      ],
      [
        "Shell Scripting",
        [
          "Introduction to scripting",
          "Writing and executing scripts",
          "Variables & arguments in scripts",
          "Conditional statements (if, case)",
          "Loops (for, while)"
        ],
        "Learners will write and execute basic shell scripts, use variables and arguments, and apply conditional statements and loops in Linux."
      ],
      [
        "Storage & Disk Management",
        [
          "Disk concepts (HDD, SSD)",
          "Partitioning (MBR vs GPT)",
          "Mounting & unmounting (mount, umount)",
          "Disk usage commands (df, du, lsblk)"
        ],
        "Learners will understand disk concepts, perform partitioning, manage mounting, and monitor disk usage in Linux."
      ],
      [
        "Networking in Linux",
        [
          "Basic networking concepts",
          "IP configuration (nmcli, ip command)",
          "DNS & DHCP basics",
          "Remote access using SSH",
          "Basic troubleshooting (ping, netstat, ss)"
        ],
        "Learners will understand basic networking, configure IP settings, use SSH for remote access, and perform basic troubleshooting in Linux."
      ],
      [
        "Capstone Project - Shell Scripting",
        [
          "Automate system tasks using shell scripts",
          "Monitor CPU, memory & processes",
          "Implement backup and restore using tar",
          "Configure users, permissions & services in a real-world scenario"
        ],
        ""
      ]
    ],
    "projects": [
      [
        "Design a directory hierarchy and perform file operations (copy, move, delete, rename)",
        [],
        "Mini Project 1"
      ],
      [
        "Create a basic calculator script & automate user creation using variables",
        [],
        "Mini Project 2"
      ],
      [
        "Capture command outputs into files and merge/analyze using pipes",
        [],
        "Mini Project 3"
      ]
    ],
    "projectsAfter": {
      "5": [
        1
      ],
      "6": [
        2
      ],
      "8": [
        3
      ]
    },
    "roadmap": {
      "title": "What a Linux Administrator Does",
      "steps": [
        "Install",
        "Configure",
        "Monitor",
        "Secure",
        "Automate",
        "Backup"
      ]
    }
  },
  mern: {
    "pdf": "MERN - Full Stack Web Development.pdf",
    "pages": 10,
    "url": "/brochures/mern-full-stack-web-development.pdf",
    "title": "MERN - FULL STACK WEB DEVELOPMENT",
    "tagline": "Master the Concepts of Web Development",
    "targetRole": "Full Stack Developer",
    "tech": [
      "HTML5",
      "CSS3",
      "Flexbox",
      "CSS Grid",
      "JavaScript",
      "ES6+",
      "DOM",
      "Promises",
      "async/await",
      "localStorage",
      "sessionStorage",
      "Git",
      "GitHub",
      "Node.js",
      "NPM",
      "Express.js",
      "REST API",
      "MongoDB",
      "JWT",
      "HTTP",
      "HTTPS",
      "SSL",
      "DNS",
      "MVC",
      "Role-Based Access Control"
    ],
    "modules": [
      [
        "Web & Internet Fundamentals",
        [
          "How the Internet Works: Client–Server Architecture",
          "Request–Response Lifecycle (Browser - Server - Database - Response)",
          "HTTP vs HTTPS (Security, SSL, Certificates)",
          "DNS, Domain Registration & Hosting Concepts",
          "Static vs Dynamic Websites",
          "Roles of Frontend, Backend & Database",
          "Overview of Full Stack Application Architecture",
          "Introduction to Modern Web Technology Stack"
        ],
        "Students will understand the basic working of the internet and how simple web applications are built and run."
      ],
      [
        "HTML5 – Web Page Structure",
        [
          "HTML5 Document Structure",
          "Semantic HTML Elements (header, nav, main, section, article, footer)",
          "Forms & Input Validations",
          "Tables, Lists, Images & Media",
          "Accessibility Best Practices",
          "SEO-Friendly HTML Layouts",
          "Cross-Browser Compatibility Basics"
        ],
        "Students will be able to design clean, structured, and accessible web pages using HTML5."
      ],
      [
        "CSS3 – Styling & Responsive Design",
        [
          "CSS Syntax, Selectors & Specificity",
          "Box Model & Layout Concepts",
          "Flexbox Layout System",
          "CSS Grid Layout System",
          "Responsive Design Principles",
          "Media Queries",
          "Animations & Transitions",
          "CSS Performance & Best Practices"
        ],
        "Students will be able to design responsive and visually attractive websites using modern CSS."
      ],
      [
        "JavaScript Fundamentals",
        [
          "JavaScript Syntax & Basics",
          "Variables & Data Types",
          "Conditions & Loops",
          "Functions & Scope",
          "Arrays & Objects",
          "DOM Manipulation",
          "Events & Event Handling",
          "Client-Side Logic Design"
        ],
        "Students will be able to add interactivity and logic to websites using JavaScript."
      ],
      [
        "Advanced JavaScript (ES6+)",
        [
          "let, const & Arrow Functions",
          "Promises & async/await",
          "Closures & Hoisting",
          "JavaScript Modules & Imports",
          "Error Handling",
          "Browser Storage (localStorage, sessionStorage)"
        ],
        "Students will learn modern JavaScript features used in real-world web applications."
      ],
      [
        "Git & GitHub – Version Control",
        [
          "Git Basics (init, clone, status, commit)",
          "Branching & Merging",
          "Conflict Resolution",
          "GitHub Workflow",
          "Pull Requests & Code Reviews",
          "Team Collaboration Practices"
        ],
        "Students will learn how to manage code and collaborate effectively using Git and GitHub."
      ],
      [
        "Backend Development with Node.js",
        [
          "Node.js Architecture",
          "Event Loop & Non-Blocking I/O",
          "Core Modules",
          "NPM Packages",
          "Creating HTTP Servers",
          "Backend Logic Design",
          "Handling Requests & Responses"
        ],
        "Students will be able to build simple backend services using Node.js"
      ],
      [
        "Express.js & REST APIs",
        [
          "Express Framework",
          "Routing & Middleware",
          "REST API Principles",
          "CRUD Operations",
          "Input Validation",
          "Error Handling",
          "MVC Architecture"
        ],
        "Students will be able to build structured and secure REST APIs using Express.js."
      ],
      [
        "Database Integration – MongoDB",
        [
          "Database Fundamentals",
          "NoSQL Concepts",
          "MongoDB Collections & Documents",
          "CRUD Operations",
          "Indexing Basics",
          "Backend–Database Integration"
        ],
        "Students will be able to store, manage, and retrieve data using MongoDB in backend applications."
      ],
      [
        "Authentication, Deployment & Best Practices",
        [
          "Authentication & Authorization",
          "JWT Basics",
          "Role-Based Access Control",
          "Environment Variables",
          "Deployment Fundamentals",
          "Security Best Practices",
          "Performance Optimization"
        ],
        "Students will learn how to secure, deploy, and optimize backend applications."
      ]
    ],
    "projects": [
      [
        "Website Architecture Analysis",
        [
          "Objective: Understand real-world website structure",
          "Choose a live website (Amazon, Flipkart, Zomato, etc.)",
          "Identify frontend, backend & database layers",
          "Map request - response flow",
          "Deliverable: Website architecture explanation document"
        ],
        "Project 1"
      ],
      [
        "Multi-Page Static Website",
        [
          "Create 4–5 page website",
          "Implement forms with validation",
          "Use semantic tags properly",
          "Follow accessibility & SEO rules"
        ],
        "Project 2"
      ],
      [
        "Responsive Business Website",
        [
          "Desktop & mobile responsive layout",
          "Clean typography & spacing",
          "Flexbox + Grid based design",
          "Modern color schemes"
        ],
        "Project 3"
      ],
      [
        "Interactive Web Application",
        [
          "Dynamic form validation",
          "DOM-based updates",
          "Event-driven interactions"
        ],
        "Project 4"
      ],
      [
        "JavaScript Feature Builder",
        [
          "To-Do Application",
          "Search & Filter System",
          "Cart System",
          "Async data handling"
        ],
        "Project 5"
      ],
      [
        "Git Collaboration Project",
        [
          "Create GitHub repository",
          "Raise pull requests",
          "Work using branches",
          "Resolve conflicts"
        ],
        "Project 6"
      ],
      [
        "Backend Server Development",
        [
          "Create Node.js server",
          "Process client requests",
          "Handle multiple routes"
        ],
        "Project 7"
      ],
      [
        "RESTful API Project",
        [
          "CRUD APIs",
          "Validation & error handling",
          "API testing"
        ],
        "Project 8"
      ],
      [
        "Database-Driven Backend",
        [
          "Store & retrieve data",
          "Perform CRUD operations"
        ],
        "Project 9"
      ],
      [
        "Authentication, Deployment & Best Practices",
        [
          "User authentication",
          "Secure APIs",
          "Live deployment"
        ],
        "Project 10"
      ],
      [
        "Personal Portfolio Website",
        [
          "Professional UI",
          "Fully responsive",
          "SEO-optimized",
          "Deployed live"
        ],
        "Capstone Project 1"
      ],
      [
        "CRUD Management System",
        [
          "Frontend + backend integration",
          "User authentication",
          "Database operations",
          "REST APIs"
        ],
        "Capstone Project 2"
      ],
      [
        "E-Commerce / Booking Application",
        [
          "Product or service listing",
          "Cart or booking logic",
          "User authentication & orders",
          "Admin panel"
        ],
        "Capstone Project 3"
      ],
      [
        "Admin Dashboard Application",
        [
          "Role-based access",
          "Data visualization",
          "Secure backend APIs"
        ],
        "Capstone Project 4"
      ],
      [
        "Industry-Level Full Stack Application",
        [
          "Real-world problem statement",
          "End-to-end full stack solution",
          "Authentication & deployment",
          "Scalable architecture",
          "Placement-ready & interview-ready"
        ],
        "Capstone Project 5"
      ]
    ],
    "projectsAfter": {
      "1": [
        1
      ],
      "2": [
        2
      ],
      "3": [
        3
      ],
      "4": [
        4
      ],
      "5": [
        5
      ],
      "6": [
        6
      ],
      "7": [
        7
      ],
      "8": [
        8
      ],
      "9": [
        9
      ],
      "10": [
        10,
        11,
        12,
        13,
        14,
        15
      ]
    }
  },
  python: {
    "pdf": "Python Programming.pdf",
    "pages": 9,
    "url": "/brochures/python-programming.pdf",
    "title": "PYTHON PROGRAMMING",
    "tagline": "Master the Concepts of Python Programming",
    "targetRole": "Python Programmer",
    "tech": [
      "Python",
      "Anaconda",
      "SMTP",
      "WhatsApp",
      "SMS APIs",
      "OS module",
      "Lambda functions",
      "f-strings"
    ],
    "modules": [
      [
        "Introduction to Python",
        [
          "What is Python & key features",
          "Real-world use cases",
          "Installation (Python + Anaconda )",
          "Running scripts & interpreter basics"
        ],
        "Learners will understand Python basics, its features, real-world uses, and be able to install it and run simple programs using scripts and the interpreter."
      ],
      [
        "Python Basics & Data Types",
        [
          "Variables & naming rules",
          "Data types (int, float, str, bool)",
          "Type casting",
          "Input/output handling"
        ],
        "Learners will use variables, basic data types, type casting, and handle input/output in Python."
      ],
      [
        "Operators & Expressions",
        [
          "Arithmetic, relational, logical operators",
          "Assignment operators",
          "Operator precedence"
        ],
        "Learners will understand and use different operators in Python, including arithmetic, relational, logical, and assignment operators, along with operator precedence."
      ],
      [
        "Control Flow",
        [
          "if, elif, else",
          "Nested conditions",
          "Loops (for, while)",
          "break, continue, pass"
        ],
        "Learners will apply conditional statements and loops in Python, including nested conditions and control statements like break, continue, and pass."
      ],
      [
        "Strings & String Handling",
        [
          "String operations",
          "Indexing & slicing",
          "String methods",
          "Formatting (f-strings)"
        ],
        "Learners will perform string operations, use indexing and slicing, apply string methods, and format output using f-strings in Python."
      ],
      [
        "Lists & Tuples",
        [
          "List operations",
          "Nested lists",
          "Tuple basics"
        ],
        "Learners will work with lists, including basic and nested structures, and understand the fundamentals of tuples in Python."
      ],
      [
        "Dictionaries & Sets",
        [
          "Dictionary operations",
          "Key-value manipulation",
          "Sets and uniqueness"
        ],
        "Learners will use dictionaries for key-value data handling, perform basic manipulations, and understand sets for managing unique elements in Python."
      ],
      [
        "Functions",
        [
          "Defining functions",
          "Arguments & return values",
          "Default & keyword arguments",
          "Lambda functions"
        ],
        "Learners will define and use functions in Python, work with arguments and return values, and apply default, keyword, and lambda functions."
      ],
      [
        "File Handling",
        [
          "File read/write operations",
          "File modes",
          "Data storage techniques"
        ],
        "Learners will perform file read/write operations, understand different file modes, and manage basic data storage in Python."
      ],
      [
        "Exception Handling",
        [
          "try, except, finally",
          "Error handling techniques"
        ],
        "Learners will handle errors in Python using try, except, and finally, and apply basic error-handling techniques."
      ],
      [
        "Modules & Libraries",
        [
          "Built-in modules",
          "Creating custom modules"
        ],
        "Learners will use built-in modules and create custom modules in Python."
      ],
      [
        "Object-Oriented Programming",
        [
          "Classes & objects",
          "Constructors",
          "Inheritance",
          "Encapsulation"
        ],
        "Learners will understand classes and objects, use constructors, and apply inheritance and encapsulation in Python."
      ],
      [
        "Python Automation Basics",
        [
          "OS module",
          "File automation",
          "Running system commands"
        ],
        "Learners will use the OS module for file automation and execute basic system commands in Python."
      ],
      [
        "Communication using Python",
        [
          "Sending Email using SMTP",
          "Sending SMS using APIs",
          "Sending WhatsApp messages (basic automation)",
          "Handling credentials securely"
        ],
        "Learners will automate communication by sending emails via SMTP, using APIs for SMS and WhatsApp messages, and securely handle credentials in Python."
      ]
    ],
    "projects": [
      [
        "Number Guessing Game with attempts tracking",
        [],
        "Mini Project 1"
      ],
      [
        "Password Strength Checker",
        [],
        "Mini Project 2"
      ],
      [
        "To-Do List Manager (CLI-based)",
        [],
        "Mini Project 3"
      ],
      [
        "Calculator using Functions",
        [],
        "Mini Project 4"
      ],
      [
        "Student Record File System",
        [],
        "Mini Project 5"
      ],
      [
        "Bank Account System",
        [],
        "Mini Project 6"
      ],
      [
        "Bulk File Organizer",
        [],
        "Mini Project 7"
      ],
      [
        "Automated Notification Sender",
        [],
        "Mini Project 8"
      ],
      [
        "Student Management System (CLI-Based)",
        [
          "Add new student records",
          "Delete student records",
          "Display all students",
          "Apply OOP concepts (class-based design)",
          "Update student details",
          "Search student by ID/Name",
          "Store data using file handling"
        ],
        "Capstone Project"
      ]
    ],
    "projectsAfter": {
      "4": [
        1
      ],
      "5": [
        2
      ],
      "6": [
        3
      ],
      "8": [
        4
      ],
      "9": [
        5
      ],
      "12": [
        6
      ],
      "13": [
        7
      ],
      "14": [
        8,
        9
      ]
    }
  },
  sf: {
    "pdf": "Salesforce Administration.pdf",
    "pages": 10,
    "url": "/brochures/salesforce-administration.pdf",
    "title": "Summer Industrial Training on SALESFORCE ADMINISTRATION",
    "tagline": "Master the Concepts of Salesforce Administration",
    "targetRole": "Salesforce Engineer",
    "tech": [
      "Salesforce",
      "Sales Cloud",
      "Service Cloud",
      "Lightning Components",
      "Lightning Pages",
      "Schema Builder",
      "Workflow Rules",
      "Process Builder",
      "Approval Process",
      "Data Import Wizard",
      "Data Loader",
      "Sandbox",
      "Chatter",
      "AppExchange",
      "Change Sets",
      "Knowledge Base",
      "Web-to-Lead",
      "Web-to-Case",
      "Salesforce Einstein",
      "Cloud Computing",
      "CRM"
    ],
    "modules": [
      [
        "Salesforce Overview & Fundamentals",
        [
          "Introduction to Salesforce & Cloud Computing",
          "Salesforce Ecosystem",
          "CRM Concepts",
          "Editions & Licenses",
          "Navigation & Setup"
        ],
        "Understand Salesforce ecosystem and CRM benefits; Navigate Salesforce interface confidently; Identify Salesforce editions & licenses"
      ],
      [
        "Salesforce Objects & Data Modeling",
        [
          "Standard vs Custom Objects",
          "Fields & Field Types",
          "Record Types & Page Layouts",
          "Relationships (Lookup, Master-Detail, Self)",
          "Schema Builder"
        ],
        "Differentiate standard/custom objects; Create fields, layouts, record types; Implement object relationships; Visualize data model with Schema Builder"
      ],
      [
        "User Management & Security",
        [
          "Creating Users",
          "Profiles",
          "Roles & Role Hierarchy",
          "Permission Sets",
          "Field-Level Security",
          "Sharing Rules",
          "OWD",
          "Field History Tracking"
        ],
        "Create users & assign roles/profiles; Implement field-level security; Configure sharing rules & OWD; Track field changes"
      ],
      [
        "Salesforce Automation",
        [
          "Workflow Rules (Field Updates, Tasks, Email Alerts, Outbound Messages)",
          "Time-Dependent Actions",
          "Process Builder",
          "Approval Process"
        ],
        "Automate business processes with workflows; Implement approvals; Build simple automated processes"
      ],
      [
        "Data Management",
        [
          "Data Import Wizard",
          "Data Loader",
          "Exporting & Updating Records",
          "Mass Delete/Transfer",
          "Sandbox Usage",
          "Reporting Snapshots",
          "Tags"
        ],
        "Import/export/update records; Perform mass operations; Use sandbox for testing; Tag records for reporting"
      ],
      [
        "Reports & Dashboards",
        [
          "Report Types (Tabular, Summary, Matrix, Joined)",
          "Filters",
          "Buckets",
          "Formulas",
          "Dashboards & Components",
          "Dynamic Dashboards",
          "Sharing"
        ],
        "Create different reports; Apply filters & formulas; Build dashboards; Share reports & dashboards with users"
      ],
      [
        "Salesforce Chatter & Collaboration",
        [
          "Chatter Overview",
          "Groups",
          "Libraries",
          "Salesforce-to-Salesforce Sharing"
        ],
        "Enable Chatter; Create groups & share records; Collaborate using Chatter & libraries"
      ],
      [
        "Lightning Components & UI Customization",
        [
          "Lightning Components Overview",
          "Installing & Using",
          "Lightning Pages",
          "Record Pages",
          "Custom Buttons & Links",
          "Global Actions"
        ],
        "Customize Salesforce UI with Lightning components; Create buttons, links, and actions for workflows"
      ],
      [
        "Sales Cloud & Service Cloud",
        [
          "Leads",
          "Accounts",
          "Contacts",
          "Opportunities",
          "Campaigns",
          "Products",
          "Price Books",
          "Cases",
          "Solutions",
          "Knowledge Base",
          "Web-to-Lead",
          "Web-to-Case",
          "Assignment & Auto-Response Rules"
        ],
        "Manage sales and service processes end-to-end; Track leads, opportunities, and cases; Configure automation rules"
      ],
      [
        "Advanced Salesforce Concepts",
        [
          "AppExchange Overview",
          "Change Sets & Deployment",
          "Application Lifecycle & Sandbox Management"
        ],
        "Explore AppExchange apps; Deploy changes between orgs; Manage application lifecycle using sandboxes"
      ],
      [
        "Salesforce Analytics & AI Overview",
        [
          "Salesforce Einstein",
          "KPI Tracking",
          "Dashboard Optimization"
        ],
        "Understand Salesforce AI features; Track KPIs; Optimize dashboards for insights"
      ],
      [
        "Career & Certification Guidance",
        [
          "Salesforce Certification Paths",
          "Resume & Portfolio Tips",
          "Project Explanation & Mock Q&A"
        ],
        "Understand certification paths; Build resume & portfolio; Explain projects confidently; Apply best practices in real scenarios"
      ]
    ],
    "projects": [
      [
        "",
        [
          "Explore Salesforce interface",
          "Create sample leads, accounts, and contacts"
        ],
        "Project 1"
      ],
      [
        "",
        [
          "Create custom objects with fields & relationships",
          "Visualize in Schema Builder"
        ],
        "Project 2"
      ],
      [
        "",
        [
          "Add multiple users, assign roles/profiles",
          "Configure sharing rules",
          "Track field changes"
        ],
        "Project 3"
      ],
      [
        "",
        [
          "Create workflow for lead follow-up",
          "Approval process for opportunity approval"
        ],
        "Project 4"
      ],
      [
        "",
        [
          "Import leads via Data Import Wizard",
          "Update records using Data Loader",
          "Create sandbox test environment"
        ],
        "Project 5"
      ],
      [
        "",
        [
          "Create sales & case reports",
          "Build dashboards with KPIs",
          "Add filters and dynamic components"
        ],
        "Project 6"
      ],
      [
        "",
        [
          "Create Chatter group",
          "Post updates",
          "Share files & records with team"
        ],
        "Project 7"
      ],
      [
        "",
        [
          "Create custom buttons and links",
          "Customize Lightning record pages",
          "Add Lightning components"
        ],
        "Project 8"
      ],
      [
        "",
        [
          "Lead conversion workflow",
          "Create opportunity pipeline",
          "Case management workflow"
        ],
        "Project 9"
      ],
      [
        "",
        [
          "Install AppExchange app",
          "Create outbound & inbound change sets",
          "Deploy changes in sandbox"
        ],
        "Project 10"
      ],
      [
        "",
        [
          "Set up KPI dashboard",
          "Explore Einstein recommendations",
          "Create AI-based insights"
        ],
        "Project 11"
      ],
      [
        "",
        [
          "Prepare mini project portfolio",
          "Practice project presentation & mock Q&A"
        ],
        "Project 12"
      ],
      [
        "Lead-to-Opportunity Sales Pipeline",
        [
          "Create a full sales workflow: Lead creation → Lead conversion → Account & Contact → Opportunity → Campaign tracking. Implement automation (workflow rules, approval processes) and generate KPI dashboards for sales analysis."
        ],
        "Capstone Project 1"
      ],
      [
        "Case Management & Customer Support System",
        [
          "Build a Service Cloud scenario: Create cases → Assign agents → Use solutions & knowledge base → Automate case escalation → Generate case reports & dashboards. Simulate real customer support workflow."
        ],
        "Capstone Project 2"
      ],
      [
        "Salesforce Analytics & Dashboard for Business Insights",
        [
          "Integrate Sales and Service Cloud data → Create advanced reports → Design interactive dashboards → Track KPIs → Use Einstein AI recommendations. Present insights for business decision-making."
        ],
        "Capstone Project 3"
      ]
    ],
    "projectsAfter": {
      "1": [
        1
      ],
      "2": [
        2
      ],
      "3": [
        3
      ],
      "4": [
        4
      ],
      "5": [
        5
      ],
      "6": [
        6
      ],
      "7": [
        7
      ],
      "8": [
        8
      ],
      "9": [
        9
      ],
      "10": [
        10
      ],
      "11": [
        11
      ],
      "12": [
        12,
        13,
        14,
        15
      ]
    }
  },
} satisfies Record<string, BrochureCourse>;
