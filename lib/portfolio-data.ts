import type {
  Certification,
  Education,
  Experience,
  LabItem,
  NavItem,
  Project,
  Recognition,
  SkillGroup,
} from "./project-types";

export const siteConfig = {
  name: "Maham Wajid",
  monogram: "MW",
  headline:
    "Software Engineer · Python Backend & Full-Stack · LLM Evaluation · Product/HCI",
  tagline:
    "Engineering dependable systems. Evaluating intelligent ones. Designing clearer experiences.",
  roleLine:
    "Software Engineer building dependable systems and evaluating intelligent ones.",
  supporting:
    "I design Python-first backend systems, full-stack product workflows and structured evaluations for AI coding agents. My work connects software reliability, data quality and human-centred interface thinking.",
  eyebrow: "SOFTWARE ENGINEERING · AI EVALUATION · PRODUCT/HCI",
  location: "Pakistan",
  email: "ping.maham@gmail.com",
  github: "https://github.com/Maham-Wajid",
  linkedin: "https://www.linkedin.com/in/maham-wajid/",
  cvPath: "/resume/Maham-Wajid-CV.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://maham-wajid.vercel.app",
  portraits: {
    avatar: "/images/portraits/maham-avatar.png",
    professional: "/images/portraits/maham-professional.png",
    workspace: "/images/portraits/maham-workspace.png",
  },
  metadata: {
    title: "Maham Wajid — Software Engineer, LLM Evaluation & Product/HCI",
    description:
      "Portfolio of Maham Wajid, a Python-focused software engineer working across backend systems, full-stack products, coding-agent evaluation and human-centred technology.",
  },
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/ai-evaluation", label: "AI Evaluation" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const animatedRoles = [
  "Python Backend Engineer",
  "Full-Stack Product Engineer",
  "LLM Evaluation Engineer",
  "System Design Practitioner",
  "Product & HCI Explorer",
] as const;

export const signalStrip = [
  {
    title: "Python-first engineering",
    detail: "APIs, services and data-heavy backends",
  },
  {
    title: "Backend + full-stack delivery",
    detail: "Production workflows across web and mobile",
  },
  {
    title: "Coding-agent evaluation",
    detail: "Terminal-Bench task design and review",
  },
  {
    title: "AI, data science and HCI education",
    detail: "BCS focus areas at UET Lahore",
  },
  {
    title: "Award-recognized VR final-year project",
    detail: "MetaMart — university recognition context",
  },
  {
    title: "Open to aligned roles",
    detail: "Engineering, AI evaluation and product-focused work",
  },
] as const;

export const roleLenses = [
  {
    id: "engineering" as const,
    title: "Systems Engineering",
    description:
      "APIs, backend architecture, microservices, data models, integrations and production workflows.",
  },
  {
    id: "ai-evaluation" as const,
    title: "AI Evaluation",
    description:
      "Coding-agent task design, reliability analysis, instruction-following evaluation and structured technical feedback.",
  },
  {
    id: "product-hci" as const,
    title: "Product & Human Interaction",
    description:
      "Full-stack product delivery, HCI, UI/UX thinking, VR interfaces and interaction research.",
  },
] as const;

export const evaluationProcess = [
  "Task Specification",
  "Agent Attempt",
  "Behaviour Inspection",
  "Failure Analysis",
  "Evidence-Based Feedback",
  "Dataset / Process Improvement",
] as const;

export const failureModes = [
  "Incorrect assumptions",
  "Incomplete execution",
  "Environment misuse",
  "Hallucinated success",
  "Broken edge cases",
  "Poor instruction following",
  "Fragile patches",
  "Missing verification",
] as const;

export const evaluationCapabilities = [
  "Task design",
  "Environment understanding",
  "Expected-behaviour definition",
  "Agent execution review",
  "Failure-mode classification",
  "Reliability assessment",
  "Instruction-following analysis",
  "Structured evaluator feedback",
  "Data and process improvement",
] as const;

export const architectureFlow = [
  "Client",
  "API Gateway",
  "Authentication",
  "Domain Services",
  "Data Layer",
  "Search / Cache / Integrations",
  "Logging and Monitoring",
] as const;

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    items: [
      { name: "Python", maturity: "Production experience" },
      { name: "FastAPI", maturity: "Production experience" },
      { name: "Django", maturity: "Production experience" },
      { name: "REST APIs", maturity: "Production experience" },
    ],
  },
  {
    title: "Architecture",
    items: [
      { name: "Microservices", maturity: "Production experience" },
      { name: "System design", maturity: "Production experience" },
      { name: "Data modelling", maturity: "Production experience" },
      { name: "Authentication", maturity: "Production experience" },
      { name: "Authorization", maturity: "Production experience" },
      { name: "API gateways", maturity: "Production experience" },
      { name: "Third-party integrations", maturity: "Production experience" },
    ],
  },
  {
    title: "Reliability",
    items: [
      { name: "Logging", maturity: "Production experience" },
      { name: "Monitoring", maturity: "Production experience" },
      { name: "Error handling", maturity: "Production experience" },
      { name: "Failover thinking", maturity: "Project experience" },
      { name: "Performance optimization", maturity: "Project experience" },
    ],
  },
  {
    title: "Data",
    items: [
      { name: "SQL", maturity: "Production experience" },
      { name: "Django ORM", maturity: "Production experience" },
      { name: "Search", maturity: "Production experience" },
      { name: "Filtering", maturity: "Production experience" },
      { name: "Synchronization", maturity: "Production experience" },
      { name: "Structured domain models", maturity: "Production experience" },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      { name: "React", maturity: "Production experience" },
      { name: "Vue", maturity: "Project experience" },
      { name: "React Native", maturity: "Project experience" },
      { name: "Flutter", maturity: "Project experience" },
    ],
  },
  {
    title: "Platform",
    items: [
      { name: "Docker", maturity: "Project experience" },
      { name: "AWS-related application work", maturity: "Project experience" },
    ],
  },
];

export const productPanels = {
  headline: "Engineering that understands the interface.",
  evidence: [
    "Human-computer interaction education",
    "UI/UX design focus",
    "VR e-commerce thesis",
    "Flutter learning application",
    "Full-stack product workflows",
    "User-role and business-flow understanding",
  ],
  panels: [
    {
      title: "Product Thinking",
      items: [
        "User and business workflows",
        "Multi-role systems",
        "Feature ownership",
        "Requirement clarification",
      ],
    },
    {
      title: "Interaction Design",
      items: [
        "Information hierarchy",
        "Accessible interfaces",
        "Prototyping",
        "Mobile and web flows",
      ],
    },
    {
      title: "Emerging Interfaces",
      items: [
        "VR interaction",
        "Spatial commerce",
        "Neurointerfaces & Emerging Interaction Systems — Research Interest",
        "Human-AI interaction",
      ],
    },
  ],
} as const;

export const principles = [
  "Verify system behaviour",
  "Make failure states visible",
  "Protect sensitive information",
  "Prefer traceable decisions",
  "Avoid misleading AI claims",
  "Design for human oversight",
  "Document assumptions",
  "Curate data carefully",
  "Build accessible interfaces",
] as const;

export const experiences: Experience[] = [
  {
    id: "turing",
    role: "LLM Trainer / AI Model Evaluation Engineer",
    organization: "Turing",
    location: "United States",
    dateRange: "Feb 2026 – Jun 2026",
    responsibilities: [
      "Designed, reviewed and evaluated software-engineering tasks for AI coding agents across Terminal-Bench variants.",
      "Delivered structured feedback on reliability, accuracy and instruction-following to support data and process improvement.",
      "Contributed to AI model improvement workflows for coding agents and LLM-based software-engineering systems.",
    ],
    technicalFocus: [
      "Coding-agent evaluation",
      "Terminal-Bench task design",
      "Structured technical feedback",
      "Failure analysis",
    ],
    keyEvidence: [
      "Evaluates agent behaviour with dual perspective: how developers solve problems and where agents fail.",
      "Supports continuous improvement without claiming direct foundation-model training ownership.",
    ],
  },
  {
    id: "thinkrealty",
    role: "Backend Developer",
    organization: "ThinkRealty Real Estate Agency",
    location: "United Arab Emirates",
    dateRange: "Sep 2025 – Feb 2026",
    responsibilities: [
      "Built backend systems for a CRM managing Dubai real-estate data, listings, agencies, developers, units, lands, buildings and customer-facing workflows.",
      "Designed APIs, structured complex property data, integrated third-party sources and supported microservices architecture.",
      "Owned critical workflows spanning search, synchronization, authentication, authorization, API gateway flows and error monitoring.",
    ],
    technicalFocus: [
      "Python backend",
      "Microservices",
      "Data modelling",
      "API gateway",
      "Search and synchronization",
    ],
    keyEvidence: [
      "Converted unclear property-domain requirements into structured backend services.",
      "Work anonymized; proprietary diagrams and code are not published.",
    ],
  },
  {
    id: "devsinc-ii",
    role: "Software Engineer II",
    organization: "Devsinc",
    location: "Pakistan",
    dateRange: "May 2025 – Aug 2025",
    responsibilities: [
      "Took greater ownership of production full-stack work on a vehicle marketplace and dealer/consultant platform.",
      "Developed and improved FastAPI backend services for listings, inquiries, consultant workflows, dealer operations and search.",
      "Supported filtering, listing retrieval, form submission and workflow routing with database queries and business logic.",
    ],
    technicalFocus: [
      "FastAPI",
      "Backend APIs",
      "Frontend workflows",
      "Search and filtering",
    ],
    keyEvidence: [
      "Moved from task execution toward independent feature ownership and quality-focused delivery.",
    ],
  },
  {
    id: "devsinc-i",
    role: "Software Engineer I",
    organization: "Devsinc",
    location: "Pakistan",
    dateRange: "May 2024 – May 2025",
    responsibilities: [
      "Contributed full-stack work across e-commerce, rewards, mobile and automotive-related systems.",
      "Delivered backend services, frontend interfaces, mobile features, database operations and multi-role platform workflows.",
      "Maintained documentation, incorporated review feedback and delivered before deadlines.",
    ],
    technicalFocus: [
      "Full-stack delivery",
      "Multi-role platforms",
      "Backend and frontend coordination",
    ],
    keyEvidence: [
      "Strengthened product-logic understanding alongside code-level delivery.",
    ],
  },
];

export const education: Education = {
  degree: "Bachelor’s of Computer Science",
  institution: "University of Engineering and Technology, Lahore",
  location: "Lahore, Pakistan",
  dateRange: "Oct 2019 – Aug 2023",
  grade: "3.45 / 4.00",
  focusAreas: [
    "Artificial Intelligence",
    "Software Engineering",
    "Database Systems",
    "Human-Computer Interaction",
    "Machine Learning",
    "Data Science",
    "UI/UX Design",
  ],
  thesis: "Virtual Reality-Based E-Commerce Web Application — MetaMart",
};

export const certifications: Certification[] = [
  {
    title: "Front-End Web Development with React",
    issuer: "Coursera",
  },
  {
    title: "HSK Level 1 Chinese Language Certificate",
    issuer: "UET Lahore",
  },
  {
    title: "LinkedIn Learning Certifications",
    issuer: "LinkedIn Learning",
  },
];

export const recognitions: Recognition[] = [
  {
    title: "Recognized for Best Final Year Project context",
    org: "UET Lahore",
    description:
      "Recognized among the top 10 best performing and creative final-year projects in the final presentation of thesis and project by university authorities and visiting organizations.",
  },
  {
    title: "Selected as Instructor for Devsinc Trainee Program",
    org: "Devsinc",
    description:
      "Trained non-technical learners in web development fundamentals, logical thinking and content-development concepts.",
  },
];

export const projects: Project[] = [
  {
    slug: "llm-coding-agent-evaluation",
    title: "LLM Coding-Agent Evaluation",
    shortTitle: "Coding-Agent Evaluation",
    category: ["AI Evaluation", "Research"],
    lens: ["ai-evaluation"],
    summary:
      "Structured evaluation of AI coding agents on software-engineering tasks, focused on reliability, accuracy and instruction following.",
    context:
      "Professional evaluation work supporting continuous improvement of coding-agent workflows through carefully designed tasks and evidence-based feedback.",
    problem:
      "Coding agents can appear successful while failing quietly through incorrect assumptions, fragile patches or incomplete verification.",
    constraints: [
      "Confidential task content cannot be published",
      "Evaluation must remain reproducible and reviewable",
      "Feedback must be structured for data and process improvement",
    ],
    role: "LLM Trainer / AI Model Evaluation Engineer",
    responsibilities: [
      "Software-engineering task design for coding agents",
      "Terminal-Bench variant review and evaluation",
      "Reliability and accuracy assessment",
      "Instruction-following review",
      "Structured technical feedback for continuous improvement",
    ],
    approach: [
      "Define expected behaviour and environment constraints",
      "Inspect agent attempts against acceptance criteria",
      "Classify failure modes and missing verification",
      "Feed evidence back into dataset and process improvements",
    ],
    technologies: [
      "Terminal-Bench",
      "Software-engineering task design",
      "Structured evaluation",
      "Technical writing",
    ],
    decisions: [
      "Prioritize observable behaviour over speculative model claims",
      "Keep confidential evaluation material private",
    ],
    outcome:
      "Outcome unavailable as a public metric; work supported internal evaluation and process improvement workflows.",
    learned: [
      "Strong evaluators understand both developer problem-solving and agent failure patterns.",
      "Instruction following and verification are as important as partial task completion.",
    ],
    responsibleNotes: [
      "Do not expose confidential task data",
      "Avoid claiming direct foundation-model training ownership",
      "Prefer evidence-based feedback over spectacle",
    ],
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    featured: true,
    relatedSlugs: ["dubai-real-estate-crm", "ownership-transfer-system"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "dubai-real-estate-crm",
    title: "Dubai Real-Estate CRM Architecture",
    shortTitle: "Real-Estate CRM",
    category: ["Backend", "System Design"],
    lens: ["engineering"],
    summary:
      "Backend architecture for a CRM platform managing complex Dubai property data, listings, agencies and customer-facing workflows.",
    context:
      "ThinkRealty Real Estate Agency needed backend systems capable of modelling dense property relationships and supporting distributed service flows.",
    problem:
      "Property domains mix listings, agencies, developers, units, lands, buildings and customer workflows with unclear and evolving requirements.",
    constraints: [
      "Complex multi-entity property data",
      "Microservices communication and gateway flows",
      "Third-party integrations and synchronization needs",
      "Proprietary internals remain unpublished",
    ],
    role: "Backend Developer",
    responsibilities: [
      "Complex property data modelling",
      "API design",
      "Authentication and authorization",
      "API gateway flows",
      "Microservices support",
      "Search and synchronization",
      "Third-party integrations",
      "Monitoring and error handling",
    ],
    approach: [
      "Structure domain models around real property entities and relationships",
      "Expose stable APIs for listing and workflow needs",
      "Route authenticated traffic through gateway and service boundaries",
      "Monitor failures and keep synchronization paths observable",
    ],
    technologies: [
      "Python",
      "REST APIs",
      "Microservices",
      "Authentication",
      "Authorization",
      "API Gateway",
      "Search",
      "Logging",
      "Monitoring",
    ],
    decisions: [
      "Favour structured domain models over ad-hoc property fields",
      "Publish only anonymized architectural narratives",
    ],
    outcome:
      "Outcome unavailable as a public metric; delivered backend capabilities for search, sync, integrations and protected workflows.",
    learned: [
      "Ambiguous real-estate data becomes tractable when modelled as explicit entities and contracts.",
      "Gateway, auth and monitoring are part of the product surface, not afterthoughts.",
    ],
    responsibleNotes: [
      "Do not publish confidential code or internal diagrams",
      "Use simplified conceptual architecture only",
    ],
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    featured: true,
    relatedSlugs: ["vehicle-marketplace", "ownership-transfer-system"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "metamart-vr-ecommerce",
    title: "MetaMart — VR E-Commerce",
    shortTitle: "MetaMart",
    category: ["HCI", "VR", "Product"],
    lens: ["product-hci"],
    summary:
      "Computer-science final-year project exploring a virtual-reality shopping experience and e-commerce interaction design.",
    context:
      "Bachelor’s thesis at UET Lahore investigating how spatial interfaces can support product discovery and shopping workflows.",
    problem:
      "Traditional e-commerce interfaces flatten product exploration; VR offers presence but raises interaction and usability challenges.",
    constraints: [
      "Academic timeline and scope",
      "Unity/C# implementation constraints",
      "Need for clear interaction concepts over commercial scale",
    ],
    role: "Final-year project author",
    responsibilities: [
      "VR shopping experience design",
      "E-commerce interaction design",
      "Unity and C# implementation",
      "Thesis documentation and presentation",
    ],
    approach: [
      "Prototype a 3D meta-mart shopping environment",
      "Connect spatial product browsing with e-commerce interaction ideas",
      "Present interaction rationale alongside technical delivery",
    ],
    technologies: ["Unity", "C#", "VR", "HCI", "UI/UX"],
    decisions: [
      "Treat VR as an interaction research surface, not a production storefront claim",
    ],
    outcome:
      "Recognized in the Best Final Year Project context at UET Lahore among top performing and creative FYPs.",
    learned: [
      "Spatial commerce requires careful information hierarchy and feedback.",
      "HCI education strengthens engineering judgment for emerging interfaces.",
    ],
    responsibleNotes: [
      "Recognition language follows university-context evidence",
      "No fabricated commercial metrics",
    ],
    evidenceLevel: "academic",
    publicStatus: "public",
    repositoryUrl:
      "https://github.com/Maham-Wajid/virtual-reality-based-ecommerce-web-application",
    featured: true,
    relatedSlugs: ["english-learning-app", "chips-loyalty"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "vehicle-marketplace",
    title: "Vehicle Marketplace and Dealer Platform",
    category: ["Backend", "Full-Stack"],
    lens: ["engineering", "product-hci"],
    summary:
      "Full-stack contributions to a vehicle marketplace supporting dealers, consultants, listings, inquiries and search.",
    context:
      "Devsinc production work on a multi-sided automotive marketplace and dealer/consultant platform.",
    problem:
      "Dealers, consultants and customers need coordinated listing, inquiry and workflow routing with reliable search and filtering.",
    role: "Software Engineer II",
    responsibilities: [
      "Backend APIs with FastAPI",
      "Frontend workflow support",
      "Database queries for filtering and retrieval",
      "Business logic for inquiries and dealer-side operations",
    ],
    technologies: ["Python", "FastAPI", "SQL", "Search", "Full-stack workflows"],
    outcome: "Outcome unavailable as a public metric.",
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    featured: false,
    relatedSlugs: ["dubai-real-estate-crm", "chips-loyalty"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "chips-loyalty",
    title: "Chips Loyalty",
    category: ["Full-Stack", "Product"],
    lens: ["engineering", "product-hci"],
    summary:
      "Multi-role e-commerce rewards platform connecting administrators, shop owners, brands, sellers and customers.",
    context:
      "Full-stack product work enabling promotions, rewards mechanics and multi-role commerce workflows.",
    problem:
      "Loyalty systems need coherent role boundaries while still making promotions and rewards useful for sellers and customers.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Backend and frontend contributions across multi-role workflows",
      "Seller listings, brand collaboration and promotions",
      "Customer rewards including chips, tokens, scratch cards and discounts",
    ],
    technologies: [
      "Python",
      "Django",
      "Django ORM",
      "SQL",
      "React.js",
      "React Native",
      "REST APIs",
    ],
    outcome:
      "Supported seller promotions and customer rewards; strengthened multi-role platform understanding. Public commercial metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    demoUrl: "https://www.getchipsloyalty.com/",
    featured: false,
    relatedSlugs: ["microsoft-chronos", "vehicle-marketplace"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "microsoft-chronos",
    title: "Microsoft Chronos",
    category: ["SaaS", "Full-Stack"],
    lens: ["engineering"],
    summary:
      "SaaS application work for reserving cloud-based virtual machines and computing resources with time-bounded availability.",
    context:
      "Associate software-engineering work on a reservation system for cloud compute resources.",
    problem:
      "Users need to reserve resources for a defined period, after which capacity must return to the queue for the next requester.",
    role: "Associate Software Engineer",
    responsibilities: [
      "Python/Django and React feature delivery",
      "Reservation logic and frontend-backend integration",
      "Documentation and production-level feature work",
    ],
    technologies: ["Python", "Django", "React.js", "AWS", "REST APIs"],
    outcome:
      "Improved understanding of cloud-deployed SaaS reservation systems. Public metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "private",
    featured: false,
    relatedSlugs: ["chips-loyalty", "dubai-real-estate-crm"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "english-learning-app",
    title: "English Learning App for Kids",
    category: ["Mobile", "HCI", "EdTech"],
    lens: ["product-hci"],
    summary:
      "Interactive Flutter application supporting English learning for children with gamification concepts.",
    context:
      "Mobile learning prototype exploring educational engagement through interaction design.",
    role: "Developer / UI/UX",
    responsibilities: [
      "Flutter application development",
      "UI/UX design for children’s learning flows",
      "Exploration of gamification and educational technology concepts",
    ],
    technologies: ["Flutter", "UI/UX design", "2D educational games"],
    outcome: "Public demo available via YouTube. Product-scale metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    demoUrl: "https://youtu.be/RiO5-t6SftA?si=Q6HXHhQZkunO2DvQ",
    featured: false,
    relatedSlugs: ["metamart-vr-ecommerce"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "ownership-transfer-system",
    title: "Ownership Transfer System",
    category: ["Backend Engineering", "System Design"],
    lens: ["engineering"],
    summary:
      "Backend system for ownership-transfer rules, validation, historical tracking, audit logging and portfolio APIs.",
    context:
      "Open-source engineering lab exploring ownership-transfer business rules with durable data and auditability.",
    problem:
      "Ownership changes require validation, historical continuity, joint-ownership support and auditable records.",
    role: "Backend Engineer",
    responsibilities: [
      "Ownership-transfer business rules",
      "Validation flows",
      "Historical ownership tracking",
      "Audit logging",
      "Joint ownership and portfolio APIs",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Docker Compose",
    ],
    outcome: "Public repository available. Production business metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/ownership-transfer-system",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["job-recommendation-system", "dubai-real-estate-crm"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "job-recommendation-system",
    title: "Job Recommendation System",
    category: ["Backend", "Recommendation Systems"],
    lens: ["engineering"],
    summary:
      "Backend recommendation system combining user-job management, interaction tracking and skill-overlap matching.",
    context:
      "Open-source engineering lab for interaction-aware job recommendations.",
    problem:
      "Matching users to jobs benefits from both skill overlap and observed interaction signals.",
    role: "Backend Engineer",
    responsibilities: [
      "User and job management",
      "User-job interaction tracking",
      "Skill-overlap recommendations",
      "Weighted interaction-based matching",
    ],
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "SQLite/PostgreSQL",
    ],
    outcome: "Public repository available. Production recommendation metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/job-recommendation-system",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["ownership-transfer-system", "rainfall-prediction"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "rainfall-prediction",
    title: "Rainfall Prediction",
    category: ["Machine Learning", "Data Analysis"],
    lens: ["engineering"],
    summary:
      "Academic/exploratory machine-learning project predicting rainfall from historical weather data using linear regression.",
    context:
      "Portfolio machine-learning lab focused on preprocessing, training, visualisation and standard regression evaluation.",
    problem:
      "Historical weather signals can be modelled to explore rainfall prediction, but results remain exploratory rather than operational forecasts.",
    role: "ML Practitioner",
    responsibilities: [
      "Historical weather preprocessing",
      "Linear-regression training",
      "Visualisation",
      "Evaluation using MAE, MSE and R²",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Jupyter/Google Colab",
    ],
    outcome:
      "Exploratory academic/portfolio project. Not a production weather system.",
    evidenceLevel: "exploratory",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/rainfall-prediction",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["diabetes-prediction", "soil-detection-cotton"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "diabetes-prediction",
    title: "Diabetes Prediction",
    category: ["Machine Learning", "Data Analysis"],
    lens: ["engineering"],
    summary:
      "Academic/exploratory logistic-regression project covering EDA, preprocessing, evaluation and custom predictions.",
    context:
      "Portfolio machine-learning lab using medical tabular features for classification practice.",
    problem:
      "Tabular medical features can support exploratory classification work, without constituting a clinical product.",
    role: "ML Practitioner",
    responsibilities: [
      "Exploratory data analysis",
      "Preprocessing",
      "Logistic-regression training",
      "Confusion-matrix and classification-report evaluation",
      "Custom predictions",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Jupyter/Google Colab",
    ],
    outcome:
      "Exploratory academic/portfolio project. Not a production medical or diagnostic system.",
    evidenceLevel: "exploratory",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/diabetes-prediction",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["rainfall-prediction", "soil-detection-cotton"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "soil-detection-cotton",
    title: "Soil Detection for Cotton Production",
    category: ["Academic Research", "Machine Learning"],
    lens: ["engineering"],
    summary:
      "An academic exploration of machine learning for identifying soil suitability in cotton production.",
    context:
      "Compact academic research card. Additional algorithm, dataset, stack and accuracy details are withheld pending verified source material.",
    role: "Academic researcher / explorer",
    responsibilities: [
      "Academic exploration of ML for soil suitability in cotton production",
    ],
    technologies: [],
    outcome:
      "Compact research exploration only. No invented algorithm, dataset, stack or accuracy claims.",
    evidenceLevel: "academic",
    publicStatus: "public",
    repositoryUrl:
      "https://github.com/Maham-Wajid/soil-detection-for-cotton-production",
    featured: false,
    secondaryLab: true,
    compactCard: true,
    relatedSlugs: ["rainfall-prediction", "diabetes-prediction"],
    verifiedAt: "2026-07-31",
  },
];

export const curatedRepos = [
  {
    name: "ownership-transfer-system",
    description: "Ownership-transfer APIs with validation, history and audit logging.",
    url: "https://github.com/Maham-Wajid/ownership-transfer-system",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    verifiedAt: "2026-07-31",
  },
  {
    name: "job-recommendation-system",
    description: "Skill-overlap and interaction-weighted job matching APIs.",
    url: "https://github.com/Maham-Wajid/job-recommendation-system",
    tags: ["Python", "Django", "DRF"],
    verifiedAt: "2026-07-31",
  },
  {
    name: "virtual-reality-based-ecommerce-web-application",
    description: "MetaMart VR shopping thesis project.",
    url: "https://github.com/Maham-Wajid/virtual-reality-based-ecommerce-web-application",
    tags: ["Unity", "C#", "VR", "HCI"],
    verifiedAt: "2026-07-31",
  },
  {
    name: "rainfall-prediction",
    description: "Exploratory linear-regression rainfall analysis notebook.",
    url: "https://github.com/Maham-Wajid/rainfall-prediction",
    tags: ["Python", "scikit-learn", "Pandas"],
    verifiedAt: "2026-07-31",
  },
  {
    name: "diabetes-prediction",
    description: "Exploratory logistic-regression classification notebook.",
    url: "https://github.com/Maham-Wajid/diabetes-prediction",
    tags: ["Python", "scikit-learn", "Pandas"],
    verifiedAt: "2026-07-31",
  },
] as const;

export const labItems: LabItem[] = [
  {
    title: "Crystal evaluation console sketches",
    description:
      "Interface explorations for presenting coding-agent failure modes and evidence trails.",
    status: "concept",
  },
  {
    title: "Glass architecture diagrams",
    description:
      "Simplified SVG system maps for explaining gateway, auth and service boundaries.",
    status: "prototype",
  },
  {
    title: "Emerging interaction notes",
    description:
      "Research-interest notes on neurointerfaces and human-AI interaction — not professional neurotechnology delivery.",
    status: "concept",
  },
];

export const aboutStory = {
  intro:
    "I am a software engineer who builds Python-first backend systems, ships full-stack product workflows and evaluates AI coding agents with disciplined technical judgment.",
  body: [
    "My professional path moves from full-stack delivery at Devsinc, through backend architecture for data-heavy real-estate systems at ThinkRealty, into LLM evaluation work focused on coding-agent reliability.",
    "I care about systems that remain inspectable under failure: clear APIs, honest monitoring, careful data modelling and interfaces that respect human oversight.",
    "HCI education and product delivery experience keep my engineering decisions grounded in how people actually use software — including VR and emerging interaction interests explored carefully as research, not overstated credentials.",
  ],
};

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getSecondaryProjects(): Project[] {
  return projects.filter((project) => project.featured === false && !project.secondaryLab);
}

export function getLabProjects(): Project[] {
  return projects.filter((project) => project.secondaryLab);
}

export function getProjectsByLens(lens: Project["lens"][number] | "all"): Project[] {
  if (lens === "all") return projects.filter((p) => !p.compactCard || p.featured || !p.secondaryLab);
  return projects.filter((project) => project.lens.includes(lens));
}

export function getRelatedProjects(project: Project): Project[] {
  return (project.relatedSlugs ?? [])
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is Project => Boolean(item));
}
