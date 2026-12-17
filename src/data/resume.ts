export type DomainCategory =
  | "All"
  | "AI & RAG"
  | "MLOps & Data"
  | "Backend & Real-Time"
  | "Frontend"
  | "DevOps & CI";

export interface ProjectMetric {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ProjectArchitecture {
  stackSummary: string;
  services: { name: string; role: string }[];
  guarantees: string[];
  dataFlow: string[];
}

export interface FlagshipProject {
  id: "docuquery" | "flowboard" | "sentinelml";
  index: string;
  name: string;
  subtitle: string;
  tagline: string;
  summary: string;
  tech: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  architecture: ProjectArchitecture;
}

export interface SkillItem {
  name: string;
  domains: Exclude<DomainCategory, "All">[];
  usedIn: string[];
}

export const PROFILE = {
  name: "Jay Vardhan Singh",
  shortName: "JAY VARDHAN",
  role: "Full-Stack, AI & MLOps Systems Engineer",
  headline: "Building AI, MLOps & Real-Time Systems.",
  subheadline:
    "Computer Science Undergrad @ SRMIST | Aspiring Software Engineer | AI-Augmented Developer | Passionate About Modern Dev Workflows, Automation & Webflow",
  heroBio:
    "Integrated M.Tech in Computer Science & Engineering at SRM Institute of Science and Technology (2023–2028) · Chennai, India. Building production-grade RAG pipelines, real-time collaborative apps, and automated MLOps workflows.",
  status: "Available for SWE, AI Engineering & MLOps Roles",
  location: "Chennai, India",
  github: "https://github.com/Jay-vardhan-14",
  githubHandle: "github.com/Jay-vardhan-14",
  linkedin: "https://linkedin.com/in/vardhan-jay",
  linkedinHandle: "linkedin.com/in/vardhan-jay",
};

export const EDUCATION = [
  {
    institution: "SRM Institute of Science and Technology",
    location: "Chennai, Tamil Nadu",
    degree: "Integrated M.Tech in Computer Science and Engineering",
    period: "2023 – 2028",
  },
  {
    institution: "Carmel Convent School",
    location: "Surguja, Chhattisgarh",
    degree: "Higher Secondary Education (Class XI–XII)",
    period: "2020 – 2023",
  },
];

export const EXPERIENCE = [
  {
    role: "Technology Intern",
    company: "EBibil Technologies Pvt. Ltd.",
    period: "Jun 2026 – Present",
    mode: "Remote",
    bullets: [
      {
        title: "Production Web Features",
        detail:
          "Built and shipped responsive user-facing features for the company's web products using modern JavaScript frameworks, translating technical briefs into production code reviewed and merged by the project lead.",
      },
      {
        title: "AI Training & Evaluation",
        detail:
          "Prepared and formatted training datasets and supported testing of AI-driven product features, documenting the training and evaluation process so results were reproducible by the rest of the team.",
      },
      {
        title: "B2B CRM Pipeline Automation",
        detail:
          "Automated the B2B lead-generation funnel by integrating web forms with the CRM over REST APIs, removing manual lead entry from the sales workflow and cutting hand-off latency to minutes.",
      },
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "docuquery",
    index: "01",
    name: "DocuQuery AI",
    subtitle: "Access-Controlled RAG Engine",
    tagline:
      "Retrieval-augmented generation with SQL-enforced RBAC, grounded citations, and prompt-injection defense.",
    summary:
      "Engineered a secure RAG pipeline over 500+ document chunks where permissions are enforced directly inside the pgvector SQL retrieval query—eliminating cross-tier data leaks before context ever reaches the LLM.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "OpenAI", "React", "Docker"],
    metrics: [
      { label: "Access Violations", value: "0 / 4 tiers", highlight: true },
      { label: "Hallucination Drop", value: "-40%" },
      { label: "Injection Blocked", value: "95%+" },
      { label: "Query Latency", value: "<2.5s" },
    ],
    highlights: [
      "Role-based access control enforced at the vector-retrieval SQL layer across 4 permission tiers.",
      "Grounded-generation prompts with mandatory source citations cut hallucinations by 40%.",
      "Layered input-sanitization guard blocks 95%+ of prompt-injection attempts.",
      "4-service Docker stack with GitHub Actions CI/CD running 60+ tests at 80%+ coverage and searchable compliance audit logs.",
    ],
    architecture: {
      stackSummary: "4-Service Docker Stack · 60+ CI Tests (80%+ Coverage)",
      services: [
        { name: "React Client", role: "Query workspace, citation viewer, role session switcher" },
        { name: "FastAPI Gateway", role: "Layered prompt-injection guard, auth middleware, audit logger" },
        { name: "PostgreSQL + pgvector", role: "500+ embedded chunks with row-level permission predicates" },
        { name: "OpenAI Generation", role: "Grounded prompt templates enforcing mandatory source citations" },
      ],
      guarantees: [
        "Zero cross-tier leakage verified by automated RBAC test suite across 4 permission levels.",
        "Every query + retrieval chunk ID written to a searchable audit log for compliance.",
        "Sub-2.5s end-to-end query latency under containerized deployment.",
      ],
      dataFlow: [
        "User Prompt -> Input Sanitization Guard (95%+ injection block)",
        "Query Embedding -> SQL Vector Search WHERE role_tier <= user_tier",
        "Authorized Chunks -> Grounded Prompt -> Cited Answer + Audit Log",
      ],
    },
  },
  {
    id: "flowboard",
    index: "02",
    name: "FlowBoard",
    subtitle: "Real-Time Collaborative Kanban",
    tagline:
      "Sub-200ms multi-client task synchronization with gap-based ordering, optimistic rollback, and workspace RBAC.",
    summary:
      "Built a concurrent collaborative workspace powered by Socket.io rooms, Redis pub/sub coordination, and a normalized 10-table PostgreSQL schema—keeping drag-and-drop responsive while rolling back cleanly on failure.",
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "Socket.io",
      "PostgreSQL",
      "Redis",
      "Prisma",
      "Docker",
    ],
    metrics: [
      { label: "Sync Latency", value: "<200ms", highlight: true },
      { label: "RBAC Tiers", value: "4 roles" },
      { label: "DB Schema", value: "10 tables" },
      { label: "Stack", value: "4 Docker svcs" },
    ],
    highlights: [
      "Synchronizes task updates across concurrent clients in under 200ms via Socket.io room-based broadcasting.",
      "Workspace-level RBAC with 4 permission tiers (owner/admin/member/viewer) enforced through Express middleware.",
      "Normalized 10-table PostgreSQL schema managed with Prisma ORM.",
      "Gap-based task ordering with optimistic UI updates, automatic rollback on failure, JWT & Google OAuth.",
    ],
    architecture: {
      stackSummary: "4-Service Docker Stack · JWT + Google OAuth",
      services: [
        { name: "React + dnd-kit UI", role: "Optimistic drag-and-drop with automatic failure rollback" },
        { name: "Express + Socket.io", role: "REST API, 4-tier RBAC middleware, room-based <200ms broadcast" },
        { name: "PostgreSQL + Prisma", role: "Normalized 10-table schema with gap-indexed task ordering" },
        { name: "Redis", role: "Session & real-time event state coordination" },
      ],
      guarantees: [
        "Verified multi-client drag-and-drop consistency under <200ms sync threshold.",
        "Gap-based ordering avoids expensive full-column re-indexing on single card moves.",
        "Optimistic state snapshots revert cleanly if API mutation or permission check rejects.",
      ],
      dataFlow: [
        "Drag Event -> Optimistic UI Update + Snapshot Saved",
        "Socket.io / REST Mutation -> Express RBAC Check -> Gap Index Write",
        "Success: Room Broadcast (<200ms) | Failure: Automatic State Rollback",
      ],
    },
  },
  {
    id: "sentinelml",
    index: "03",
    name: "SentinelML",
    subtitle: "F1-Gated MLOps & Drift Pipeline",
    tagline:
      "8-stage Airflow orchestration with seed-locked MLflow tracking, automated F1 promotion gates, and Evidently drift alerts.",
    summary:
      "Designed an end-to-end production ML lifecycle that automates ingestion through deployment, refuses to promote models unless F1 improves live, and monitors every prediction for data drift.",
    tech: [
      "Python",
      "PyTorch",
      "HuggingFace",
      "Airflow",
      "MLflow",
      "FastAPI",
      "Evidently",
      "Docker",
    ],
    metrics: [
      { label: "F1 Promotion", value: "0.70 -> 0.82", highlight: true },
      { label: "Pipeline", value: "8 Airflow stages" },
      { label: "Full Boot", value: "71s (6 svcs)" },
      { label: "CI Suite", value: "51 tests" },
    ],
    highlights: [
      "Airflow DAG orchestrating 8 stages from data ingestion to serving with seed-locked, reproducible MLflow runs.",
      "F1-gated MLflow Model Registry archives the incumbent and promotes the challenger only on improvement (0.70 -> 0.82 F1).",
      "Daily drift detection via Evidently AI paired with a FastAPI prediction-logging layer.",
      "6-service Docker Compose stack reaching full health in 71s with CI running 51 automated tests.",
    ],
    architecture: {
      stackSummary: "6-Service Docker Stack · Healthy in 71s · 51 CI Tests",
      services: [
        { name: "Apache Airflow", role: "8-stage DAG orchestrating ingestion, validation, training, eval" },
        { name: "PyTorch + HuggingFace", role: "Seed-locked deterministic training pipelines" },
        { name: "MLflow Registry", role: "F1-gated challenger vs. incumbent promotion logic" },
        { name: "FastAPI + Evidently AI", role: "Live inference logging + daily statistical drift checks" },
      ],
      guarantees: [
        "Zero degraded deployments: challenger must strictly outperform incumbent F1 score.",
        "Every training run is seed-locked and artifact-tracked for full reproducibility.",
        "6-container stack passes automated healthchecks in 71s on CI.",
      ],
      dataFlow: [
        "Ingest & Validate -> Seed-Locked Train -> Evaluate (F1 Gate)",
        "If Challenger F1 > Incumbent: Archive Old & Promote to Production",
        "FastAPI Logs Predictions -> Daily Evidently AI Drift Report",
      ],
    },
  },
];

export const SKILLS: SkillItem[] = [
  // AI & RAG
  { name: "PyTorch", domains: ["AI & RAG", "MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "HuggingFace Transformers", domains: ["AI & RAG", "MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "LangChain", domains: ["AI & RAG"], usedIn: ["DocuQuery AI"] },
  { name: "RAG", domains: ["AI & RAG"], usedIn: ["DocuQuery AI"] },
  { name: "pgvector", domains: ["AI & RAG", "Backend & Real-Time"], usedIn: ["DocuQuery AI"] },
  { name: "OpenAI API", domains: ["AI & RAG"], usedIn: ["DocuQuery AI"] },
  { name: "scikit-learn", domains: ["MLOps & Data", "AI & RAG"], usedIn: ["SentinelML"] },

  // MLOps & Data
  { name: "Apache Airflow", domains: ["MLOps & Data", "DevOps & CI"], usedIn: ["SentinelML"] },
  { name: "MLflow", domains: ["MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "Evidently AI", domains: ["MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "pandas", domains: ["MLOps & Data"], usedIn: ["SentinelML", "EBibil"] },
  { name: "NumPy", domains: ["MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "Matplotlib", domains: ["MLOps & Data"], usedIn: ["SentinelML"] },

  // Backend & Real-Time
  { name: "Python", domains: ["Backend & Real-Time", "AI & RAG", "MLOps & Data"], usedIn: ["DocuQuery AI", "SentinelML"] },
  { name: "FastAPI", domains: ["Backend & Real-Time", "AI & RAG", "MLOps & Data"], usedIn: ["DocuQuery AI", "SentinelML"] },
  { name: "Node.js", domains: ["Backend & Real-Time"], usedIn: ["FlowBoard", "EBibil"] },
  { name: "Express", domains: ["Backend & Real-Time"], usedIn: ["FlowBoard"] },
  { name: "Socket.io", domains: ["Backend & Real-Time"], usedIn: ["FlowBoard"] },
  { name: "PostgreSQL", domains: ["Backend & Real-Time", "AI & RAG"], usedIn: ["DocuQuery AI", "FlowBoard"] },
  { name: "Prisma", domains: ["Backend & Real-Time"], usedIn: ["FlowBoard"] },
  { name: "SQLAlchemy", domains: ["Backend & Real-Time"], usedIn: ["DocuQuery AI"] },
  { name: "Redis", domains: ["Backend & Real-Time", "DevOps & CI"], usedIn: ["FlowBoard"] },
  { name: "Flask", domains: ["Backend & Real-Time"], usedIn: ["Prototypes"] },

  // Frontend
  { name: "TypeScript", domains: ["Frontend", "Backend & Real-Time"], usedIn: ["FlowBoard"] },
  { name: "JavaScript", domains: ["Frontend", "Backend & Real-Time"], usedIn: ["EBibil", "FlowBoard"] },
  { name: "React", domains: ["Frontend"], usedIn: ["DocuQuery AI", "FlowBoard"] },
  { name: "Zustand", domains: ["Frontend"], usedIn: ["FlowBoard"] },
  { name: "dnd-kit", domains: ["Frontend"], usedIn: ["FlowBoard"] },
  { name: "recharts", domains: ["Frontend", "MLOps & Data"], usedIn: ["SentinelML"] },
  { name: "HTML/CSS", domains: ["Frontend"], usedIn: ["EBibil", "Web Apps"] },

  // DevOps & CI + Core Languages
  { name: "Docker", domains: ["DevOps & CI"], usedIn: ["DocuQuery AI", "FlowBoard", "SentinelML"] },
  { name: "Docker Compose", domains: ["DevOps & CI"], usedIn: ["DocuQuery AI", "FlowBoard", "SentinelML"] },
  { name: "GitHub Actions (CI/CD)", domains: ["DevOps & CI"], usedIn: ["DocuQuery AI", "SentinelML"] },
  { name: "AWS", domains: ["DevOps & CI"], usedIn: ["Deployments"] },
  { name: "Git", domains: ["DevOps & CI"], usedIn: ["All Projects"] },
  { name: "Java", domains: ["Backend & Real-Time"], usedIn: ["Core CS"] },
  { name: "C/C++", domains: ["Backend & Real-Time"], usedIn: ["Systems & DSA"] },
];

export const ACHIEVEMENTS = [
  {
    tag: "HACKATHONS",
    title: "National-Level Hackathon Builder",
    description:
      "Built and demoed end-to-end full-stack & AI prototypes under intense 24–36 hour deadlines.",
  },
  {
    tag: "OPEN SOURCE",
    title: "Production-Style Public Repos",
    description:
      "Active GitHub contributor maintaining public projects complete with Dockerized stacks, GitHub Actions CI, and automated test suites.",
  },
];
