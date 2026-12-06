export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  organizationNote?: string;
  period: string;
  location?: string;
  badge: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  impactTag: string;
}

export interface ProjectItem {
  id: string;
  codeName: string;
  title: string;
  subtitle: string;
  category: 'AI / Systems' | 'Computer Vision' | 'Data Intelligence' | 'Full Stack';
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  availabilityNote: string;
  visualType: 'rag' | 'video' | 'scraper' | 'collab' | 'jewelz';
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: {
    name: string;
    note: string;
    related?: string[];
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  distinction?: string;
  domain: string;
}

export const PROFILE = {
  name: 'Manan Kochar',
  handle: 'manankochar',
  terminalUser: 'manan_kochar',
  primaryTitle: 'AI Software Development Engineer',
  animatedTitles: [
    'AI Software Development Engineer',
    'AI Engineer',
    'Full Stack Developer',
    'Computer Vision Engineer',
    'Generative AI Developer',
  ],
  headline: 'I build intelligent systems and software that actually do things.',
  subheadline:
    'Turning complex problems into intelligent, scalable software. Interested in AI systems, computer vision, LLMs and building products from zero to production.',
  location: 'New Delhi, India',
  timezone: 'Asia/Kolkata',
  email: 'manankochar10@gmail.com',
  phone: '+91 88105 42816',
  githubUrl: 'https://github.com/manankochar',
  linkedinUrl: 'https://linkedin.com/in/manankochar',
  leetcodeUrl: 'https://leetcode.com/u/rZoCmrZgCM/',
  resumePath: '/Manan_Kochar_Resume.pdf',
  resumeDriveUrl: 'https://drive.google.com/file/d/1s7Um51bt461J-z7_GX0x3iAL3B31QKtq/view?usp=drive_link',
  statusText: 'Open to Opportunities',
  degree: 'B.Tech in Computer Science Engineering (2023–2027)',
};

export const ABOUT_CONTENT = {
  heading: 'Behind the Code',
  paragraphs: [
    "I'm a Computer Science Engineering undergraduate (2023–2027) who enjoys pulling systems apart, understanding how they actually work under the hood, and shipping software that bridges AI models with real-world production engineering.",
    "During my internship at WESEE – DRDO (Ministry of Defence, Govt. of India), I built and containerized 3+ AI-powered defense applications spanning naval video surveillance, document intelligence, and web intelligence—combining YOLO, OCR, and RAG pipelines with FastAPI, Flask, React, and Docker.",
    "Outside defense R&D projects, I build full-stack web products, asynchronous data pipelines, and developer tooling—always chasing clean architecture, low-latency inference, and zero fluff.",
  ],
  interests: [
    'Artificial Intelligence',
    'Generative AI',
    'Computer Vision',
    'Large Language Models',
    'RAG Systems',
    'Backend Engineering',
    'Full Stack Development',
    'Developer Tools',
  ],
  telemetryStats: [
    { label: 'DRDO AI Platforms Built', value: '3+', detail: 'Naval CV, Docs & Web Intel' },
    { label: 'YOLO Detection Modules', value: '8+', detail: 'YOLOv8 / YOLO12 Pipelines' },
    { label: 'B.Tech CSE Timeline', value: '2023–27', detail: 'DITM · MDU Rohtak' },
    { label: 'Base Coordinates', value: 'DEL / IN', detail: 'New Delhi, India' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wesee-drdo',
    role: 'AI Full-Stack Engineer Intern',
    company: 'WESEE – DRDO',
    organizationNote: 'Ministry of Defence, Government of India',
    period: 'May 2025 – October 2025',
    location: 'New Delhi, India',
    badge: 'DEFENSE AI / R&D',
    summary:
      'Built and deployed production-oriented AI platforms for defense surveillance, document intelligence, and multi-source web intelligence.',
    highlights: [
      'Developed and deployed 3+ AI-powered platforms for defense applications: naval video surveillance, document intelligence, and web-based intelligence systems.',
      'Built Computer Vision, YOLO, OCR, and RAG pipelines integrated with Flask/FastAPI REST APIs and React dashboards for real-time AI-assisted analysis.',
      'Containerized applications with Docker for reproducible deployment across engineering environments.',
      'Collaborated with defense engineering teams to translate mission requirements into production-ready software and contributed to Power BI projects.',
    ],
    technologies: [
      'Python',
      'YOLOv8 / YOLO12',
      'PyTorch',
      'OpenCV',
      'DOCTR OCR',
      'LangChain',
      'FAISS',
      'FastAPI',
      'Flask',
      'React',
      'Docker',
      'Power BI',
    ],
    impactTag: '3+ Deployed AI Platforms',
  },
  {
    id: 's3-infotech',
    role: 'Technical Consultant',
    company: 'S3 Infotech Pvt. Ltd.',
    period: 'January 2025 – March 2025',
    location: 'Noida, India',
    badge: 'ENTERPRISE ERP',
    summary:
      'Engineered an enterprise Vehicle Management System inside Microsoft Dynamics 365 Finance & Operations.',
    highlights: [
      'Built a Vehicle Management System using Microsoft Dynamics 365 Finance & Operations.',
      'Designed and implemented structured vehicle data models, end-to-end rental workflows, and analytical reporting.',
    ],
    technologies: ['Microsoft Dynamics 365 F&O', 'Data Modeling', 'Workflow Automation', 'Analytical Reporting'],
    impactTag: 'D365 F&O Fleet Workflows',
  },
  {
    id: 'yhills-corevo',
    role: 'Web Developer Intern',
    company: 'YHills – Corevo Technologies Pvt. Ltd.',
    period: 'November 2023 – December 2023',
    badge: 'FRONTEND WEB',
    summary:
      'Built responsive web interfaces focused on clean usability, fast rendering, and cross-browser reliability.',
    highlights: [
      'Developed responsive web applications with modern layout systems and semantic markup.',
      'Focused on usability, client performance optimization, and cross-browser compatibility.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    impactTag: 'Responsive Web Delivery',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ocr-rag',
    codeName: 'SYS-01 // DOC-INTEL',
    title: 'OCR + RAG Document Intelligence System',
    subtitle: 'Local-First Document Extraction & Grounded QA Pipeline',
    category: 'AI / Systems',
    description:
      'A document intelligence platform combining DOCTR OCR and Retrieval-Augmented Generation to enable context-aware question answering over uploaded PDFs.',
    longDescription:
      'Designed for privacy-sensitive document analysis without external LLM API dependency. Uploaded PDFs pass through a DOCTR-based OCR extraction pipeline, get embedded with all-MiniLM-L6-v2 into a FAISS vector index, and retrieve top-k semantic context for a locally hosted Mistral model served via Ollama with custom grounding prompts.',
    technologies: ['FastAPI', 'React', 'LangChain', 'FAISS', 'Ollama', 'DOCTR', 'Hugging Face'],
    highlights: [
      'DOCTR-based OCR pipeline achieving 90–95% detection confidence with a 2–5% character error rate.',
      'Semantic retrieval powered by all-MiniLM-L6-v2 embeddings and FAISS vector search.',
      'Sub-100ms top-4 similarity search across indexed document chunks.',
      'Locally hosted Mistral LLM through Ollama with custom prompts for grounded answers at 3–5 seconds end-to-end latency.',
    ],
    metrics: [
      { label: 'OCR Confidence', value: '90–95%' },
      { label: 'Char Error Rate', value: '2–5%' },
      { label: 'FAISS Top-4', value: '<100ms' },
      { label: 'E2E Latency', value: '3–5s' },
    ],
    availabilityNote: 'Built as a private AI system (no public repository)',
    visualType: 'rag',
  },
  {
    id: 'ai-video-analysis',
    codeName: 'SYS-02 // VISION-HUD',
    title: 'AI Video Analysis Platform',
    subtitle: 'Multi-Module Real-Time Surveillance & Anomaly Detection',
    category: 'Computer Vision',
    description:
      'An AI-powered video surveillance and analytics platform engineered for detecting vessels, military objects, gunfire, intrusion, and anomalies.',
    longDescription:
      'A full-stack computer vision platform pairing 8+ specialized YOLOv8 and YOLO12 detection modules with a hardened Flask REST API. Implements JWT authentication, role-based access control, lazy model loading to manage GPU/RAM footprints, threaded real-time frame inference, a live React monitoring dashboard, and automated Excel/PDF incident reporting.',
    technologies: ['Flask', 'OpenCV', 'YOLOv8', 'YOLO12', 'PyTorch', 'React', 'Docker'],
    highlights: [
      'Engineered 8+ YOLOv8/YOLO12 detection modules for vessel, gunfire, military object, intrusion, and anomaly detection.',
      'Flask REST API featuring JWT authentication, role-based access control (RBAC), lazy model loading, and threaded real-time inference.',
      'Interactive React surveillance dashboard displaying live bounding-box detections and event logs.',
      'Automated generation of structured Excel and PDF analytical reports.',
    ],
    metrics: [
      { label: 'AI Modules', value: '8+' },
      { label: 'Auth & Security', value: 'JWT + RBAC' },
      { label: 'Inference', value: 'Threaded' },
      { label: 'Exports', value: 'Excel / PDF' },
    ],
    availabilityNote: 'Defense surveillance architecture (no public repository)',
    visualType: 'video',
  },
  {
    id: 'web-scraping-intel',
    codeName: 'SYS-03 // OSINT-STREAM',
    title: 'Web Scraping Intelligence Platform',
    subtitle: 'Asynchronous Multi-Source Collection & NLP Analytics',
    category: 'Data Intelligence',
    description:
      'An asynchronous multi-source intelligence platform that collects, processes, and analyzes online information from YouTube, Twitter/X, and other sources.',
    longDescription:
      'Engineered an end-to-end intelligence pipeline with FastAPI, SQLAlchemy, and APScheduler to run scheduled and on-demand scraping jobs asynchronously. Incoming text streams undergo sentiment analysis and keyword extraction before surfacing in a React + TypeScript dashboard with real-time job progress tracking and JSON/CSV export.',
    technologies: ['FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'APScheduler', 'Docker', 'Nginx'],
    highlights: [
      'Asynchronous multi-source collection across YouTube, Twitter/X, and additional web targets.',
      'Real-time job tracking backed by APScheduler and SQLAlchemy persistence.',
      'Automated sentiment analysis, keyword extraction, and structured JSON/CSV exports.',
      'Interactive React + TypeScript analytics dashboard served behind Docker and Nginx.',
    ],
    metrics: [
      { label: 'Execution', value: 'Async Jobs' },
      { label: 'NLP Pipeline', value: 'Sentiment + KW' },
      { label: 'Exports', value: 'JSON / CSV' },
      { label: 'Deploy', value: 'Docker + Nginx' },
    ],
    availabilityNote: 'Internal analytics platform',
    visualType: 'scraper',
  },
  {
    id: 'collaboration-world',
    codeName: 'SYS-04 // MATCH-ENGINE',
    title: 'Collaboration World',
    subtitle: 'AI-Assisted Brand & Creator Barter Collaboration Platform',
    category: 'Full Stack',
    description:
      'A full-stack platform connecting brands and creators for product-based barter collaborations, featuring AI product matching and Gemini OCR.',
    longDescription:
      'Built and deployed a marketplace ecosystem streamlining how brands list products and partner with creators. Combines MERN stack workflows with Google Apps Script automation and Gemini-based OCR to extract structured product metadata automatically from uploaded assets.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'Google Apps Script', 'Gemini OCR'],
    highlights: [
      'End-to-end product listings and structured brand–creator barter collaboration workflows.',
      'AI-powered product matching to pair relevant creators with brand campaigns.',
      'Gemini OCR integration to automate product data extraction and reduce manual onboarding.',
    ],
    metrics: [
      { label: 'Architecture', value: 'MERN Stack' },
      { label: 'Extraction', value: 'Gemini OCR' },
      { label: 'Automation', value: 'Apps Script' },
      { label: 'Status', value: 'Live Prod' },
    ],
    liveUrl: 'https://collaborationworld.in',
    availabilityNote: 'Live production deployment',
    visualType: 'collab',
  },
  {
    id: 'reeva-jewelz',
    codeName: 'SYS-05 // COMMERCE-CORE',
    title: 'Reeva Jewelz',
    subtitle: 'Full-Stack Jewellery E-Commerce & Admin Inventory Platform',
    category: 'Full Stack',
    description:
      'A jewellery e-commerce platform featuring product catalogs, wishlists, customer inquiry workflows, PHP REST APIs, and an administrative management panel.',
    longDescription:
      'Developed and shipped a responsive storefront in React + Vite backed by custom PHP REST APIs using MySQL/PDO. Includes customer catalog browsing, wishlists, inquiry submission flows, and a dedicated admin panel for real-time product, inventory, and image management.',
    technologies: ['React', 'Vite', 'PHP', 'MySQL', 'PDO', 'REST APIs'],
    highlights: [
      'Responsive jewellery catalog, wishlist management, and direct customer inquiry workflows.',
      'Custom PHP REST APIs powered by MySQL/PDO for secure relational data persistence.',
      'Dedicated admin panel for full product CRUD, inventory tracking, and image management.',
    ],
    metrics: [
      { label: 'Frontend', value: 'React + Vite' },
      { label: 'Backend', value: 'PHP REST' },
      { label: 'Database', value: 'MySQL / PDO' },
      { label: 'Status', value: 'Live Prod' },
    ],
    liveUrl: 'https://reevajewlz.com',
    availabilityNote: 'Live production deployment',
    visualType: 'jewelz',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: '01 // LANGUAGES',
    description: 'Core languages for AI pipelines, systems programming, and full-stack web engineering.',
    skills: [
      { name: 'Python', note: 'Primary language for AI, CV, RAG pipelines, FastAPI & Flask backends.', related: ['FastAPI', 'PyTorch', 'LangChain'] },
      { name: 'C++', note: 'Data Structures & Algorithms and performance-oriented problem solving.', related: ['Data Structures & Algorithms', 'OOP'] },
      { name: 'Java', note: 'Object-oriented systems, core CS foundations, and algorithmic coding.', related: ['OOP', 'Data Structures & Algorithms'] },
      { name: 'JavaScript', note: 'Interactive web interfaces, async browser tooling, and Node.js services.', related: ['React.js', 'Node.js', 'TypeScript'] },
      { name: 'TypeScript', note: 'Type-safe React frontends and maintainable dashboard architectures.', related: ['React.js', 'Tailwind CSS'] },
      { name: 'SQL', note: 'Relational schema design, analytical querying, and PDO/SQLAlchemy persistence.', related: ['MySQL', 'DBMS'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    code: '02 // INTELLIGENCE',
    description: 'Production CV, OCR, LLM orchestration, and local vector retrieval pipelines.',
    skills: [
      { name: 'Computer Vision', note: 'Real-time surveillance, object tracking, and scene analysis pipelines.', related: ['YOLO', 'OpenCV', 'PyTorch'] },
      { name: 'YOLO', note: '8+ YOLOv8/YOLO12 detection modules for vessels, intrusion, and anomalies.', related: ['OpenCV', 'PyTorch', 'Flask'] },
      { name: 'OpenCV', note: 'Frame preprocessing, video stream handling, and annotation pipelines.', related: ['YOLO', 'Python'] },
      { name: 'PyTorch', note: 'Deep learning model inference, customization, and threaded execution.', related: ['YOLO', 'Hugging Face'] },
      { name: 'OCR', note: 'DOCTR & Gemini OCR pipelines achieving 90–95% detection confidence.', related: ['RAG', 'FastAPI'] },
      { name: 'Generative AI', note: 'Grounded LLM workflows, prompt engineering, and multimodal extraction.', related: ['LLMs', 'RAG', 'LangChain'] },
      { name: 'LLMs', note: 'Locally hosted Mistral via Ollama and hosted inference integration.', related: ['LangChain', 'RAG'] },
      { name: 'RAG', note: 'End-to-end document QA combining semantic chunking and vector search.', related: ['FAISS', 'LangChain', 'Hugging Face'] },
      { name: 'LangChain', note: 'Orchestrating retrieval chains, custom prompts, and document loaders.', related: ['RAG', 'FAISS'] },
      { name: 'FAISS', note: 'Sub-100ms top-4 dense vector similarity retrieval over PDF embeddings.', related: ['RAG', 'Hugging Face'] },
      { name: 'Hugging Face', note: 'Embedding models (all-MiniLM-L6-v2) and transformer model ecosystems.', related: ['FAISS', 'PyTorch'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    code: '03 // SERVICES',
    description: 'High-throughput APIs, auth layers, async workers, and microservice boundaries.',
    skills: [
      { name: 'FastAPI', note: 'Async REST APIs for RAG QA and multi-source scraping platforms.', related: ['Python', 'Docker'] },
      { name: 'Flask', note: 'JWT-authenticated REST APIs with RBAC and threaded YOLO inference.', related: ['Python', 'YOLO'] },
      { name: 'Node.js', note: 'MERN backend services and event-driven API orchestration.', related: ['MongoDB', 'JavaScript'] },
      { name: 'REST APIs', note: 'Clean contract design, authentication, validation, and export endpoints.', related: ['FastAPI', 'Flask'] },
      { name: 'Microservices', note: 'Containerized modular services separating inference, scraping, and UI.', related: ['Docker', 'FastAPI'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: '04 // INTERFACE',
    description: 'Responsive, high-contrast dashboards and interactive client applications.',
    skills: [
      { name: 'React.js', note: 'Real-time AI telemetry dashboards, admin panels, and web products.', related: ['TypeScript', 'Tailwind CSS'] },
      { name: 'Tailwind CSS', note: 'Utility-first design systems for rapid, responsive UI engineering.', related: ['React.js', 'TypeScript'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & BI',
    code: '05 // DATA & BI',
    description: 'Operational storage, relational integrity, and analytical reporting.',
    skills: [
      { name: 'MongoDB', note: 'Document storage for MERN collaboration and marketplace workflows.', related: ['Node.js'] },
      { name: 'MySQL', note: 'Relational schemas for e-commerce inventory, wishlists, and inquiries.', related: ['SQL', 'DBMS'] },
      { name: 'Power BI', note: 'Analytical dashboards and enterprise reporting modified at WESEE – DRDO.', related: ['SQL'] },
    ],
  },
  {
    id: 'tools-cloud',
    title: 'Tools & Cloud',
    code: '06 // INFRA & OPS',
    description: 'Containerization, CI/CD automation, reverse proxies, and cloud platforms.',
    skills: [
      { name: 'Docker', note: 'Containerized AI surveillance, RAG, and scraping stacks for deployment.', related: ['FastAPI', 'Flask'] },
      { name: 'Git', note: 'Branching, release hygiene, and multi-team collaboration.', related: ['GitHub Actions'] },
      { name: 'GitHub Actions', note: 'Automated CI/CD build and deployment workflows.', related: ['Git', 'Docker'] },
      { name: 'AWS', note: 'Cloud infrastructure fundamentals and service deployment.', related: ['Docker'] },
      { name: 'Google Cloud Platform', note: 'Cloud AI/ML tooling and Gemini ecosystem workflows.', related: ['Generative AI'] },
    ],
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science',
    code: '07 // FOUNDATIONS',
    description: 'Algorithmic rigor and systems fundamentals underpinning software reliability.',
    skills: [
      { name: 'Data Structures & Algorithms', note: 'Problem solving in C++/Python for efficiency and scale.', related: ['C++', 'Python'] },
      { name: 'OOP', note: 'Modular class hierarchies and clean maintainable service abstractions.', related: ['C++', 'Java', 'Python'] },
      { name: 'DBMS', note: 'Indexing, normalization, transactions, and query optimization.', related: ['MySQL', 'SQL'] },
      { name: 'Operating Systems', note: 'Concurrency, threading, memory management, and process isolation.', related: ['Docker', 'Flask'] },
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech – Computer Science Engineering',
  institution: 'Delhi Institute of Technology & Management',
  affiliation: 'Affiliated with Maharshi Dayanand University, Rohtak',
  location: 'New Delhi, India',
  period: '2023 – 2027',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-aaai',
    title: 'Applied Accelerated Artificial Intelligence',
    issuer: 'NPTEL',
    date: 'November 2025',
    distinction: 'Elite',
    domain: 'Accelerated AI & GPU Computing',
  },
  {
    id: 'nptel-mldl',
    title: 'Machine Learning and Deep Learning: Fundamentals and Applications',
    issuer: 'NPTEL',
    date: 'November 2025',
    domain: 'ML & Neural Architectures',
  },
  {
    id: 'gcp-genai',
    title: 'Google Cloud Gen AI 2.0 (AI/ML)',
    issuer: 'Hack2skill',
    date: 'December 2025',
    domain: 'Generative AI & Cloud ML',
  },
];
