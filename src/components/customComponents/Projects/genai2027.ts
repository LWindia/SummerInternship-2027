// Mastering Generative AI – Prompt Engineering, LLMs & RAG: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (10 modules, 5 minor projects,
// 1 major project; 45 days, 1.5 hours a day, 67.5 hours). Used by projectPagesData.ts.
import type { CareerExplorerData } from "./careerExplorerTypes";

export const GENAI_TAGLINE = "Prompt Engineering, LLMs & RAG";

export const GENAI_TECH = [
  "Python",
  "OpenAI API",
  "Gemini API",
  "Claude API",
  "LangChain",
  "Hugging Face",
  "Ollama",
  "ChromaDB",
  "FAISS",
  "Streamlit",
];

// [title, topics, learning outcome]
export const GENAI_MODULES: [string, string[], string][] = [
  [
    "Foundations of Generative AI",
    [
      "Introduction to Artificial Intelligence",
      "Traditional AI vs Generative AI",
      "Understanding the Generative AI ecosystem",
      "Introduction to Large Language Models (LLMs)",
      "Text, image, audio and multimodal AI",
      "Understanding foundation models",
      "Open-source vs proprietary AI models",
      "Real-world applications of Generative AI",
      "Limitations, hallucinations and responsible AI",
    ],
    "You will understand how Generative AI works and how businesses use it to solve real-world problems.",
  ],
  [
    "Python Essentials for Generative AI",
    [
      "Python programming fundamentals",
      "Variables, data types and operators",
      "Conditional statements and loops",
      "Functions and modules",
      "Lists, dictionaries and tuples",
      "Working with JSON data",
      "Exception handling",
      "Python package management and virtual environments",
      "Environment variables and API key management",
      "Working with REST APIs using Python",
    ],
    "You will develop the Python programming skills required to build Generative AI applications.",
  ],
  [
    "Prompt Engineering & LLM Interaction",
    [
      "Understanding the structure of an effective prompt",
      "System and user prompts",
      "Zero-shot and few-shot prompting",
      "Role-based prompting",
      "Context-driven prompting",
      "Instruction-based prompting",
      "Prompt templates and reusable prompts",
      "Structured output generation",
      "Multi-step task decomposition",
      "Prompt optimization and evaluation",
      "Preventing common prompting mistakes",
    ],
    "You will learn to design effective prompts that generate accurate, consistent and structured AI responses.",
  ],
  [
    "Large Language Models & Transformer Architecture",
    [
      "Understanding how LLMs work",
      "Introduction to Transformer architecture",
      "Understanding the attention mechanism",
      "Tokenization and tokens",
      "Context windows",
      "Text embeddings",
      "Temperature, Top-P and output token limits",
      "Understanding model inference",
      "Introduction to model fine-tuning",
      "Comparing different LLMs based on application requirements",
    ],
    "You will understand the internal concepts of LLMs and learn how to select and configure models for different use cases.",
  ],
  [
    "Building Applications Using LLM APIs",
    [
      "Introduction to LLM APIs",
      "Working with OpenAI, Gemini and Claude APIs",
      "Sending requests and processing AI responses",
      "Building conversational AI applications",
      "Conversation history and context management",
      "Streaming AI responses",
      "Structured JSON output",
      "Error handling and rate limits",
      "Token consumption and API cost management",
    ],
    "You will learn to integrate powerful AI models into Python applications using APIs.",
  ],
  [
    "Open-Source LLMs & Local Generative AI",
    [
      "Introduction to open-source language models",
      "Exploring Hugging Face",
      "Introduction to Llama, Mistral, Gemma and Qwen",
      "Working with Ollama",
      "Running language models locally",
      "Interacting with local models using Python",
      "Introduction to model quantization",
      "Cloud-based vs locally running LLMs",
      "Understanding hardware and memory requirements",
      "Data privacy considerations in local AI applications",
    ],
    "You will learn to work with open-source LLMs and build AI applications that can operate without commercial LLM APIs.",
  ],
  [
    "Embeddings, Vector Databases & Semantic Search",
    [
      "Understanding text embeddings",
      "Converting text into numerical representations",
      "Keyword search vs semantic search",
      "Introduction to vector databases",
      "Working with ChromaDB and FAISS",
      "Understanding similarity search",
      "Document loading and preprocessing",
      "Text chunking strategies",
      "Metadata-based filtering",
      "Storing and retrieving relevant information",
    ],
    "You will learn how AI applications understand, store and retrieve information based on meaning rather than traditional keyword matching.",
  ],
  [
    "LangChain & Retrieval-Augmented Generation (RAG)",
    [
      "Introduction to the LangChain framework",
      "LLM integration using LangChain",
      "Prompt templates and output parsers",
      "Working with document loaders",
      "Understanding chains and structured LLM workflows",
      "Introduction to Retrieval-Augmented Generation",
      "Traditional LLMs vs RAG-based applications",
      "Building document ingestion pipelines",
      "Connecting LLMs with vector databases",
      "Retrieving relevant document context",
      "Generating context-aware responses",
      "Source attribution and document citations",
      "Handling questions outside the knowledge base",
    ],
    "You will learn to build intelligent AI applications that answer questions using private documents and organizational knowledge.",
  ],
  [
    "Multimodal Generative AI",
    [
      "Introduction to multimodal AI models",
      "Image understanding using AI",
      "Image-to-text generation",
      "Text-to-image generation",
      "Extracting information from images",
      "Understanding charts and visual documents",
      "Speech-to-text conversion",
      "Text-to-speech generation",
      "Combining text, image and audio inputs",
      "Building multimodal AI applications",
    ],
    "You will learn to develop Generative AI applications capable of processing text, images and audio.",
  ],
  [
    "AI Application Development & Quality Evaluation",
    [
      "Building interactive AI interfaces using Streamlit",
      "Integrating frontend interfaces with LLM APIs",
      "File upload and processing",
      "Managing user sessions and chat history",
      "Designing reusable AI application components",
      "Evaluating AI-generated responses",
      "Improving RAG retrieval accuracy",
      "Hallucination detection and mitigation",
      "Prompt injection awareness",
      "Protecting sensitive data in AI applications",
      "Optimizing response time and API costs",
    ],
    "You will learn to develop complete, user-friendly Generative AI applications with a focus on accuracy, reliability, security and performance.",
  ],
];

export interface GenAIProject {
  label: string;
  title: string;
  intro: string;
  points: string[];
}

const minor = (n: number, title: string, intro: string): GenAIProject => ({
  label: `Minor Project ${n}`,
  title,
  intro,
  points: [],
});

// Minor Projects 1-5 follow Modules 3, 5, 7, 8 and 9; the Major Project closes the course.
export const GENAI_PROJECTS: GenAIProject[] = [
  minor(
    1,
    "AI Resume Analyzer & Interview Preparation Assistant",
    "Build an AI application that evaluates resumes, identifies skill gaps and generates job-specific interview questions."
  ),
  minor(
    2,
    "AI Meeting & Business Document Summarizer",
    "Build an application that converts lengthy meeting transcripts and business documents into summaries, key decisions and action items."
  ),
  minor(
    3,
    "AI-Powered Intelligent Search Engine",
    "Build a semantic search application that retrieves relevant information from multiple documents based on the meaning of a user's query."
  ),
  minor(
    4,
    "Chat with Your Documents – RAG Application",
    "Build an AI assistant that allows users to upload PDF documents, ask questions and receive context-aware answers supported by source references."
  ),
  minor(
    5,
    "AI-Powered Invoice & Receipt Intelligence System",
    "Build a multimodal AI application that extracts vendor details, invoice numbers, dates, amounts and other information from uploaded invoices and receipts."
  ),
  {
    label: "Major Project",
    title: "Enterprise AI Knowledge Assistant",
    intro:
      "Develop an enterprise-level Generative AI application that enables employees to interact with company documents, policies, product manuals and internal knowledge bases through a conversational AI interface.",
    points: [
      "Key Features:",
      "Interactive AI chat interface",
      "Multiple PDF and document uploads",
      "Automated document processing",
      "Vector-based semantic search",
      "RAG-powered question answering",
      "Context-aware conversations",
      "Source citations and references",
      "Document summarization",
      "Conversation history",
      "Structured information extraction",
      "Responses grounded in organizational documents",
      "Technologies Used:",
      "Python, OpenAI/Gemini/Claude APIs, LangChain, Hugging Face, Ollama, ChromaDB, FAISS and Streamlit.",
      "Project Outcome:",
      "You will develop a complete enterprise knowledge assistant that demonstrates practical expertise in LLM integration, prompt engineering, vector databases, RAG and Generative AI application development.",
    ],
  },
];

export const GENAI_PROJECTS_AFTER: Record<number, number[]> = { 3: [1], 5: [2], 7: [3], 8: [4], 9: [5], 10: [6] };

export const GENAI_CAREERS = [
  "Generative AI Developer",
  "AI Application Developer",
  "LLM Application Developer",
  "Junior AI Engineer",
  "Python Developer – AI Applications",
  "Prompt Engineer",
];

// Career Explorer data. Module and project numbers refer to GENAI_MODULES /
// GENAI_PROJECTS above (projects 1-N are the minor projects).
export const GENAI_CAREER_EXPLORER: CareerExplorerData = {
  programName: "Mastering Generative AI – Prompt Engineering, LLMs & RAG",
  defaultRole: 0,
  roles: [
    {
      name: "Generative AI Developer",
      icon: "brain",
      level: "Specialization pathway",
      description: "Build applications powered by large language models, RAG and multimodal AI.",
      skills: ["Python","LLM APIs","LangChain","RAG","ChromaDB","Streamlit"],
      modules: [2, 5, 8, 9],
      projects: [1, 4, 5],
      major: "RAG-powered question answering",
    },
    {
      name: "AI Application Developer",
      icon: "layers",
      level: "Entry-level career pathway",
      description: "Turn AI models into user-friendly applications with chat interfaces and file processing.",
      skills: ["Python","Streamlit","OpenAI API","Gemini API","Claude API","Session Management"],
      modules: [2, 5, 10],
      projects: [1, 2, 4],
      major: "Interactive AI chat interface",
    },
    {
      name: "LLM Application Developer",
      icon: "network",
      level: "Specialization pathway",
      description: "Integrate, configure and compare LLMs, including open-source models run locally.",
      skills: ["LLM APIs","Hugging Face","Ollama","Tokenization","Embeddings","Inference"],
      modules: [4, 5, 6, 7],
      projects: [2, 3],
      major: "Document summarization",
    },
    {
      name: "Junior AI Engineer",
      icon: "bot",
      level: "Entry-level career pathway",
      description: "Support AI teams with vector search, evaluation and reliable response generation.",
      skills: ["Embeddings","FAISS","ChromaDB","Semantic Search","Evaluation","Python"],
      modules: [1, 4, 7, 8, 10],
      projects: [3, 4],
      major: "Vector-based semantic search",
    },
    {
      name: "Python Developer – AI Applications",
      icon: "flask",
      level: "Entry-level career pathway",
      description: "Use Python, REST APIs and JSON to build and connect AI-powered applications.",
      skills: ["Python","REST APIs","JSON","Virtual Environments","API Keys","Error Handling"],
      modules: [2, 5, 9],
      projects: [2, 5],
      major: "Structured information extraction",
    },
    {
      name: "Prompt Engineer",
      icon: "message",
      level: "Specialization pathway",
      description: "Design, test and optimize prompts that produce accurate, consistent and structured output.",
      skills: ["Prompt Design","Few-shot Prompting","Structured Output","Prompt Templates","Evaluation","Context Management"],
      modules: [1, 3, 4, 10],
      projects: [1, 2],
      major: "Context-aware conversations",
    },
  ],
};
