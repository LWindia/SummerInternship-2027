// Python Programming – From Fundamentals to Real-World Applications: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (10 modules, 6 minor projects,
// 1 major project). Used by projectPagesData.ts. Topics ending with ":" are sub-headings.
import type { CareerExplorerData } from "./careerExplorerTypes";

export const PYTHON_TAGLINE = "Learn to Code. Solve Problems. Build Applications. Automate Tasks.";

export const PYTHON_INTRO =
  "An industry-oriented training program that takes you from Python fundamentals to real-world applications: problem solving, data structures, object-oriented programming, databases, API integration and automation.";

// "Technologies & Tools You Will Learn"
export const PYTHON_TECH = [
  "Python 3",
  "VS Code",
  "Jupyter Notebook",
  "SQL",
  "SQLite",
  "Requests",
  "JSON",
  "CSV",
  "Pathlib",
  "SMTP",
  "pip & venv",
  "unittest",
];

// [title, topics, learning outcome, tag]
export const PYTHON_MODULES: [string, string[], string, string][] = [
  [
    "Getting Started with the Python Ecosystem",
    [
      "Introduction to Python and its industry applications",
      "Setting up the Python development environment",
      "Working with VS Code and Jupyter Notebook",
      "Understanding Python syntax and indentation",
      "Variables, identifiers and data types",
      "Type conversion and type casting",
      "Input and output operations",
      "Arithmetic, logical and comparison operators",
    ],
    "You will understand Python programming fundamentals and independently write and execute Python programs.",
    "Updated for 2027",
  ],
  [
    "Programming Logic & Computational Thinking",
    [
      "Developing logical problem-solving skills",
      "Conditional statements using if, elif and else",
      "Nested conditional statements",
      "Iterative programming using for and while loops",
      "Nested loops",
      "Understanding break, continue and pass",
      "Developing solutions for real-world computational problems",
    ],
    "You will develop logical thinking and write programs capable of making decisions and performing repetitive operations.",
    "Updated for 2027",
  ],
  [
    "Data Structures & Intelligent Data Handling",
    [
      "String manipulation and formatting",
      "Indexing, slicing and string methods",
      "Lists and nested lists",
      "Tuples and immutable data",
      "Dictionaries and key-value operations",
      "Sets and unique data handling",
      "List and dictionary comprehensions",
      "Searching, sorting and filtering information",
    ],
    "You will efficiently organize, manipulate and process different types of information using Python data structures.",
    "Updated for 2027",
  ],
  [
    "Modular Programming & Reusable Code",
    [
      "Creating and calling functions",
      "Function parameters and return values",
      "Default and keyword arguments",
      "Local and global variable scope",
      "Lambda functions",
      "Introduction to map() and filter()",
      "Built-in and custom Python modules",
      "Package installation using pip",
      "Managing Python virtual environments",
    ],
    "You will develop structured, reusable and modular Python programs that are easier to maintain and extend.",
    "Updated for 2027",
  ],
  [
    "File Processing & Reliable Applications",
    [
      "Reading and writing text files",
      "Understanding file modes",
      "Working with CSV files",
      "Reading and writing JSON data",
      "Managing persistent information",
      "Understanding exceptions and runtime errors",
      "Exception handling using try, except and finally",
      "Input validation and error handling",
    ],
    "You will build reliable Python applications that store, retrieve and process information while handling unexpected errors.",
    "Updated for 2027",
  ],
  [
    "Object-Oriented Application Development",
    [
      "Introduction to Object-Oriented Programming",
      "Understanding classes and objects",
      "Constructors and instance attributes",
      "Instance and class methods",
      "Inheritance",
      "Encapsulation",
      "Polymorphism",
      "Abstraction fundamentals",
      "Designing reusable object-oriented applications",
    ],
    "You will design structured Python applications using object-oriented programming principles and reusable software components.",
    "Updated for 2027",
  ],
  [
    "Database Programming with Python & SQL",
    [
      "Introduction to relational databases",
      "Understanding tables, records and primary keys",
      "SQL fundamentals",
      "INSERT, SELECT, UPDATE and DELETE operations",
      "Filtering and sorting database records",
      "Introduction to SQLite",
      "Connecting Python applications with databases",
      "Executing parameterized SQL queries",
      "Developing database-driven Python applications",
    ],
    "You will connect Python applications to relational databases and efficiently manage persistent application information using SQL.",
    "New in Summer 2027",
  ],
  [
    "API Integration & Connected Python Applications",
    [
      "Understanding APIs and web services",
      "Introduction to REST APIs",
      "HTTP request and response fundamentals",
      "Working with the Python Requests library",
      "Sending GET and POST requests",
      "Processing JSON responses",
      "Understanding API authentication",
      "Handling API errors and timeouts",
    ],
    "You will build Python applications that communicate with external services and retrieve real-time information using APIs.",
    "New in Summer 2027",
  ],
  [
    "Python Automation & Digital Communication",
    [
      "Introduction to real-world Python automation",
      "Working with OS, Pathlib and Shutil modules",
      "Automated file and directory operations",
      "Working with dates and time",
      "Executing system commands",
      "Automating repetitive administrative tasks",
      "Sending emails using Python and SMTP",
      "Introduction to official SMS and WhatsApp messaging APIs",
      "Secure credential management using environment variables",
    ],
    "You will automate repetitive tasks, generate reports and integrate communication services into Python applications.",
    "Updated for 2027",
  ],
  [
    "Professional Python Development & Debugging",
    [
      "Understanding common programming errors",
      "Debugging Python applications",
      "Introduction to unit testing",
      "Testing functions using unittest",
      "Python coding conventions and PEP 8",
      "Code readability and documentation",
      "Introduction to logging",
      "Organizing complete Python projects",
    ],
    "You will write clean, maintainable and reliable Python applications following professional software development practices.",
    "New in Summer 2027",
  ],
];

export interface PythonProject {
  label: string;
  tag: string;
  title: string;
  intro: string;
  points: string[];
  tech?: string[];
}

const minor = (n: number, title: string, intro: string, implementations: string[]): PythonProject => ({
  label: `Minor Project ${n}`,
  tag: "New for 2027",
  title,
  intro,
  points: ["Key Implementations:", ...implementations],
});

// Minor Projects 1-6 follow Modules 2, 3, 5, 6, 8 and 9; the Major Project closes the course.
export const PYTHON_PROJECTS: PythonProject[] = [
  minor(
    1,
    "Smart Parking & Billing System",
    "Develop a Python application that calculates parking charges based on vehicle type, parking duration and applicable pricing rules.",
    ["Conditional statements", "Mathematical calculations", "Menu-driven programming", "Billing and receipt generation"]
  ),
  minor(
    2,
    "Smart Event Registration & Attendance Manager",
    "Build an application to manage event registrations, identify duplicate participants, categorize attendees and generate attendance summaries.",
    ["Lists and dictionaries", "Sets for duplicate identification", "String processing", "Searching and filtering records"]
  ),
  minor(
    3,
    "Automated Retail Sales Report Generator",
    "Develop a Python application that processes sales records and automatically generates business performance summaries.",
    [
      "CSV and JSON file processing",
      "Sales calculations",
      "Product-wise performance analysis",
      "Automated report generation",
      "Exception handling",
    ]
  ),
  minor(
    4,
    "Digital Vehicle Rental Management System",
    "Create an object-oriented application for managing vehicles, rental availability, customer bookings and rental charges.",
    ["Classes and objects", "Inheritance and encapsulation", "Vehicle availability management", "Rental calculations", "Reusable business logic"]
  ),
  minor(
    5,
    "Real-Time Weather & Travel Information Assistant",
    "Develop a Python application that retrieves live weather information and generates weather-based travel recommendations.",
    ["REST API integration", "JSON response processing", "User-based location input", "Conditional recommendation logic", "API error management"]
  ),
  minor(
    6,
    "Automated Document Expiry & Renewal Reminder System",
    "Build an automation solution that tracks document expiry dates, identifies upcoming renewals and sends automated reminder emails to authorized recipients.",
    ["Date and time processing", "Database operations", "Rule-based automation", "Email integration", "Automated reminder reports"]
  ),
  {
    label: "Major Project – Summer 2027",
    tag: "Brand New Major Project",
    title: "Smart IT Asset & Maintenance Management System",
    intro:
      "A real-world Python automation and database application. Develop a complete Python-based application that helps organizations manage IT equipment, track maintenance schedules, monitor asset allocation and automate administrative reporting.",
    points: [
      "Major Project Features:",
      "1. IT Asset Management:",
      "Register laptops, desktops and networking equipment",
      "Assign unique asset identification numbers",
      "Update equipment information",
      "Search and manage asset records",
      "2. Employee Asset Allocation:",
      "Assign equipment to employees",
      "Maintain allocation history",
      "Track equipment availability",
      "Manage returned assets",
      "3. Maintenance & Warranty Tracking:",
      "Maintain equipment maintenance records",
      "Track warranty expiry dates",
      "Identify upcoming maintenance requirements",
      "Generate renewal reminders",
      "4. Database Integration:",
      "Store information using SQLite",
      "Perform database CRUD operations",
      "Manage relationships between assets and employees",
      "Maintain persistent records",
      "5. Automated Reports & Notifications:",
      "Generate asset inventory reports",
      "Export reports in CSV format",
      "Send maintenance reminder emails",
      "Generate equipment availability summaries",
      "6. Application Reliability:",
      "Object-oriented application architecture",
      "Input validation and exception handling",
      "Application logging",
      "Testing critical application functionality",
      "Project Architecture:",
      "Menu-Driven Python Application",
      "Asset Management, Employee Allocation and Maintenance Tracking",
      "Python Business Logic & OOP",
      "SQLite Database",
      "Automated Reports & Email Notifications",
      "Major Project Learning Outcome:",
      "You will independently develop a complete database-driven Python application that integrates object-oriented programming, automation, data processing and digital communication to solve a real-world organizational problem.",
    ],
  },
];

export const PYTHON_PROJECTS_AFTER: Record<number, number[]> = { 2: [1], 3: [2], 5: [3], 6: [4], 8: [5], 9: [6], 10: [7] };

export const PYTHON_CAREERS = [
  "Junior Python Developer",
  "Junior Software Developer",
  "Python Automation Developer",
  "Application Development Intern",
  "Software Testing Intern",
  "Technical Automation Associate",
];

// Learner testimonial videos (sheet "Summer Testimonial - Youtube link"). The sheet
// gives no college names, so cards show the name only.
export const PYTHON_VIDEOS = [
  { youtubeUrl: "https://youtube.com/shorts/6-8pC844UNg", name: "Rajni Kumari" },
  { youtubeUrl: "https://youtu.be/mYu78_Jv1RY", name: "S R Sandeep Kumar" },
];

// Career Explorer data. Module and project numbers refer to PYTHON_MODULES /
// PYTHON_PROJECTS above (projects 1-N are the minor projects).
export const PYTHON_CAREER_EXPLORER: CareerExplorerData = {
  programName: "Python Programming",
  defaultRole: 0,
  roles: [
    {
      name: "Junior Python Developer",
      icon: "layers",
      level: "Entry-level career pathway",
      description: "Write clean Python programs using data structures, functions and object-oriented design.",
      skills: ["Python 3","OOP","Data Structures","Functions","Modules","pip & venv"],
      modules: [1, 2, 3, 4, 6],
      projects: [1, 2, 4],
      major: "Application Reliability",
    },
    {
      name: "Junior Software Developer",
      icon: "network",
      level: "Entry-level career pathway",
      description: "Develop database-driven applications with reusable, well-structured and tested code.",
      skills: ["Python","SQL","SQLite","OOP","unittest","PEP 8"],
      modules: [4, 6, 7, 10],
      projects: [4, 6],
      major: "Database Integration",
    },
    {
      name: "Python Automation Developer",
      icon: "bot",
      level: "Specialization pathway",
      description: "Automate files, reports, emails and routine tasks with Python scripts.",
      skills: ["Pathlib","Shutil","SMTP","CSV","JSON","Scheduling Logic"],
      modules: [5, 8, 9],
      projects: [3, 5, 6],
      major: "Automated Reports & Notifications",
    },
    {
      name: "Application Development Intern",
      icon: "flask",
      level: "Internship pathway",
      description: "Build complete menu-driven applications with files, databases and error handling.",
      skills: ["Python","File Handling","Exception Handling","SQLite","Logging","Project Structure"],
      modules: [2, 5, 6, 7],
      projects: [1, 2, 4],
      major: "IT Asset Management and Employee Asset Allocation",
    },
    {
      name: "Software Testing Intern",
      icon: "eye",
      level: "Internship pathway",
      description: "Find defects, write unit tests and help keep applications reliable.",
      skills: ["unittest","Debugging","Logging","Input Validation","PEP 8","Exception Handling"],
      modules: [5, 10],
      projects: [3],
      major: "Application Reliability",
    },
    {
      name: "Technical Automation Associate",
      icon: "chart",
      level: "Entry-level career pathway",
      description: "Connect Python with APIs, databases and email to automate business workflows.",
      skills: ["Requests","REST APIs","JSON","SQLite","SMTP","Environment Variables"],
      modules: [7, 8, 9],
      projects: [5, 6],
      major: "Maintenance & Warranty Tracking",
    },
  ],
};
