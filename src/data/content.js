export const profile = {
  name: "Utkarsh Rajesh Khandelwal",
  title: "AI Engineer @ Investec",
  tagline:
    "Building agentic AI systems, RAG pipelines, and full-stack platforms — from research assistants to document intelligence.",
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
  variants: {
    recruiter: {
      eyebrow: "AI Engineer at Investec",
      tagline:
        "Building AI tools that turn days of analyst work into minutes: research lookup from up to a day to 5 seconds, first-draft memos from 2 working days to 30 minutes.",
    },
    engineer: {
      eyebrow: "Agentic AI and platform engineer",
      tagline:
        "Agentic graph-RAG on Azure AI Foundry Agents, FastAPI and Neo4j; .NET 10 and React platforms; Terraform and Bicep infrastructure as code.",
    },
  },
};

export const featured = {
  id: "iris",
  title: "Iris — Agentic Graph-RAG Research Assistant",
  match: "Research lookup in 5 seconds",
  maturity: "Investec",
  tags: ["Azure AI Foundry Agents", "FastAPI", "Neo4j", "GraphRAG"],
  description:
    "An agentic graph-RAG research assistant unifying internal research and SharePoint documents into one analyst workflow at Investec — evidence-linked answers with source citations and auditable tool-call traces, cutting research lookup from up to a full day to 5 seconds per query.",
  variants: {
    recruiter: { match: "Research lookup in 5 seconds", maturity: "Investec" },
    engineer: { match: "GraphRAG on Azure AI Foundry", maturity: "Python · FastAPI · Neo4j" },
  },
};

export const rowTitles = {
  recruiter: { experience: "Continue Building: Investec Projects", projects: "My Projects" },
  engineer: { experience: "Systems Built at Investec", projects: "Research & Side Projects" },
};

export const projects = [
  {
    id: "iris",
    rank: 1,
    title: "Iris — Investment Research Intelligence",
    year: "2026",
    badge: "Investec",
    tagline: "One analyst workflow over internal research and SharePoint documents.",
    tags: ["Azure AI Foundry Agents", "FastAPI", "Neo4j", "GraphRAG"],
    description:
      "Agentic graph-RAG research assistant unifying internal research and SharePoint documents into one analyst workflow. Evidence-linked answers with source citations and auditable tool-call traces, cutting research lookup from up to a full day of manual searching to 5 seconds per query.",
    bullets: [
      "Refactored prompts into reusable schema-injected templates",
      "Adopted async database sessions",
      "Containerised the stack with Podman Compose, shipped via Azure DevOps CI/CD",
    ],
    stats: [
      {
        kind: "beforeAfter",
        label: "Research lookup",
        before: { prefix: "up to ", value: 1, unit: "day" },
        after: { value: 5, unit: "seconds" },
      },
    ],
    stack: [
      { group: "Agents", items: ["Azure AI Foundry Agents"] },
      { group: "Backend", items: ["FastAPI"] },
      { group: "Graph", items: ["Neo4j"] },
      { group: "Delivery", items: ["Podman Compose", "Azure DevOps CI/CD"] },
    ],
    recruiter: {
      headline:
        "Cut research lookup from up to a full day of manual searching to 5 seconds per query, with source-cited answers.",
      value: [
        {
          label: "Time saved",
          text: "Research lookup that took up to a full day of manual searching now takes 5 seconds per query.",
        },
        {
          label: "Trust & control",
          text: "Answers are evidence-linked, with source citations and auditable tool-call traces.",
        },
        {
          label: "Reach",
          text: "Internal research and SharePoint documents are unified into one analyst workflow.",
        },
      ],
      points: [
        "Built an agentic AI research assistant on a graph database (Neo4j) that returns evidence-linked answers",
        "Refactored its prompts into reusable schema-injected templates and adopted async database sessions",
        "Containerised the stack with Podman Compose and shipped it via an Azure DevOps CI/CD pipeline",
      ],
    },
    engineer: {
      highlights: [
        "Agentic graph-RAG over internal research and SharePoint documents, built with Azure AI Foundry Agents, FastAPI and Neo4j",
        "Evidence-linked answers: source citations plus auditable tool-call traces",
        "Prompts refactored into reusable schema-injected templates; async database sessions adopted",
        "Containerised with Podman Compose and shipped via an Azure DevOps CI/CD pipeline",
      ],
      tables: [
        {
          title: "Component responsibilities",
          columns: ["Component", "Responsibility", "From the resume"],
          rows: [
            ["Azure AI Foundry Agents", "Agent layer of the graph-RAG assistant", "\"agentic graph-RAG research assistant\"; \"auditable tool-call traces\""],
            ["FastAPI", "Part of the assistant's stack", "\"built … with Azure AI Foundry Agents, FastAPI and Neo4j\""],
            ["Neo4j", "Graph database of the graph-RAG assistant", "\"agentic graph-RAG … Neo4j\""],
            ["Internal research + SharePoint documents", "Document sources unified into one analyst workflow", "\"unifying internal research and SharePoint documents\""],
            ["Schema-injected templates", "Reusable prompt templates", "\"refactored prompts into reusable schema-injected templates\""],
            ["Async database sessions", "Database access pattern used by the stack", "\"adopted async database sessions\""],
            ["Podman Compose", "Containerises the stack", "\"containerised the stack with Podman Compose\""],
            ["Azure DevOps CI/CD pipeline", "Ships the stack", "\"shipped it via an Azure DevOps CI/CD pipeline\""],
          ],
          note: "Built only from details stated in the resume; internals beyond these are not published here.",
        },
      ],
    },
    explore: {
      heading: "What graph-RAG makes possible",
      intro: "These are general capabilities of the technologies involved, not additional claims about this project.",
      items: [
        { title: "Multi-hop questions", text: "Because a graph stores entities and the relationships between them, a query can follow links across several documents or records, which plain similarity search over text chunks cannot do directly." },
        { title: "Provenance as data", text: "Each node or relationship can carry a pointer to its source document, so an answer can be traced back to the exact evidence it was assembled from." },
        { title: "Auditable agent behaviour", text: "Agent frameworks with tool calling record each tool invocation and its arguments, and tracing can capture the sequence of steps, giving reviewers a replayable account of how an answer was produced." },
        { title: "One query layer over many sources", text: "Mapping documents from different systems into a shared graph schema lets a single question span sources that were previously searched separately." },
      ],
    },
    diagram: {
      nodes: [
        { id: "analyst", label: "Analyst asks a question", kind: "actor" },
        { id: "assistant", label: "AI research assistant", kind: "service" },
        { id: "docs", label: "Research docs + SharePoint", kind: "data" },
        { id: "answer", label: "Cited answer + audit trail", kind: "output" },
      ],
      edges: [
        { from: "analyst", to: "assistant" },
        { from: "assistant", to: "docs", label: "searches" },
        { from: "assistant", to: "answer" },
      ],
    },
    diagramDeep: [
      {
        title: "Ask a question",
        nodes: [
          { id: "analyst", label: "Analyst", kind: "actor" },
          { id: "templates", label: "Schema-injected prompts", kind: "data" },
          { id: "agent", label: "Foundry Agent + tool calling", kind: "service" },
        ],
        edges: [
          { from: "analyst", to: "agent", label: "question" },
          { from: "templates", to: "agent", label: "prompts" },
        ],
      },
      {
        title: "Gather sources",
        nodes: [
          { id: "handoff", label: "Agent tool call", kind: "data" },
          { id: "api", label: "FastAPI (async DB sessions)", kind: "service" },
          { id: "graph", label: "Neo4j graph", kind: "data" },
          { id: "sharepoint", label: "SharePoint documents", kind: "data" },
          { id: "internal", label: "Internal research docs", kind: "data" },
        ],
        edges: [
          { from: "handoff", to: "api" },
          { from: "api", to: "graph" },
          { from: "sharepoint", to: "graph", label: "unified" },
          { from: "internal", to: "graph", label: "unified" },
        ],
      },
      {
        title: "Answer with evidence",
        nodes: [
          { id: "handoff", label: "Retrieved evidence", kind: "data" },
          { id: "citations", label: "Source citations", kind: "output" },
          { id: "trace", label: "Tool-call trace", kind: "output" },
          { id: "answer", label: "Cited answer", kind: "output" },
        ],
        edges: [
          { from: "handoff", to: "citations" },
          { from: "handoff", to: "trace" },
          { from: "citations", to: "answer" },
          { from: "trace", to: "answer" },
        ],
      },
      {
        title: "Ship it",
        nodes: [
          { id: "handoff", label: "Iris stack", kind: "data" },
          { id: "podman", label: "Podman Compose", kind: "service" },
          { id: "devops", label: "Azure DevOps CI/CD", kind: "service" },
        ],
        edges: [
          { from: "handoff", to: "podman", label: "containerised" },
          { from: "podman", to: "devops", label: "shipped" },
        ],
      },
    ],
  },
  {
    id: "pcm",
    rank: 2,
    title: "PCM Research AI — LLM Private-Credit Memo Platform",
    year: "2026",
    badge: "Investec",
    tagline: "Cited private-credit memo drafts, from a .NET 10 API and a React front end.",
    tags: [".NET 10", "React", "GPT-4o", "GPT-5-mini", "Entra ID"],
    description:
      "Architected a .NET 10 API (13 endpoints, 25 services) with a React front end, orchestrating GPT-4o / GPT-5-mini to draft cited private-credit memos with Entra ID SSO and DOCX export.",
    bullets: ["Reduced first-draft memo preparation from 2 working days to 30 minutes"],
    stats: [
      {
        kind: "beforeAfter",
        label: "First-draft memo",
        before: { value: 2, unit: "working days" },
        after: { value: 30, unit: "minutes" },
      },
      { kind: "stat", label: "API endpoints", value: 13 },
      { kind: "stat", label: "Services", value: 25 },
    ],
    stack: [
      { group: "Backend", items: [".NET 10"] },
      { group: "Frontend", items: ["React"] },
      { group: "Models", items: ["GPT-4o", "GPT-5-mini"] },
      { group: "Identity & output", items: ["Entra ID SSO", "DOCX export"] },
    ],
    recruiter: {
      headline: "Cut first-draft private-credit memo preparation from 2 working days to 30 minutes.",
      value: [
        {
          label: "Time saved",
          text: "First-draft memo preparation fell from 2 working days to 30 minutes.",
        },
        {
          label: "Trust & control",
          text: "Memo drafts are cited, and sign-in runs through Entra ID single sign-on.",
        },
      ],
      points: [
        "Architected the platform: a .NET 10 API with 13 endpoints and 25 services behind a React web app",
        "Orchestrated GPT-4o and GPT-5-mini to draft cited private-credit memos",
        "Added Entra ID single sign-on and DOCX export",
      ],
    },
    engineer: {
      highlights: [
        "Architected a .NET 10 API (13 endpoints, 25 services) with a React front end",
        "Orchestrates GPT-4o / GPT-5-mini to draft cited private-credit memos",
        "Entra ID SSO and DOCX export",
      ],
      tables: [
        {
          title: "Component responsibilities",
          columns: ["Component", "Responsibility", "From the resume"],
          rows: [
            [".NET 10 API", "Backend of the memo platform", "13 endpoints, 25 services"],
            ["React front end", "User interface of the platform", "\"with a React front end\""],
            ["GPT-4o / GPT-5-mini", "Models orchestrated to draft cited private-credit memos", "\"orchestrating GPT-4o / GPT-5-mini to draft cited private-credit memos\""],
            ["Entra ID SSO", "Single sign-on for platform users", "\"Entra ID SSO\""],
            ["DOCX export", "Exports memo drafts as Word documents", "\"DOCX export\""],
          ],
          note: "Built only from details stated in the resume; internals beyond these are not published here.",
        },
      ],
    },
    explore: {
      heading: "What this kind of platform opens up",
      intro: "These are general capabilities of the technologies involved, not additional claims about this project.",
      items: [
        { title: "Grounded drafting", text: "Retrieval-grounded generation lets a model draft from supplied source material and attach citations, so a reviewer can check each claim against its origin." },
        { title: "Right model for each step", text: "Orchestrating more than one model lets a pipeline route lighter tasks to smaller, faster models and reserve larger ones for harder reasoning." },
        { title: "Enterprise identity built in", text: "Single sign-on with Entra ID brings conditional access, group-based roles and centrally managed accounts to an application without it storing passwords." },
        { title: "Output in the format people already use", text: "Generating Word documents programmatically means drafts arrive in the editable format reviewers and committees already work in, ready for tracked changes." },
      ],
    },
    diagram: {
      nodes: [
        { id: "signin", label: "Secure sign-in (SSO)", kind: "actor" },
        { id: "ui", label: "Web app", kind: "service" },
        { id: "api", label: "Memo platform API", kind: "service" },
        { id: "llm", label: "GPT-4o / GPT-5-mini", kind: "service" },
        { id: "memo", label: "Cited memo draft (DOCX)", kind: "output" },
      ],
      edges: [
        { from: "signin", to: "ui" },
        { from: "ui", to: "api" },
        { from: "api", to: "llm" },
        { from: "llm", to: "memo" },
      ],
    },
    diagramDeep: [
      {
        title: "Request and sign-in",
        nodes: [
          { id: "ui", label: "React front end", kind: "service" },
          { id: "sso", label: "Entra ID SSO", kind: "service" },
          { id: "api", label: ".NET 10 API (13 endpoints)", kind: "service" },
        ],
        edges: [
          { from: "ui", to: "sso", label: "sign-in" },
          { from: "sso", to: "api" },
        ],
      },
      {
        title: "Draft the memo",
        nodes: [
          { id: "handoff", label: "Authenticated API request", kind: "data" },
          { id: "services", label: "25 services", kind: "service" },
          { id: "gpt4o", label: "GPT-4o", kind: "service" },
          { id: "mini", label: "GPT-5-mini", kind: "service" },
          { id: "memo", label: "Cited memo draft", kind: "output" },
          { id: "docx", label: "DOCX export", kind: "output" },
        ],
        edges: [
          { from: "handoff", to: "services" },
          { from: "services", to: "gpt4o", label: "orchestrates" },
          { from: "services", to: "mini" },
          { from: "gpt4o", to: "memo" },
          { from: "mini", to: "memo" },
          { from: "memo", to: "docx" },
        ],
      },
    ],
  },
  {
    id: "transcribe",
    rank: 4,
    title: "Transcribe AI — Speech-to-Text Desktop Application",
    year: "2026",
    badge: "Investec",
    tagline: "Speaker-labelled, timestamped transcripts in a desktop app.",
    tags: ["PyQt6", "MAI-Transcribe", "LLM Post-processing"],
    description:
      "PyQt6 desktop app producing speaker-labelled, timestamped transcripts with MAI-Transcribe and LLM post-processing, with Word/PDF export and 222 automated tests.",
    bullets: ["Eliminated $6,116+ per year in transcription subscription costs across 30+ analysts"],
    stats: [
      { kind: "stat", label: "Subscription cost saved", value: 6116, prefix: "$", suffix: "+/yr" },
      { kind: "stat", label: "Analysts", value: 30, suffix: "+" },
      { kind: "stat", label: "Automated tests", value: 222 },
    ],
    stack: [
      { group: "Desktop", items: ["PyQt6"] },
      { group: "Speech & language", items: ["MAI-Transcribe", "LLM post-processing"] },
      { group: "Export", items: ["Word/PDF export"] },
    ],
    recruiter: {
      headline: "Replaced paid transcription subscriptions, saving $6,116+ per year across 30+ analysts.",
      value: [
        {
          label: "Cost removed",
          text: "$6,116+ per year in transcription subscription costs eliminated across 30+ analysts.",
        },
        {
          label: "Reliability",
          text: "The application is backed by 222 automated tests.",
        },
      ],
      points: [
        "Built a desktop app (PyQt6) that turns speech into speaker-labelled, timestamped transcripts",
        "Combined MAI-Transcribe speech-to-text with an LLM post-processing step",
      ],
    },
    engineer: {
      highlights: [
        "PyQt6 desktop application",
        "MAI-Transcribe plus LLM post-processing, producing speaker-labelled, timestamped transcripts",
        "Word and PDF export, with 222 automated tests",
      ],
      tables: [
        {
          title: "Component responsibilities",
          columns: ["Component", "Responsibility", "From the resume"],
          rows: [
            ["PyQt6", "Desktop application", "\"Developed a PyQt6 app\""],
            ["MAI-Transcribe", "Speech-to-text, with LLM post-processing, for speaker-labelled, timestamped transcripts", "\"speaker-labelled, timestamped transcripts with MAI-Transcribe\""],
            ["LLM post-processing", "Processes the transcript after speech-to-text", "\"LLM post-processing\""],
            ["Word/PDF export", "Exports transcripts as Word or PDF documents", "\"Word/PDF export\""],
            ["Automated test suite", "Tests the application", "222 automated tests"],
          ],
          note: "Built only from details stated in the resume; internals beyond these are not published here.",
        },
      ],
    },
    explore: {
      heading: "What on-device speech tooling enables",
      intro: "These are general capabilities of the technologies involved, not additional claims about this project.",
      items: [
        { title: "Speaker diarisation", text: "Speech-to-text paired with diarisation attributes each segment to a speaker, turning a flat transcript into a structured record of who said what." },
        { title: "Timestamps as an index", text: "Word- or segment-level timestamps let a transcript link back to the audio, so any passage can be checked or replayed at its exact position." },
        { title: "Language-model clean-up", text: "A post-processing pass can correct punctuation, fix domain terminology and produce summaries or action lists from the raw transcript." },
        { title: "A desktop client with local control", text: "A native desktop framework such as Qt keeps file handling, export and user workflow on the user's machine, with the heavy transcription step behind a single service call." },
      ],
    },
    diagram: {
      nodes: [
        { id: "audio", label: "Audio recording", kind: "data" },
        { id: "app", label: "Desktop app", kind: "service" },
        { id: "stt", label: "Speech-to-text", kind: "service" },
        { id: "transcript", label: "Speaker-labelled transcript", kind: "output" },
        { id: "export", label: "Word / PDF", kind: "output" },
      ],
      edges: [
        { from: "audio", to: "app" },
        { from: "app", to: "stt" },
        { from: "stt", to: "transcript" },
        { from: "transcript", to: "export" },
      ],
    },
    diagramDeep: [
      {
        title: "Record and transcribe",
        nodes: [
          { id: "analyst", label: "Analyst", kind: "actor" },
          { id: "audio", label: "Audio recording", kind: "data" },
          { id: "app", label: "PyQt6 desktop app", kind: "service" },
          { id: "mai", label: "MAI-Transcribe", kind: "service" },
        ],
        edges: [
          { from: "analyst", to: "app" },
          { from: "audio", to: "app" },
          { from: "app", to: "mai" },
        ],
      },
      {
        title: "Polish and export",
        nodes: [
          { id: "handoff", label: "Raw transcription", kind: "data" },
          { id: "llm", label: "LLM post-processing", kind: "service" },
          { id: "transcript", label: "Speaker-labelled transcript", kind: "output" },
          { id: "word", label: "Word export", kind: "output" },
          { id: "pdf", label: "PDF export", kind: "output" },
        ],
        edges: [
          { from: "handoff", to: "llm" },
          { from: "llm", to: "transcript" },
          { from: "transcript", to: "word" },
          { from: "transcript", to: "pdf" },
        ],
      },
    ],
  },
  {
    id: "drhp",
    rank: 3,
    title: "DRHP to Excel — Document AI for IPO Prospectuses",
    year: "2026",
    badge: "Investec",
    tagline: "Tables, charts and infographics pulled from 400-page prospectuses.",
    tags: ["Azure AI Foundry Vision", "pdfplumber", "Document AI"],
    description:
      "Document-AI pipeline detecting tables, charts and infographics in 400-page prospectuses with Azure AI Foundry vision models and pdfplumber.",
    bullets: ["Cut extraction time from 2–3 days to 30 minutes"],
    stats: [
      {
        kind: "beforeAfter",
        label: "Extraction time",
        before: { prefix: "2–", value: 3, unit: "days" },
        after: { value: 30, unit: "minutes" },
      },
      { kind: "stat", label: "Pages per prospectus", value: 400 },
    ],
    stack: [
      { group: "Vision", items: ["Azure AI Foundry Vision"] },
      { group: "PDF parsing", items: ["pdfplumber"] },
      { group: "Approach", items: ["Document AI"] },
    ],
    recruiter: {
      headline:
        "Cut extraction of tables, charts and infographics from IPO prospectuses from 2–3 days to 30 minutes.",
      value: [
        {
          label: "Time saved",
          text: "Extraction from 400-page prospectuses fell from 2–3 days to 30 minutes.",
        },
        {
          label: "Scale",
          text: "The pipeline detects tables, charts and infographics in 400-page IPO prospectuses.",
        },
      ],
      points: [
        "Built a document-AI pipeline that detects tables, charts and infographics in IPO prospectuses (DRHP)",
        "Combined Azure AI Foundry vision models with pdfplumber to detect that content for extraction to Excel",
      ],
    },
    engineer: {
      highlights: [
        "Document-AI pipeline over 400-page IPO prospectuses (DRHP)",
        "Detects tables, charts and infographics with Azure AI Foundry vision models and pdfplumber",
        "Cut extraction from 2–3 days to 30 minutes",
      ],
      tables: [
        {
          title: "Component responsibilities",
          columns: ["Component", "Responsibility", "From the resume"],
          rows: [
            ["DRHP prospectus (PDF)", "Source document", "\"400-page prospectuses\""],
            ["Azure AI Foundry vision models", "Detect tables, charts and infographics", "\"detecting tables, charts and infographics … with Azure AI Foundry vision models and pdfplumber\""],
            ["pdfplumber", "Detects tables, charts and infographics, together with the vision models", "\"Azure AI Foundry vision models and pdfplumber\""],
            ["Excel output", "Destination of the extracted content", "Project title: \"DRHP to Excel\""],
          ],
          note: "Built only from details stated in the resume; internals beyond these are not published here.",
        },
      ],
    },
    explore: {
      heading: "What document AI makes possible",
      intro: "These are general capabilities of the technologies involved, not additional claims about this project.",
      items: [
        { title: "Layout-aware extraction", text: "Combining PDF parsing, which exposes text positions and ruling lines, with vision models that interpret page images handles tables and charts that text extraction alone flattens." },
        { title: "Visual content as structured data", text: "Vision models can locate charts and infographics on a page and describe or transcribe them, turning images into rows that can be analysed in a spreadsheet." },
        { title: "Consistent structure across long documents", text: "Rule-based and model-based detection apply the same procedure to every page, which suits long, regularly formatted filings." },
        { title: "Reuse across document types", text: "The same detect-then-extract pattern extends to other long financial and regulatory documents that mix prose, tables and figures." },
      ],
    },
    diagram: {
      nodes: [
        { id: "pdf", label: "400-page prospectus", kind: "data" },
        { id: "ai", label: "AI vision models", kind: "service" },
        { id: "found", label: "Tables, charts, infographics", kind: "data" },
        { id: "excel", label: "Excel output", kind: "output" },
      ],
      edges: [
        { from: "pdf", to: "ai" },
        { from: "ai", to: "found", label: "detects" },
        { from: "found", to: "excel" },
      ],
    },
    diagramDeep: [
      {
        title: "Extract from the prospectus",
        nodes: [
          { id: "pdf", label: "400-page prospectus", kind: "data" },
          { id: "plumber", label: "pdfplumber", kind: "service" },
          { id: "vision", label: "Azure AI Foundry vision", kind: "service" },
          { id: "found", label: "Tables, charts, infographics", kind: "data" },
          { id: "excel", label: "Excel output", kind: "output" },
        ],
        edges: [
          { from: "pdf", to: "plumber" },
          { from: "pdf", to: "vision" },
          { from: "plumber", to: "found" },
          { from: "vision", to: "found" },
          { from: "found", to: "excel" },
        ],
      },
    ],
  },
  {
    id: "azure-iac",
    rank: 5,
    title: "Azure Platform Engineering — Infrastructure as Code",
    year: "2026",
    badge: "Investec",
    tagline: "Entra ID, roles and RBAC automated as code.",
    tags: ["Terraform", "Bicep", "Entra ID", "RBAC"],
    description:
      "Automated Entra ID app registrations, roles and RBAC with Terraform across 5+ repositories.",
    bullets: ["Provisioned 11 Bicep modules spanning 15 Azure resource types"],
    stats: [
      { kind: "stat", label: "Repositories", value: 5, suffix: "+" },
      { kind: "stat", label: "Bicep modules", value: 11 },
      { kind: "stat", label: "Azure resource types", value: 15 },
    ],
    stack: [
      { group: "Infrastructure as Code", items: ["Terraform", "Bicep"] },
      { group: "Identity & access", items: ["Entra ID", "RBAC"] },
    ],
    recruiter: {
      headline:
        "Automated cloud identity and access setup as code across 5+ repositories, plus 11 Bicep modules spanning 15 Azure resource types.",
      value: [
        {
          label: "Trust & control",
          text: "Entra ID app registrations, roles and RBAC access rules are automated and defined as code.",
        },
        {
          label: "Reach",
          text: "The identity and access automation spans 5+ repositories.",
        },
        {
          label: "Scale",
          text: "11 Bicep modules provision 15 Azure resource types.",
        },
      ],
      points: [
        "Automated Entra ID app registrations, roles and RBAC with Terraform",
        "Provisioned 11 Bicep modules spanning 15 Azure resource types as code",
      ],
    },
    engineer: {
      highlights: [
        "Automated Entra ID app registrations, roles and RBAC with Terraform across 5+ repositories",
        "Provisioned 11 Bicep modules spanning 15 Azure resource types",
      ],
      tables: [
        {
          title: "Component responsibilities",
          columns: ["Component", "Responsibility", "From the resume"],
          rows: [
            ["Terraform", "Automates Entra ID app registrations, roles and RBAC", "across 5+ repositories"],
            ["Entra ID app registrations", "Application identities, managed as code", "\"Automated Entra ID app registrations\""],
            ["Roles and RBAC", "Access control, managed as code", "\"roles and RBAC\""],
            ["Bicep modules", "Provision Azure resources", "11 Bicep modules spanning 15 Azure resource types"],
          ],
          note: "Built only from details stated in the resume; internals beyond these are not published here.",
        },
      ],
    },
    explore: {
      heading: "What infrastructure as code makes possible",
      intro: "These are general capabilities of the technologies involved, not additional claims about this project.",
      items: [
        { title: "Repeatable environments", text: "Declaring resources in Terraform or Bicep lets the same definition create matching environments on demand, so dev, test and production differ only by parameters." },
        { title: "Drift detection", text: "Terraform compares real infrastructure against its state and configuration through a plan, and Azure's what-if operation previews Bicep changes, so out-of-band edits show up before they are applied." },
        { title: "Reviewable access control", text: "Entra ID app registrations, role assignments and RBAC defined in code go through pull requests, which leaves a version-controlled history of who was granted what and why." },
        { title: "Policy and quality gates in the pipeline", text: "Because infrastructure is plain text, CI can lint it, validate it and check it against policy rules before anything is deployed." },
      ],
    },
    diagram: {
      nodes: [
        { id: "code", label: "Infrastructure code", kind: "data" },
        { id: "identity", label: "Identity setup (Terraform)", kind: "service" },
        { id: "access", label: "Apps, roles, RBAC", kind: "output" },
        { id: "cloud", label: "Cloud setup (Bicep)", kind: "service" },
        { id: "resources", label: "15 Azure resource types", kind: "output" },
      ],
      edges: [
        { from: "code", to: "identity" },
        { from: "identity", to: "access" },
        { from: "code", to: "cloud" },
        { from: "cloud", to: "resources" },
      ],
    },
    diagramDeep: [
      {
        title: "Infrastructure as code",
        nodes: [
          { id: "repos", label: "5+ repositories", kind: "data" },
          { id: "terraform", label: "Terraform", kind: "service" },
          { id: "access", label: "Entra ID apps, roles, RBAC", kind: "output" },
          { id: "bicep", label: "11 Bicep modules", kind: "service" },
          { id: "resources", label: "15 Azure resource types", kind: "output" },
        ],
        edges: [
          { from: "repos", to: "terraform" },
          { from: "terraform", to: "access" },
          { from: "bicep", to: "resources", label: "provisions" },
        ],
      },
    ],
  },
  {
    id: "waste-segmentation",
    title: "Multi-Class Waste Segmentation",
    year: "MCA, VJTI",
    badge: "MCA Seminar, VJTI",
    tagline: "10-class litter segmentation on the TACO dataset.",
    tags: ["PyTorch", "Computer Vision", "UNet++", "Semantic Segmentation"],
    description:
      "Semantic segmentation of litter imagery on the TACO dataset, written up as a paper with co-author Dr. Sonali Ajankar (VJTI). Trained a UNet++ (EfficientNet-B3) model for 10-class semantic segmentation (nine waste supercategories plus Background), reaching 76.55% mIoU and 96.42% pixel accuracy on a held-out validation set.",
    bullets: [
      "Tackled class imbalance with weighted Focal-Dice loss and weighted sampling",
      "Benchmarked against a SegFormer-B1 baseline",
      "Consolidated 60 fine-grained TACO categories into 9 recycling-relevant supercategories plus Background",
      "Single-image inference of roughly 15–25 ms on GPU",
    ],
    stats: [
      { kind: "stat", label: "Mean IoU (mIoU)", value: 76.55, suffix: "%" },
      { kind: "stat", label: "Pixel accuracy", value: 96.42, suffix: "%" },
      {
        kind: "beforeAfter",
        label: "Label space",
        before: { value: 60, unit: "fine-grained classes" },
        after: { value: 9, unit: "supercategories" },
      },
      { kind: "stat", label: "Training images", value: 1215, prefix: "~" },
      { kind: "stat", label: "Inference per image (GPU)", value: 25, prefix: "~15–", suffix: " ms" },
      { kind: "stat", label: "Classes (incl. Background)", value: 10 },
    ],
    stack: [
      { group: "Framework", items: ["PyTorch", "segmentation_models_pytorch"] },
      { group: "Model", items: ["UNet++", "EfficientNet-B3"] },
      { group: "Data", items: ["TACO", "pycocotools", "Albumentations", "OpenCV"] },
      {
        group: "Training",
        items: ["AdamW", "OneCycleLR", "AMP", "WeightedRandomSampler", "Weighted Focal-Dice loss"],
      },
    ],
    recruiter: {
      headline:
        "Built a computer-vision model that labels litter pixel by pixel across nine material types, scoring 76.55% mean IoU on held-out photos.",
      value: [
        {
          label: "Real-world use",
          text: "Produces material-aware waste masks (plastic, paper, metal, glass and more) for sorting, which binary waste-versus-background segmentation cannot provide.",
        },
        {
          label: "Real-world use",
          text: "The paper names CCTV monitoring, conveyor-belt sorting and environmental surveys as possible deployment pathways, with inference of roughly 15–25 ms per image on a GPU.",
        },
        {
          label: "Rigour",
          text: "Judged on mean IoU rather than pixel accuracy, because over 90% of pixels are background and a model that finds no litter would still score above 90%.",
        },
      ],
      points: [
        "Trained a UNet++ (EfficientNet-B3) model on the TACO dataset that labels litter pixel by pixel.",
        "Grouped 60 fine-grained litter labels into 9 recycling-relevant material groups plus background, because many labels had too few examples to learn from.",
        "Countered heavy class imbalance with a weighted Focal-Dice loss and weighted sampling, and benchmarked against a SegFormer-B1 baseline.",
        "Result: 76.55% mean IoU and 96.42% pixel accuracy on held-out images.",
      ],
    },
    engineer: {
      highlights: [
        "UNet++ from segmentation_models_pytorch with an ImageNet-pretrained EfficientNet-B3 encoder: 512 × 512 RGB in, 10-channel logits out through a 1 × 1 head, about 15M trainable parameters",
        "Weighted Focal-Dice loss (focal γ = 2.0, 0.4 Focal / 0.6 Dice) with inverse-frequency class weights; Dice averaged over waste classes only",
        "AdamW with OneCycleLR, AMP (GradScaler), and gradient accumulation (4 × 8 = effective batch 32), plus a WeightedRandomSampler for class balance",
        "COCO polygons rasterised to masks with pycocotools; Albumentations augmentation includes sun flare, shadow, fog, motion blur and ISO noise to mimic outdoor CCTV conditions",
        "Best checkpoint at epoch 59: 76.55% mIoU, 96.42% pixel accuracy, train/val loss 0.301 / 0.359",
        "Python 3.10, PyTorch 2.0, segmentation_models_pytorch 0.3.3, single NVIDIA GPU, fixed seed 42",
      ],
      decisions: [
        {
          title: "Loss design mattered more than architecture",
          body: "UNet++ improves on U-Net through richer skip aggregation, but the more decisive choice was the loss. The Focal term suppresses the gradient dominance of easy background pixels, while the Dice term stops the model reaching a low loss by predicting large correct background regions.",
        },
        {
          title: "Dice excludes Background",
          body: "The Dice component is averaged across waste classes only. Including Background would let the model earn a low Dice loss by correctly predicting large background regions.",
        },
        {
          title: "Cross-entropy alone was not enough",
          body: "Informal ablations showed pure cross-entropy training produces near-zero Waste IoU on this heavily imbalanced data, which is why the hybrid Focal-Dice loss was used.",
        },
        {
          title: "Dice weight held at 0.6",
          body: "Increasing the Dice weight beyond roughly 0.7 introduced training instability from noisier region-level gradients, so the loss uses 0.4 Focal and 0.6 Dice.",
        },
        {
          title: "EfficientNet-B3 over heavier encoders",
          body: "Its lower parameter count relative to ResNet-50 or ResNet-101 reduces overfitting risk on a 1,215-image training set. Its squeeze-and-excitation blocks recalibrate features per channel, and its five-stage encoder provides more skip levels than the four-stage ResNet family for finer multi-scale fusion in the UNet++ decoder.",
        },
        {
          title: "Consolidate 60 labels into 9 supercategories",
          body: "Training 60 categories from 1,215 images is not viable: categories such as batteries, shoes and rope appear too infrequently to learn reliably. Material type also determines the recycling stream in practice, so the 60 labels collapse into nine material supercategories plus Background.",
        },
        {
          title: "Sampler weights from the rarest class",
          body: "A WeightedRandomSampler weights each training image by the inverse pixel frequency of the rarest waste class it contains, so each batch holds a more balanced mix of supercategories.",
        },
        {
          title: "Nearest-neighbour for masks",
          body: "Masks are resized with nearest-neighbour interpolation (images use bilinear) so fractional class indices cannot corrupt labels. At inference the predicted mask is upsampled to the original resolution with nearest-neighbour to avoid blurring class boundaries.",
        },
      ],
      limits: [
        "Objects smaller than roughly 30 pixels on a side are often missed, because of encoder downsampling at the bottleneck",
        "Boundary over-segmentation, a known property of Dice-trained models",
        "Small training set (about 1,215 images) with class imbalance; the roughly 135-image validation set makes per-epoch IoU noisy",
        "Annotation noise in TACO caps achievable mIoU regardless of model capacity",
        "No instance-level separation: semantic masks give no per-object masks or counts",
        "No temporal consistency in frame-by-frame video inference",
        "Next: a larger backbone (EfficientNet-B5, ConvNeXt or a SegFormer encoder) for small objects via global self-attention and higher spatial resolution",
        "Next: a boundary-aware loss term, computed from the distance transform of the ground-truth boundary mask",
        "Next: INT8 quantisation targeting sub-30 ms inference on edge GPUs such as NVIDIA Jetson",
        "Next: instance segmentation with Mask2Former for per-object masks and counts",
      ],
      bars: [
        {
          title: "Original TACO categories per supercategory",
          caption: "60 original labels consolidated into 9 supercategories plus Background",
          unit: "labels",
          items: [
            { label: "Plastic", value: 23, detail: "Bottles, caps, bags, wrappers, film, straws, cups, foam" },
            { label: "Paper", value: 11, detail: "Normal paper, cartons, toilet paper, blister packs" },
            { label: "Metal", value: 8, detail: "Drink/food cans, pop tabs, foil, bottle caps" },
            { label: "Glass", value: 3, detail: "Glass bottles, glass jars, broken glass" },
            { label: "Cigarette", value: 3, detail: "Cigarette butts" },
            { label: "Bio/Food", value: 2, detail: "Food waste, biodegradable waste" },
            { label: "Other/Textile", value: 4, detail: "Rope and strings, shoe, clothing, miscellaneous" },
            { label: "Hazardous", value: 1, detail: "Battery" },
            { label: "Unlabelled", value: 5, detail: "Unlabelled litter annotations" },
          ],
        },
      ],
      tables: [
        {
          title: "Training hyperparameters",
          columns: ["Hyperparameter", "Value"],
          rows: [
            ["Optimiser", "AdamW"],
            ["Base learning rate", "1 × 10⁻⁴"],
            ["Max learning rate (OneCycleLR)", "3 × 10⁻⁴"],
            ["Weight decay", "1 × 10⁻²"],
            ["LR schedule", "OneCycleLR (1-cycle policy)"],
            ["Focal loss γ", "2.0"],
            ["Loss weight α (Focal)", "0.4"],
            ["Loss weight 1−α (Dice)", "0.6"],
            ["Physical batch size", "4"],
            ["Gradient accumulation steps", "8"],
            ["Effective batch size", "32"],
            ["Sampler", "WeightedRandomSampler"],
            ["Early stopping / target mIoU", "≥ 0.70 (break)"],
            ["Mixed precision", "AMP (GradScaler)"],
            ["Encoder weights", "ImageNet"],
            ["Input resolution", "512 × 512"],
            ["Random seed", "42"],
          ],
          note: "Best mIoU reached at epoch 59.",
        },
        {
          title: "Comparison with prior TACO segmentation work",
          columns: ["Method", "Task", "Architecture", "Classes", "Metric", "Score"],
          rows: [
            ["Proença & Simões (2020)", "Instance seg.", "Mask R-CNN (ResNet-50 FPN)", "10", "AP (ratio score) †", "19.4 ± 1.5"],
            ["Kozodaev et al. (2021)", "Instance seg.", "Mask R-CNN (ResNet-50 FPN)", "10", "AP@IoU[0.50] †", "27.0%"],
            ["Wang et al. (2020)", "Binary semantic seg.", "DeepLabv3-ML (ResNet-101)", "2", "mIoU ‡", "92.90%"],
            ["This work", "Multi-class semantic seg.", "UNet++ (EfficientNet-B3)", "10", "mIoU", "76.55%"],
            ["This work", "Multi-class semantic seg.", "UNet++ (EfficientNet-B3)", "10", "Pixel accuracy", "96.42%"],
          ],
          note: "† AP is instance-level average precision; it is not directly comparable to semantic mIoU. ‡ Two-class (waste vs. background) mIoU; not comparable to 10-class mIoU. The 76.55% is computed over 10 classes including a dominant background, so a direct numerical comparison with a two-class mIoU is not meaningful; the paper's point is that binary segmentation cannot separate plastic from metal from glass.",
        },
      ],
    },
    explore: {
      heading: "What segmentation makes possible",
      intro: "These are general capabilities of the technology, not additional claims about this project.",
      items: [
        { title: "Material-aware sorting", text: "Per-pixel class masks tell a system not just that an object is present but which material it is, which is what separating recycling streams needs." },
        { title: "Beyond bounding boxes", text: "Segmentation gives the exact outline of irregular, overlapping or crumpled items, which suits robotic picking and area-based estimates better than rectangles." },
        { title: "Monitoring from existing cameras", text: "The same trained model can be run over fixed-camera footage or survey photos to map where litter accumulates and track how it changes between visits." },
        { title: "From semantic to instance", text: "Adding instance segmentation or tracking on top of class masks extends the approach to counting individual items and following them across frames." },
      ],
    },
    diagram: {
      nodes: [
        { id: "photos", label: "Litter photos (TACO)", kind: "data" },
        { id: "prep", label: "Clean up + group labels", kind: "service" },
        { id: "train", label: "Train segmentation model", kind: "service" },
        { id: "eval", label: "Score on held-out photos", kind: "service" },
        { id: "map", label: "Pixel-level waste map", kind: "output" },
      ],
      edges: [
        { from: "photos", to: "prep" },
        { from: "prep", to: "train" },
        { from: "train", to: "eval" },
        { from: "train", to: "map" },
      ],
    },
    diagramDeep: [
      {
        title: "Prepare the data",
        nodes: [
          { id: "taco", label: "TACO images + COCO polygons", kind: "data" },
          { id: "verify", label: "File verification (~1,350)", kind: "service" },
          { id: "masks", label: "Masks via pycocotools", kind: "service" },
          { id: "consolidate", label: "Consolidate 60 → 9 classes", kind: "service" },
        ],
        edges: [
          { from: "taco", to: "verify" },
          { from: "verify", to: "masks" },
          { from: "masks", to: "consolidate" },
        ],
      },
      {
        title: "Shape the batches",
        nodes: [
          { id: "handoff", label: "Class-consolidated masks", kind: "data" },
          { id: "resize", label: "512×512 + ImageNet norm", kind: "service" },
          { id: "split", label: "90:10 train/val split", kind: "service" },
          { id: "augment", label: "Augment (Albumentations)", kind: "service" },
          { id: "sampler", label: "WeightedRandomSampler", kind: "service" },
          { id: "val", label: "Validation: resize + norm", kind: "data" },
        ],
        edges: [
          { from: "handoff", to: "resize" },
          { from: "resize", to: "split" },
          { from: "split", to: "augment", label: "train" },
          { from: "augment", to: "sampler" },
          { from: "split", to: "val", label: "validation" },
        ],
      },
      {
        title: "Train the model",
        nodes: [
          { id: "handoff", label: "Balanced training batches", kind: "data" },
          { id: "encoder", label: "EfficientNet-B3 encoder", kind: "service" },
          { id: "decoder", label: "UNet++ decoder + 1×1 head", kind: "service" },
          { id: "loss", label: "Weighted Focal-Dice loss", kind: "service" },
          { id: "optim", label: "AdamW + OneCycleLR (AMP)", kind: "service" },
        ],
        edges: [
          { from: "handoff", to: "encoder" },
          { from: "encoder", to: "decoder" },
          { from: "decoder", to: "loss" },
          { from: "loss", to: "optim" },
        ],
      },
      {
        title: "Evaluate and infer",
        nodes: [
          { id: "handoff", label: "Trained checkpoint", kind: "data" },
          { id: "eval", label: "mIoU + pixel accuracy", kind: "output" },
          { id: "softmax", label: "Softmax + argmax", kind: "service" },
          { id: "upsample", label: "Nearest-neighbour upsample", kind: "service" },
          { id: "overlay", label: "Colour overlay", kind: "output" },
        ],
        edges: [
          { from: "handoff", to: "eval" },
          { from: "handoff", to: "softmax" },
          { from: "softmax", to: "upsample" },
          { from: "upsample", to: "overlay" },
        ],
      },
    ],
    paper: {
      title: "Multi-Class Waste Segmentation on TACO Dataset Using UNet++",
      authors:
        "Utkarsh Rajesh Khandelwal and Dr. Sonali Ajankar, Veermata Jijabai Technological Institute (VJTI), Mumbai",
      abstract:
        "Outdoor waste segmentation suffers from extreme class imbalance: background pixels dominate, so conventional pixel accuracy fails to reflect how well waste is actually localised. This paper presents a semantic segmentation framework based on UNet++ with an EfficientNet-B3 encoder for multi-class waste segmentation on the TACO (Trash Annotations in Context) dataset. The fine-grained categories are consolidated into nine material-oriented supercategories (Plastic, Paper, Metal, Glass, Cigarette, Bio/Food, Other/Textile, Hazardous and Unlabelled Litter) plus Background, preserving all annotated instances. To counter the imbalance, training combines a custom Weighted Focal Dice Loss with inverse-frequency class weights, OneCycleLR, AdamW, Automatic Mixed Precision and a WeightedRandomSampler. On a held-out validation set the model reaches 96.42% peak pixel accuracy and 76.55% best mIoU. Boundary over-segmentation and very small objects remain challenging.",
      gap:
        "Prior TACO work used either Mask R-CNN instance segmentation, reporting Average Precision of 19.4 (Proença and Simões) and 27.0% (Kozodaev et al.), or binary waste-versus-background segmentation, reaching 92.90% two-class mIoU (Wang et al.) without the material-type classification that sorting needs. No prior study addressed dense multi-class, material-aware waste segmentation with a nested encoder-decoder architecture, imbalance-aware hybrid optimisation and category consolidation. These figures are not directly comparable: AP is an instance-level detection measure, and a two-class mIoU cannot be compared numerically with a 10-class mIoU.",
      contributions: [
        "A ten-class dense segmentation pipeline on TACO (nine waste supercategories plus Background), built on UNet++ with an EfficientNet-B3 encoder and trained with a custom Weighted Focal Dice Loss.",
        "A category consolidation strategy that maps 60 fine-grained TACO classes into nine recycling-relevant supercategories, improving per-class training density.",
        "Empirical validation that the hybrid training strategy, including a WeightedRandomSampler and OneCycleLR scheduling, achieves a best mIoU of 76.55% on the TACO validation split.",
        "An analysis of the key failure modes, chiefly boundary over-segmentation and missed objects smaller than about 30 pixels on a side, to guide future improvements.",
      ],
      lessons: [
        "On severely imbalanced segmentation data, the choice of evaluation metric decides whether genuine failure modes are visible: pixel accuracy rewards predicting background, whereas mIoU penalises a model that ignores waste.",
        "A hybrid Focal-Dice loss optimises hard-example discrimination and region-level overlap at the same time, and the paper concludes this matters more than any single architectural choice.",
      ],
      figures: [
        {
          key: "fig1",
          alt: "Architecture diagram: an input image passes through the five stages of an EfficientNet-B3 encoder, the nested UNet++ skip pathways and a final 1 × 1 convolution that produces the output logit tensor.",
          caption: "Fig. 1. Proposed UNet++ with EfficientNet-B3 encoder for multi-class waste segmentation.",
        },
        {
          key: "fig2",
          alt: "Two line charts across 40 epochs: the left plots training and validation loss, the right plots pixel accuracy and Waste IoU.",
          caption:
            "Fig. 2. Training dynamics over a 40-epoch window. Left: training loss declines from ≈1.5 to below 0.75; validation loss tracks closely. Right: pixel accuracy stabilises near 97%; Waste IoU rises toward 67% with epoch-to-epoch oscillation caused by variable class composition in the 135-image validation set.",
        },
        {
          key: "fig3",
          alt: "Three line charts across roughly 21 early epochs: training and validation loss, validation Waste IoU and mean IoU, and training and validation accuracy.",
          caption:
            "Fig. 3. Early training window (≈21 epochs). Left: training loss declining from ≈0.97 to ≈0.84. Centre: Waste IoU oscillating between 11–13% and mean IoU fluctuating around 24%. Right: training accuracy in the 84–86% range; validation accuracy more volatile between 81–88%.",
        },
        {
          key: "fig4",
          alt: "Line chart of accuracy against epochs, with training accuracy as a dashed blue line and validation accuracy as a solid red line.",
          caption:
            "Fig. 4. Pixel accuracy over the full training run. Training accuracy (dashed blue) stabilises around 84% in later epochs. Validation accuracy (solid red) peaks near 88% at epoch 5 and drifts into the 81–84% range. Since validation loss remained stable throughout, this drift reflects small-sample variability rather than overfitting.",
        },
      ],
    },
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

export const experienceRow = projects
  .filter((p) => p.badge === "Investec")
  .sort((a, b) => a.rank - b.rank);

export const projectsRow = projects.filter((p) => p.badge !== "Investec");

export const skillGenres = [
  {
    genre: "GenAI & LLMs",
    skills: ["Agentic AI", "RAG", "GraphRAG", "LLM Tool Calling", "Azure OpenAI", "Azure AI Foundry Agents"],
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
    description: "Liaison for 60+ students on scheduling and administration.",
  },
  {
    id: "tp",
    title: "Committee Member, Training & Placement Cell, VJTI",
    description: "Campus recruitment for 60+ students.",
  },
  {
    id: "debate",
    title: "Department Coordinator, Debate & Literary Arts Club, VJTI",
    description: "4 inter-college events, 10+ volunteers.",
  },
];
