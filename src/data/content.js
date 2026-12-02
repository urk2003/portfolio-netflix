export const profile = {
  name: "Utkarsh Rajesh Khandelwal",
  title: "AI Engineer @ Investec",
  tagline:
    "Building agentic AI systems, RAG pipelines, and full-stack platforms — from research assistants to document intelligence.",
  phone: "+91-8624030575",
  email: "officialutkarshk1@gmail.com",
  github: "https://github.com/urk2003",
  linkedin: "https://linkedin.com/in/urk2003",
  education: [
    {
      school: "Veermata Jijabai Technological Institute (VJTI), Mumbai",
      degree: "Master of Computer Applications (MCA)",
      years: "2024 – 2026",
      detail: "CGPA: 8.21",
    },
    {
      school: "Institute of Management & Research (IMR), Jalgaon",
      degree: "Bachelor of Computer Applications (BCA)",
      years: "2021 – 2024",
      detail: "CGPA: 9.79",
    },
  ],
};

export const featured = {
  id: "iris",
  title: "Iris — Agentic Graph-RAG Research Assistant",
  match: "98% Match",
  maturity: "Production",
  tags: ["Azure AI Foundry Agents", "FastAPI", "Neo4j", "GraphRAG"],
  description:
    "An agentic graph-RAG research assistant unifying internal research and SharePoint documents into one analyst workflow at Investec — evidence-linked answers with source citations and auditable tool-call traces, cutting research lookup from a full day to 5 seconds per query.",
};

export const experienceRow = [
  {
    id: "iris",
    title: "Iris — Investment Research Intelligence",
    year: "2026",
    badge: "Investec",
    tags: ["Azure AI Foundry Agents", "FastAPI", "Neo4j", "GraphRAG"],
    description:
      "Agentic graph-RAG research assistant unifying internal research and SharePoint documents into one analyst workflow. Evidence-linked answers with source citations and auditable tool-call traces, cutting research lookup from a full day of manual searching to 5 seconds per query.",
    bullets: [
      "Refactored prompts into reusable schema-injected templates",
      "Adopted async database sessions",
      "Containerised the stack with Podman Compose, shipped via Azure DevOps CI/CD",
    ],
  },
  {
    id: "pcm",
    title: "PCM Research AI — LLM Private-Credit Memo Platform",
    year: "2026",
    badge: "Investec",
    tags: [".NET 10", "React", "GPT-4o", "GPT-5-mini", "Entra ID"],
    description:
      "Architected a .NET 10 API (13 endpoints, 25 services) with a React front end, orchestrating GPT-4o / GPT-5-mini to draft cited private-credit memos with Entra ID SSO and DOCX export.",
    bullets: ["Reduced first-draft memo preparation from 2 working days to 30 minutes"],
  },
  {
    id: "transcribe",
    title: "Transcribe AI — Speech-to-Text Desktop Application",
    year: "2026",
    badge: "Investec",
    tags: ["PyQt6", "MAI-Transcribe", "LLM Post-processing"],
    description:
      "PyQt6 desktop app producing speaker-labelled, timestamped transcripts with MAI-Transcribe and LLM post-processing, with Word/PDF export and 222 automated tests.",
    bullets: ["Eliminated $6,116+ per year in transcription subscription costs across 30+ analysts"],
  },
  {
    id: "drhp",
    title: "DRHP to Excel — Document AI for IPO Prospectuses",
    year: "2026",
    badge: "Investec",
    tags: ["Azure AI Foundry Vision", "pdfplumber", "Document AI"],
    description:
      "Document-AI pipeline detecting tables, charts and infographics in 400-page prospectuses with Azure AI Foundry vision models and pdfplumber.",
    bullets: ["Cut extraction time from 2–3 days to 30 minutes"],
  },
  {
    id: "azure-iac",
    title: "Azure Platform Engineering — Infrastructure as Code",
    year: "2026",
    badge: "Investec",
    tags: ["Terraform", "Bicep", "Entra ID", "RBAC"],
    description:
      "Automated Entra ID app registrations, roles and RBAC with Terraform across 5+ repositories.",
    bullets: ["Provisioned 11 Bicep modules spanning 15 Azure resource types"],
  },
];

export const projectsRow = [
  {
    id: "waste-segmentation",
    title: "Multi-Class Waste Segmentation",
    year: "2025",
    badge: "MCA Seminar, VJTI",
    tags: ["PyTorch", "Computer Vision", "UNet++", "Semantic Segmentation"],
    description:
      "Semantic segmentation of litter imagery on the TACO dataset. Trained a UNet++ (EfficientNet-B3) model for 10-class semantic segmentation, reaching 76.55% mIoU and 96.42% pixel accuracy.",
    bullets: [
      "Tackled class imbalance with weighted Focal-Dice loss and weighted sampling",
      "Benchmarked against a SegFormer-B1 baseline",
    ],
  },
];

export const skillGenres = [
  {
    genre: "GenAI & LLMs",
    skills: ["Agentic AI", "RAG", "GraphRAG", "LLM Tool Calling", "Prompt Engineering", "Azure OpenAI", "Azure AI Foundry Agents"],
  },
  {
    genre: "Programming Languages",
    skills: ["Python", "TypeScript", "C#", "Java", "SQL", "Cypher", "Bash"],
  },
  {
    genre: "ML & Data",
    skills: ["PyTorch", "Computer Vision", "Semantic Segmentation", "Azure AI Document Intelligence", "Azure AI Search", "Neo4j", "Speech-to-Text"],
  },
  {
    genre: "Backend & Frontend",
    skills: ["FastAPI", "Pydantic", "Async Python", "REST APIs", ".NET / ASP.NET Core", "Spring Boot", "React", "Tailwind CSS", "PyQt6"],
  },
  {
    genre: "Cloud & DevOps",
    skills: ["Azure", "Terraform", "Bicep", "Azure DevOps CI/CD", "Docker", "Podman", "Git", "Linux"],
  },
];

export const responsibilities = [
  {
    id: "cr",
    title: "Class Representative, MCA, VJTI",
    year: "2024",
    description: "Liaison for 60+ students on scheduling and administration.",
  },
  {
    id: "tp",
    title: "Committee Member, Training & Placement Cell, VJTI",
    year: "2024",
    description: "Campus recruitment for 60+ students.",
  },
  {
    id: "debate",
    title: "Department Coordinator, Debate & Literary Arts Club, VJTI",
    year: "2023",
    description: "4 inter-college events, 10+ volunteers.",
  },
];
