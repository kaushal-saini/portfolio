export interface ExplorationArea {
  index: string;
  title: string;
  domain: string;
  icon: "code" | "brain" | "chart" | "database" | "cpu";
  note: string;
  focusPoints: string[];
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: "Completed Practice" | "Practice Series" | "Foundational ML" | "In Progress";
  category: "Edge AI & IoT" | "Backend Systems" | "Full-Stack" | "Applied ML & CV";
  summary: string;
  features: string[];
  technicalChallenge: string;
  stack: string[];
  githubUrl: string;
  secondaryRepoUrls?: { label: string; url: string }[];
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  gallery?: { label: string; src: string; alt: string }[];
  diagramLabel?: string;
  diagramNodes?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  clarification: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  tier: "practiced" | "learning" | "analytical";
  description: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  kind: "Certification" | "Platform Role" | "Technical Milestone";
  detail: string;
}

export interface CareerRoadmapStage {
  stage: string;
  focus: string;
  milestones: string[];
}

export interface CareerTrack {
  id: string;
  index: string;
  title: string;
  domainLabel: string;
  alignmentSummary: string;
  demonstratedBlocks: string[];
  growthFocus: string[];
  relevantProjects: {
    existing: { label: string; url: string }[];
    recommendedNext: { title: string; summary: string };
  };
  learningRoadmap: CareerRoadmapStage[];
  targetRoles: string[];
}

export const PROFILE = {
  name: "Kaushal Saini",
  headline: "Software, Applied AI & Quantitative Research Explorer",
  tagline:
    "Engineering systems, modeling signals, and exploring where software meets intelligence.",
  shortIntro:
    "Pre-final year Computer Science undergraduate at VIT Bhopal University and freelance BRAIN Research Consultant at WorldQuant. Open to discovering opportunities across software development, applied AI, quantitative technology, and data systems.",
  location: "Jaipur, Rajasthan, India",
  institution: "VIT Bhopal University",
  degreeShort: "B.Tech CSE (E-Commerce Technology) · 2024–2028",
  email: "kaushalsaini.in@gmail.com",
  github: "https://github.com/kaushal-saini",
  githubUsername: "kaushal-saini",
  linkedin: "https://www.linkedin.com/in/kaushal-saini/",
  portrait: "/images/kaushal-portrait.jpg",
  availability: "Pre-Final Year · Open to Internships, Research & Collaborations",
};

export const ABOUT = {
  pullQuote:
    "I prefer breadth with honesty over premature specialization—using hands-on builds and research experiments to learn how software, data, and intelligent systems work together.",
  paragraphs: [
    "I am a pre-final year B.Tech Computer Science & Engineering (E-Commerce Technology) student at VIT Bhopal University (2024–2028), based in Jaipur, India.",
    "Alongside my undergraduate studies, I work remotely as a freelance BRAIN Research Consultant at WorldQuant, where I explore financial data analysis and quantitative signal formulation inside the WorldQuant BRAIN research environment.",
    "Across my GitHub practice repositories, I have used guided and AI-assisted workflows to prototype across multiple layers of computing—from Spring Boot REST APIs, Flyway database migrations, and Dockerized backends to Next.js/Express gateways, Python NLP/computer vision pipelines, and Edge AI on simulated ESP32 hardware. Rather than treating these practice builds as finished mastery, I use them as stepping stones while actively strengthening my unassisted coding, algorithmic thinking, and statistical depth.",
  ],
  dossier: [
    { label: "Academic Base", value: "VIT Bhopal University (Sep 2024 – Sep 2028)" },
    { label: "Research Activity", value: "WorldQuant BRAIN Research Consultant (Remote)" },
    { label: "Location", value: "Jaipur, Rajasthan, India" },
    { label: "Focus", value: "Software, Applied AI, Quant Research & Data" },
  ],
};

export const EXPLORATION_AREAS: ExplorationArea[] = [
  {
    index: "01",
    title: "Software & Backend Systems",
    domain: "Area of Exploration",
    icon: "code",
    note: "Practicing layered service design, relational data modeling, RESTful APIs, containerization, and automated testing patterns.",
    focusPoints: ["Java 21 & Spring Boot 3", "TypeScript, Next.js & Express", "PostgreSQL, Flyway & Docker"],
  },
  {
    index: "02",
    title: "Applied AI, NLP & Vision",
    domain: "Area of Exploration",
    icon: "brain",
    note: "Experimenting with foundational machine learning pipelines, text vectorization, classical computer vision, and lightweight model export.",
    focusPoints: ["Scikit-learn & NLTK", "OpenCV Edge/Line Detection", "On-Device Model Porting"],
  },
  {
    index: "03",
    title: "Quantitative Research & Finance",
    domain: "Area of Exploration",
    icon: "chart",
    note: "Formulating hypotheses on historical market datasets and studying statistical signal behavior through WorldQuant BRAIN.",
    focusPoints: ["Financial Data Analysis", "Systematic Alpha Thinking", "FinTech & E-Commerce Logic"],
  },
  {
    index: "04",
    title: "Data & Analytics Engineering",
    domain: "Area of Exploration",
    icon: "database",
    note: "Understanding how normalized schemas, analytical SQL views, and clean data pipelines turn raw events into decisions.",
    focusPoints: ["SQL Views & Indexing", "Pandas Data Workflows", "Structured Experimentation"],
  },
  {
    index: "05",
    title: "Edge AI & Emerging IoT",
    domain: "Area of Exploration",
    icon: "cpu",
    note: "Bridging embedded sensor telemetry, local heuristic/ML inference, MQTT messaging, and cloud monitoring dashboards.",
    focusPoints: ["ESP32 / C++ Firmware", "MQTT & ThingsBoard RPC", "Industrial IoT Security"],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "edge-ai-ev",
    index: "01",
    title: "Smart Edge AI EV Charging Optimizer",
    subtitle: "ESP32 Firmware, Embedded ML & ThingsBoard Telemetry",
    status: "Completed Practice",
    category: "Edge AI & IoT",
    summary:
      "A 3-layer Edge–Communication–Cloud simulation pairing ESP32 C++ firmware in Wokwi with offline Python-trained models exported into C headers for local load throttling, overcurrent protection, and remote RPC control.",
    features: [
      "Offline scikit-learn Logistic Regression (arrival probability) & Decision Tree Regressor (duration) compiled to C++ header (model.h)",
      "Local 5-second optimization loop with overcurrent safety throttling (50%), power-cap prioritization (70%), and peak-tariff deferral",
      "Real-time MQTT telemetry, shared attributes, and remote RPC overrides integrated with ThingsBoard plus an interactive presentation app",
    ],
    technicalChallenge:
      "Translating Python ML decision logic into deterministic, zero-dependency C routines runnable inside constrained ESP32 memory alongside duty-cycle PWM relay control.",
    stack: ["C++ (PlatformIO)", "ESP32 & Wokwi", "Python", "Scikit-learn", "MQTT", "ThingsBoard"],
    githubUrl: "https://github.com/kaushal-saini/smart-edge-ai-based-ev-charging-optimizer",
    liveUrl: "https://kaushal-saini.github.io/smart-edge-ai-based-ev-charging-optimizer/",
    image: "/images/projects/ev-dashboard.png",
    imageAlt: "Smart Edge AI EV Charging Optimizer live simulator and ThingsBoard dashboard",
    gallery: [
      {
        label: "Live Dashboard",
        src: "/images/projects/ev-dashboard.png",
        alt: "Smart Edge AI EV Charging Optimizer live simulator and ThingsBoard dashboard",
      },
      {
        label: "Wokwi Simulator",
        src: "/images/projects/ev-wokwi.png",
        alt: "Wokwi ESP32 simulation running with live serial telemetry output",
      },
      {
        label: "Circuit Layout",
        src: "/images/projects/ev-circuit.png",
        alt: "ESP32 hardware circuit schematic with voltage, current, DHT22, LEDs, and relay",
      },
    ],
  },
  {
    id: "shopsphere-backend",
    index: "02",
    title: "ShopSphere Backend Architecture Series",
    subtitle: "Spring Boot 3, Flyway Migrations, JUnit 5/JaCoCo & Docker",
    status: "Practice Series",
    category: "Backend Systems",
    summary:
      "A progressive four-repository backend practice suite exploring how a Java Spring Boot commerce API evolves from basic CRUD into Flyway-managed schemas, Mockito/JaCoCo testing, SLF4J rolling logs, and multi-stage Docker deployment.",
    features: [
      "11-table relational schema managed via versioned Flyway scripts (V1–V3), JPA auditing, optimistic locking, and analytical SQL view entities",
      "Isolated service-layer unit tests (JUnit 5 + Mockito) with JaCoCo coverage configuration and profile-aware Logback logging",
      "Multi-stage Alpine Dockerfile with non-root user, dumb-init signal handling, Actuator health probes, and PostgreSQL Compose stack",
    ],
    technicalChallenge:
      "Coordinating transactional inventory deductions with dynamic Spring Data JPA Specifications while keeping Flyway migrations, H2 dev tests, and PostgreSQL Docker profiles aligned.",
    stack: ["Java 21", "Spring Boot 3", "Spring Data JPA", "Flyway", "PostgreSQL", "JUnit 5 & Mockito", "Docker"],
    githubUrl: "https://github.com/kaushal-saini/unit-testing-and-logging",
    secondaryRepoUrls: [
      { label: "DB & Flyway", url: "https://github.com/kaushal-saini/database-integration-migration" },
      { label: "Docker Stack", url: "https://github.com/kaushal-saini/spring-boot-docker-deployment" },
      { label: "CRUD Base", url: "https://github.com/kaushal-saini/springboot-product-crud-api" },
    ],
    diagramLabel: "Layered Practice Architecture",
    diagramNodes: ["REST Controllers & DTO Validation", "Transactional Service Layer + SLF4J", "Spring Data JPA + Specifications", "Flyway V1–V3 · PostgreSQL / H2", "Docker Multi-Stage + Actuator"],
  },
  {
    id: "ai-saas-gateway",
    index: "03",
    title: "AI SaaS Interface & API Gateway",
    subtitle: "Next.js 14 TypeScript Frontend + Express Microservice Proxy",
    status: "Completed Practice",
    category: "Full-Stack",
    summary:
      "A dual-part web architecture combining a responsive multi-page Next.js TypeScript application with an Express.js API gateway handling JWT authentication, per-user rate limiting, and periodic microservice health monitoring.",
    features: [
      "Next.js 14 App Router UI with TypeScript, Tailwind CSS, Framer Motion transitions, and Chart.js visualizations",
      "Express API gateway enforcing Helmet security headers, CORS, JWT verification, and per-user / IP-fallback rate limits",
      "30-second automated health-check monitor tracking user, order, and notification mock services with failover status reporting",
    ],
    technicalChallenge:
      "Wiring per-user rate limiting cleanly after JWT identity extraction while keeping gateway proxy routes resilient when downstream mock services drop offline.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Node.js", "Express", "JWT", "Docker"],
    githubUrl: "https://github.com/kaushal-saini/web-lead-task-AI-SaaS-Landing-Page-and-API-Gateway",
    diagramLabel: "Gateway Request Flow",
    diagramNodes: ["Next.js 14 Client (TS / Motion)", "Express Gateway (:3001)", "Helmet · CORS · JWT · Rate Limit", "Health Monitor (30s Probe)", "User / Order / Notification Services"],
  },
  {
    id: "ccrm-java",
    index: "04",
    title: "Campus Course & Records Manager",
    subtitle: "Core Java SE 11 Modular CLI Academic System",
    status: "Completed Practice",
    category: "Backend Systems",
    summary:
      "A structured core Java SE console application modeling students, instructors, courses, enrollments, grades, and transcripts without external frameworks—built to practice OOP, patterns, Streams, and NIO.2 file persistence.",
    features: [
      "Clean package boundaries across cli, config, domain, service, io, and util layers",
      "Singleton configuration, Builder-constructed courses, Stream API filtering, and GPA transcript reporting",
      "CSV import/export via Java NIO.2, timestamped backup archives, and custom checked/unchecked business rule exceptions",
    ],
    technicalChallenge:
      "Enforcing credit-limit and duplicate-enrollment invariants cleanly across domain entities and services using custom exceptions and assertions.",
    stack: ["Java SE 11", "OOP & Design Patterns", "Java Streams", "Java NIO.2", "CSV I/O"],
    githubUrl: "https://github.com/kaushal-saini/Campus-Course-Records-Manager-CCRM-",
    image: "/images/projects/ccrm-cli.png",
    imageAlt: "Campus Course & Records Manager Java CLI main menu screenshot",
  },
  {
    id: "ml-cv-lab",
    index: "05",
    title: "Foundational NLP & Computer Vision Lab",
    subtitle: "Text Classification, Intent Matching & Classical OpenCV",
    status: "Foundational ML",
    category: "Applied ML & CV",
    summary:
      "A collection of modular Python practice repositories exploring classic NLP and vision pipelines—separating data loading, preprocessing, feature extraction, evaluation, and prediction into clean modules.",
    features: [
      "Fake News & Sentiment Analysis: NLTK tokenization, stopword/lemmatization cleaning, TF-IDF vectorization, and Logistic Regression evaluation",
      "Road Lane Detection: OpenCV grayscale/Gaussian pipeline, Canny edge detection, triangular ROI masking, and Hough Line Transform",
      "Intent Chatbot: Lightweight offline NLTK pattern tokenizer with Jaccard similarity scoring over JSON intents",
    ],
    technicalChallenge:
      "Structuring reproducible preprocessing-to-inference Python modules and tuning geometric thresholds (Canny gradients, slope filters) for stable outputs.",
    stack: ["Python", "Scikit-learn", "NLTK", "OpenCV", "Pandas", "NumPy"],
    githubUrl: "https://github.com/kaushal-saini/fake-news-detection",
    secondaryRepoUrls: [
      { label: "Sentiment", url: "https://github.com/kaushal-saini/Sentiment-analysis" },
      { label: "Lane Detection", url: "https://github.com/kaushal-saini/Road-lane-Detection-" },
      { label: "Chatbot", url: "https://github.com/kaushal-saini/chatbot" },
    ],
    diagramLabel: "Modular Python ML & CV Pipelines",
    diagramNodes: ["Raw Text / Video Frames", "NLTK Clean / Canny + ROI", "TF-IDF / Hough Transform", "Logistic Reg / Slope Filter", "Metrics & Inference API"],
  },
  {
    id: "lifemart",
    index: "06",
    title: "LifeMart — Donor Matching Platform",
    subtitle: "Full-Stack React, Express & PostgreSQL Architecture (WIP)",
    status: "In Progress",
    category: "Full-Stack",
    summary:
      "An ongoing full-stack web platform scaffolding a blood and organ donor matching workflow with role-separated routes (donor, requester, admin), PostgreSQL schema design, and OTP/JWT authentication structure.",
    features: [
      "PostgreSQL schema covering users, donor profiles, medical metadata, requests, matches, and audit logs",
      "Express backend routes for auth, donor search, match scoring queries, messaging, and admin verification",
      "React + Tailwind frontend layout with React Query and role-protected routing",
    ],
    technicalChallenge:
      "Moving beyond initial scaffolding to complete end-to-end database migrations, clean repository hygiene, and live environment deployment.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com/kaushal-saini/LifeMart",
    diagramLabel: "Ongoing Platform Blueprint",
    diagramNodes: ["React Role Portals", "Express REST + Audit Middleware", "JWT + OTP Auth Flow", "PostgreSQL Relational Schema"],
  },
];

export const EXPERIENCE_AND_RESEARCH: ExperienceItem[] = [
  {
    role: "BRAIN Research Consultant",
    organization: "WorldQuant",
    type: "Freelance · Quantitative Research Platform",
    period: "Nov 2026 – Present",
    location: "Remote",
    clarification:
      "Platform-based quantitative research consultancy via WorldQuant BRAIN (distinct from formal full-time corporate employment).",
    highlights: [
      "Formulate and backtest quantitative alpha ideas using market datasets and expression operators inside the WorldQuant BRAIN simulation environment.",
      "Evaluate signal quality across return consistency, turnover, drawdown behavior, and correlation characteristics.",
      "Practice structured hypothesis iteration, financial data analysis, and disciplined research documentation.",
    ],
  },
  {
    role: "Independent Technical Exploration & Academic Practice",
    organization: "VIT Bhopal University & GitHub",
    type: "Self-Directed & Coursework Builds",
    period: "Nov 2024 – Present",
    location: "Bhopal / Jaipur, India",
    clarification:
      "Self-directed engineering builds and university coursework focused on practicing real-world architecture across multiple stacks.",
    highlights: [
      "Prototyped multi-domain architectures spanning Java/Spring Boot + Flyway, Next.js + Express gateways, Python NLP/CV scripts, and ESP32 Edge AI simulations.",
      "Completed Linux/Ubuntu open-source software audit coursework with Bash system, permission, and log analysis utilities.",
      "Currently focused on converting AI-assisted architectural familiarity into unassisted coding fluency, DSA mastery, and production deployment depth.",
    ],
  },
];

export const EDUCATION = {
  institution: "VIT Bhopal University",
  degree: "Bachelor of Technology (B.Tech)",
  major: "Computer Science & Engineering (E-Commerce Technology)",
  period: "Sep 2024 – Sep 2028",
  standing: "Pre-Final Year Undergraduate",
  highlights: [
    "Interdisciplinary CSE specialization bridging core software engineering with digital commerce systems, relational data modeling, and analytical problem-solving.",
    "Active builder outside lectures across quantitative research simulation (WorldQuant BRAIN), backend architecture practice, and embedded Edge AI prototyping.",
  ],
};

export const SKILLS: SkillGroup[] = [
  {
    category: "Languages & Core Frameworks",
    tier: "practiced",
    description:
      "Primary languages and application frameworks used to structure backend services and interactive web interfaces.",
    items: [
      "Java (SE 11 / 21)",
      "Spring Boot 3 & JPA",
      "Python",
      "TypeScript & JavaScript",
      "Next.js & React",
      "Node.js & Express",
    ],
  },
  {
    category: "Data, Infra & Embedded",
    tier: "practiced",
    description:
      "Persistence, testing, containerization, ML toolkits, and IoT protocols configured across practice builds.",
    items: [
      "PostgreSQL, MySQL & H2",
      "Flyway Migrations",
      "Docker & Compose",
      "JUnit 5, Mockito & JaCoCo",
      "Scikit-learn, NLTK & OpenCV",
      "ESP32 C++ · MQTT · ThingsBoard",
      "Git & Linux Bash",
    ],
  },
  {
    category: "Analytical & Research (Verified)",
    tier: "analytical",
    description:
      "Capabilities highlighted on LinkedIn and applied inside WorldQuant BRAIN quantitative research workflows.",
    items: [
      "Financial Data Analysis",
      "Research Skills",
      "Hypothesis Formulation",
      "Quantitative Alpha Simulation",
      "Signal Turnover & Risk Checks",
      "Technical Documentation",
    ],
  },
  {
    category: "Currently Deepening & Learning",
    tier: "learning",
    description:
      "Areas of active deliberate study to move from guided prototyping to independent engineering and research rigor.",
    items: [
      "Unassisted Coding & DSA",
      "Probability & Time-Series",
      "Deep Learning & NLP",
      "RAG & LLM Evaluation",
      "Cloud & CI/CD Pipelines",
      "System Design & Concurrency",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Industrial IoT Markets and Security",
    issuer: "University of Colorado Boulder",
    date: "Issued Nov 2025",
    credentialId: "RF64LY34WWNA",
    kind: "Certification",
    detail:
      "Verified credential covering industrial IoT market architectures, connected device ecosystems, and embedded security considerations.",
  },
  {
    title: "BRAIN Research Consultant",
    issuer: "WorldQuant",
    date: "Nov 2026 – Present",
    kind: "Platform Role",
    detail:
      "Active freelance quantitative research consultant exploring systematic alpha design and financial data simulation on WorldQuant BRAIN.",
  },
  {
    title: "Smart Edge AI EV Optimizer Live Simulation",
    issuer: "GitHub Pages Deployment",
    date: "Sep 2026",
    kind: "Technical Milestone",
    detail:
      "Published an interactive web simulation and oral walkthrough pairing Wokwi ESP32 telemetry with embedded ML decision logic.",
  },
];

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: "software-backend",
    index: "01",
    title: "Software & Backend Engineering",
    domainLabel: "Java · TypeScript · Distributed Systems",
    alignmentSummary:
      "Strongest engineering foundation so far: repeated exposure to Spring Boot, relational database migrations, REST API design, and Express/Next.js gateways.",
    demonstratedBlocks: [
      "Spring Boot 3 layered APIs (Controller → Service → JPA Repository)",
      "Flyway schema versioning, SQL views & PostgreSQL profiles",
      "Express API gateway with JWT auth, rate limiting & health checks",
      "Multi-stage Docker builds & JUnit 5 / Mockito test exposure",
    ],
    growthFocus: [
      "Unassisted coding fluency in Java/TS without AI scaffolding",
      "Data Structures & Algorithms (LeetCode / interview readiness)",
      "Caching (Redis), async messaging, and live cloud deployment",
    ],
    relevantProjects: {
      existing: [
        { label: "ShopSphere Testing & Logging", url: "https://github.com/kaushal-saini/unit-testing-and-logging" },
        { label: "AI SaaS API Gateway", url: "https://github.com/kaushal-saini/web-lead-task-AI-SaaS-Landing-Page-and-API-Gateway" },
      ],
      recommendedNext: {
        title: "Idempotent FinTech Ledger API (Unassisted)",
        summary: "Build a double-entry ledger service in Java 21 + Spring Boot + Postgres from a blank repo with Redis caching and GitHub Actions CI.",
      },
    },
    learningRoadmap: [
      { stage: "Phase 01", focus: "Core Fluency", milestones: ["NeetCode 150 DSA in Java", "Write CRUD + JPA tests unassisted"] },
      { stage: "Phase 02", focus: "Systems Depth", milestones: ["Idempotency & locking", "Redis cache + query profiling"] },
      { stage: "Phase 03", focus: "Production", milestones: ["CI/CD pipeline", "Live cloud deployment & metrics"] },
    ],
    targetRoles: ["Backend Engineer Intern", "Java / Spring Developer", "Full-Stack SWE Intern"],
  },
  {
    id: "applied-ai",
    index: "02",
    title: "Applied AI & Machine Learning",
    domainLabel: "NLP · Computer Vision · GenAI Systems",
    alignmentSummary:
      "Natural curiosity backed by Python ML/NLP/CV pipelines and embedded Edge AI porting, ready to evolve from classic baselines into modern deep learning and RAG.",
    demonstratedBlocks: [
      "End-to-end Scikit-learn pipelines (TF-IDF, Logistic Regression, Decision Trees)",
      "NLTK text preprocessing & OpenCV classical vision (Canny + Hough)",
      "Porting Python-trained ML models into C headers for edge inference",
    ],
    growthFocus: [
      "PyTorch, neural architectures, and Transformer / Hugging Face workflows",
      "RAG pipelines, vector retrieval, and quantitative LLM evaluation",
      "Serving live ML inference APIs via FastAPI + Docker",
    ],
    relevantProjects: {
      existing: [
        { label: "Smart Edge AI EV Optimizer", url: "https://github.com/kaushal-saini/smart-edge-ai-based-ev-charging-optimizer" },
        { label: "Fake News & Sentiment NLP", url: "https://github.com/kaushal-saini/fake-news-detection" },
      ],
      recommendedNext: {
        title: "Financial Document RAG + Eval Workbench",
        summary: "Combine Next.js + FastAPI + vector search with an automated retrieval/faithfulness benchmark over real filings.",
      },
    },
    learningRoadmap: [
      { stage: "Phase 01", focus: "ML Rigor", milestones: ["Cross-validation & leakage checks", "PyTorch fundamentals"] },
      { stage: "Phase 02", focus: "Modern NLP/RAG", milestones: ["Fine-tune DistilBERT", "Build evaluated RAG pipeline"] },
      { stage: "Phase 03", focus: "Deployment", milestones: ["FastAPI model serving", "Latency & eval tracking"] },
    ],
    targetRoles: ["Applied AI Intern", "ML Engineer Intern", "AI Software Developer"],
  },
  {
    id: "quant-fintech",
    index: "03",
    title: "Quantitative Research & FinTech",
    domainLabel: "WorldQuant BRAIN · Financial Systems",
    alignmentSummary:
      "Unique undergraduate differentiator combining WorldQuant BRAIN research consulting with an E-Commerce Technology CSE degree and multi-language coding exposure.",
    demonstratedBlocks: [
      "WorldQuant BRAIN Research Consultant (alpha simulation & signal evaluation)",
      "Verified Financial Data Analysis & Research Skills",
      "Java + Python + C++ exposure useful for Quantitative Developer paths",
    ],
    growthFocus: [
      "Probability theory, linear algebra, and time-series econometrics",
      "Custom Python backtesting (handling look-ahead bias & transaction costs)",
      "Idempotent ledger/payment architecture for FinTech engineering",
    ],
    relevantProjects: {
      existing: [
        { label: "ShopSphere DB & Transactions", url: "https://github.com/kaushal-saini/database-integration-migration" },
      ],
      recommendedNext: {
        title: "Python Alpha Backtester & Signal Explorer",
        summary: "Implement a vectorized backtesting engine testing turnover, Sharpe, drawdown, and walk-forward decay without look-ahead bias.",
      },
    },
    learningRoadmap: [
      { stage: "Phase 01", focus: "Math & Stats", milestones: ["Probability & linear algebra", "Time-series stationarity"] },
      { stage: "Phase 02", focus: "Backtesting", milestones: ["Vectorized NumPy/Polars engine", "Risk & factor neutralization"] },
      { stage: "Phase 03", focus: "Research Portfolio", milestones: ["Publish 3 reproducible research notes", "FinTech API integration"] },
    ],
    targetRoles: ["Quantitative Developer Intern", "FinTech SWE Intern", "Systematic Research Analyst"],
  },
  {
    id: "data-analytics",
    index: "04",
    title: "Data & Analytics Engineering",
    domainLabel: "SQL · Pipelines · Financial & Product Data",
    alignmentSummary:
      "Bridges structured database design (normalized tables, SQL analytical views) with Python analytical thinking and e-commerce domain context.",
    demonstratedBlocks: [
      "11-table normalized relational schema & analytical SQL views (ShopSphere)",
      "Pandas & NumPy data cleaning and dataset exploration",
      "Analytical framing across financial and e-commerce metrics",
    ],
    growthFocus: [
      "Modern ELT tooling (dbt, DuckDB, Airflow/Dagster)",
      "A/B testing, cohort/funnel analytics, and BI storytelling",
      "End-to-end automated data pipeline projects",
    ],
    relevantProjects: {
      existing: [
        { label: "Relational Schema & Views", url: "https://github.com/kaushal-saini/database-integration-migration" },
        { label: "Sentiment Review Pipeline", url: "https://github.com/kaushal-saini/Sentiment-analysis" },
      ],
      recommendedNext: {
        title: "E-Commerce Cohort ELT Pipeline",
        summary: "Ingest transactional events via Python into DuckDB/Postgres, transform with dbt models, and surface retention/LTV metrics.",
      },
    },
    learningRoadmap: [
      { stage: "Phase 01", focus: "SQL & Modeling", milestones: ["Window functions & CTE mastery", "Dimensional star schemas"] },
      { stage: "Phase 02", focus: "Modern ELT", milestones: ["dbt + DuckDB transformations", "Automated data quality checks"] },
      { stage: "Phase 03", focus: "Decision Impact", milestones: ["Cohort & A/B testing case study", "Interactive BI dashboard"] },
    ],
    targetRoles: ["Data Engineering Intern", "Analytics Engineer", "Product / Financial Data Analyst"],
  },
  {
    id: "edge-iot",
    index: "05",
    title: "Edge AI, IoT & R&D Systems",
    domainLabel: "Embedded C++ · MQTT · Industrial IoT",
    alignmentSummary:
      "Directly anchored by both a verified University of Colorado Boulder IoT certification and the flagship Edge AI EV Charging Optimizer simulation.",
    demonstratedBlocks: [
      "University of Colorado Boulder: Industrial IoT Markets & Security",
      "ESP32 C++ PlatformIO firmware with local PWM & safety control",
      "MQTT telemetry & remote RPC orchestration via ThingsBoard",
    ],
    growthFocus: [
      "Physical microcontroller hardware deployment & debugging",
      "TinyML (TensorFlow Lite Micro) & FreeRTOS scheduling",
      "TLS/mTLS device authentication for production IoT security",
    ],
    relevantProjects: {
      existing: [
        { label: "Smart Edge AI EV Optimizer", url: "https://github.com/kaushal-saini/smart-edge-ai-based-ev-charging-optimizer" },
      ],
      recommendedNext: {
        title: "TLS-Secured Hardware ESP32 Telemetry Node",
        summary: "Deploy TinyML anomaly inference on a physical ESP32 board streaming encrypted MQTT telemetry with automated rule alerts.",
      },
    },
    learningRoadmap: [
      { stage: "Phase 01", focus: "Hardware Basics", milestones: ["Physical ESP32 wiring & I2C/SPI", "FreeRTOS task scheduling"] },
      { stage: "Phase 02", focus: "TinyML", milestones: ["Quantized TFLite Micro model", "Memory & latency profiling"] },
      { stage: "Phase 03", focus: "IoT Security", milestones: ["MQTT over TLS/mTLS", "OTA firmware update flow"] },
    ],
    targetRoles: ["IoT / Embedded SWE Intern", "Edge AI R&D Intern", "Technology Consultant"],
  },
];
