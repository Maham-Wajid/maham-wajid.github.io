import type {
  Certification,
  Education,
  Experience,
  LabItem,
  LanguageProficiency,
  NavItem,
  Project,
  Recognition,
  SkillGroup,
  TeachingExperience,
  Testimonial,
  Volunteering,
} from "./project-types";

export const siteConfig = {
  name: "Maham Wajid",
  monogram: "MW",
  headline:
    "Software Engineer · Python Backend & Full-Stack · LLM Evaluation · Product/HCI",
  tagline:
    "Engineering dependable systems. Evaluating intelligent ones. Designing clearer experiences.",
  roleLine:
    "Software Engineer who ships production systems and raises the bar on AI coding agents.",
  supporting:
    "I build Python backends and full-stack product systems that companies actually run on: CRM platforms, marketplaces, SaaS and e-commerce. At Turing, I design Terminal-Bench evaluations that test whether coding agents can handle real engineering work. The through-line is the same: clear architecture, trustworthy data and interfaces shaped around how people think.",
  eyebrow: "SOFTWARE ENGINEERING · AI EVALUATION · PRODUCT/HCI",
  location: "Pakistan",
  email: "ping.maham@gmail.com",
  github: "https://github.com/Maham-Wajid",
  linkedin: "https://www.linkedin.com/in/maham-wajid/",
  cvPath: "/resume/Maham-Wajid-CV.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://maham-wajid-github-io.vercel.app",
  portraits: {
    avatar: "/images/portraits/maham-avatar.png",
    professional: "/images/portraits/maham-professional-cutout.png",
    workspace: "/images/portraits/maham-workspace-soft.png",
  },
  metadata: {
    title: "Maham Wajid: Software Engineer, LLM Evaluation & Product/HCI",
    description:
      "Portfolio of Maham Wajid, a Python-focused software engineer working across backend systems, full-stack products, coding-agent evaluation and human-centred technology.",
  },
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/ai-evaluation", label: "AI Evaluation" },
  { href: "/lab", label: "Lab" },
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
    detail: "MetaMart: university recognition context",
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
    title: "Languages",
    items: [
      { name: "Python", maturity: "Production experience" },
      { name: "JavaScript / TypeScript", maturity: "Production experience" },
      { name: "SQL", maturity: "Production experience" },
      { name: "HTML / CSS", maturity: "Production experience" },
      { name: "Java", maturity: "Project experience" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "FastAPI", maturity: "Production experience" },
      { name: "Django / DRF", maturity: "Production experience" },
      { name: "REST APIs", maturity: "Production experience" },
      { name: "Celery", maturity: "Project experience" },
      { name: "Java Spring Boot", maturity: "Project experience" },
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
    title: "Reliability & Quality",
    items: [
      { name: "Logging / monitoring", maturity: "Production experience" },
      { name: "Error handling", maturity: "Production experience" },
      { name: "PyTest / unittest", maturity: "Project experience" },
      { name: "Code reviews", maturity: "Production experience" },
      { name: "Performance optimization", maturity: "Project experience" },
      { name: "Failover thinking", maturity: "Project experience" },
    ],
  },
  {
    title: "Data & Caching",
    items: [
      { name: "PostgreSQL / MySQL", maturity: "Production experience" },
      { name: "MongoDB", maturity: "Project experience" },
      { name: "Redis", maturity: "Project experience" },
      { name: "SQLAlchemy / Alembic", maturity: "Project experience" },
      { name: "Django ORM", maturity: "Production experience" },
      { name: "Search / sync workflows", maturity: "Production experience" },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      { name: "React.js", maturity: "Production experience" },
      { name: "Vue.js", maturity: "Production experience" },
      { name: "Redux", maturity: "Project experience" },
      { name: "Tailwind CSS", maturity: "Project experience" },
      { name: "React Native", maturity: "Project experience" },
      { name: "Flutter", maturity: "Project experience" },
    ],
  },
  {
    title: "Platform & AI Ops",
    items: [
      { name: "Docker", maturity: "Project experience" },
      { name: "AWS (EC2, S3, Lambda)", maturity: "Project experience" },
      { name: "Git / GitHub", maturity: "Production experience" },
      { name: "Swagger / OpenAPI", maturity: "Project experience" },
      { name: "Prompt engineering", maturity: "Project experience" },
      { name: "Terminal-Bench evaluation", maturity: "Production experience" },
      { name: "OCR / media annotation", maturity: "Project experience" },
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
        "Neurointerfaces & Emerging Interaction Systems: Research Interest",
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
    id: "turing-fullstack",
    role: "Senior Fullstack Engineer (React / Node / Python)",
    organization: "Turing",
    location: "United States",
    dateRange: "Jun 2026 – Present",
    responsibilities: [
      "Current full-stack engineering role at Turing spanning React, Node and Python delivery.",
      "Continues prior AI evaluation experience with production-oriented software workflows.",
    ],
    technicalFocus: ["React", "Node", "Python", "Full-stack delivery"],
    keyEvidence: [
      "Listed on LinkedIn and the current CV as Senior Fullstack Engineer (React/Node/Python).",
    ],
  },
  {
    id: "turing-llm",
    role: "LLM Trainer / AI Model Evaluation Engineer",
    organization: "Turing",
    location: "United States",
    dateRange: "Dec 2025 – Jun 2026",
    responsibilities: [
      "Designed, reviewed and evaluated software-engineering tasks for AI coding agents across Terminal-Bench 1, 2 and 3.",
      "Assessed instruction following, repository understanding, implementation correctness, test execution, debugging behaviour and task completion quality.",
      "Identified failure patterns including reasoning errors, incomplete implementations, wrong assumptions, poor terminal usage and environment mistakes.",
      "Delivered structured feedback to improve reliability, coding accuracy, reasoning quality and instruction following.",
      "Applied software-engineering judgment to whether AI-generated code was practically correct, maintainable and testable.",
    ],
    technicalFocus: [
      "Coding-agent evaluation",
      "Terminal-Bench",
      "Structured technical feedback",
      "Failure analysis",
    ],
    keyEvidence: [
      "Evaluates agent behaviour with dual perspective: how developers solve problems and where agents fail.",
      "Recommendation from a Turing collaborator references Terminal-Bench / Harbor alignment benchmark work.",
    ],
  },
  {
    id: "micro1",
    role: "Robotics Generalist",
    organization: "micro1",
    location: "United States",
    dateRange: "Feb 2026 – Apr 2026",
    responsibilities: [
      "Recorded video demonstrations of everyday household tasks according to project requirements.",
      "Contributed high-quality video data to support AI/LLM training and evaluation for robotics-oriented workflows.",
      "Followed annotation and recording guidelines for consistency, accuracy and usability of training data.",
      "Completed assigned video-recording tasks within contract timelines while maintaining required quality standards.",
    ],
    technicalFocus: ["AI training data", "Video annotation", "Robotics evaluation support"],
    keyEvidence: [
      "LinkedIn lists a short-term specialist contribution focused on expert-demonstrated robotics training data quality.",
      "micro1 AI Interview outstanding-performance certificate is also listed under certifications.",
    ],
  },
  {
    id: "mercor-flash",
    role: "Flash Software Developer",
    organization: "Mercor",
    location: "United States",
    dateRange: "Feb 2026",
    responsibilities: [
      "Contributed to AI-training related software tasks supporting Mercor’s human-intelligence workflows.",
    ],
    technicalFocus: ["AI training support", "Software development"],
    keyEvidence: ["Short contract contribution listed on LinkedIn."],
  },
  {
    id: "mercor-prompt",
    role: "Prompt Academy Fellow",
    organization: "Mercor",
    location: "San Francisco, CA",
    dateRange: "Dec 2025",
    responsibilities: [
      "Applied a structured strong-prompt framework (context, clarity, constraints) for high-signal training/eval prompts and expert annotations.",
      "Evaluated LLM outputs for reasoning and logic gaps beyond simple retrieval errors.",
      "Documented and tagged distinct failure cases and root-cause patterns to strengthen evaluation rubrics.",
    ],
    technicalFocus: ["Prompt engineering", "LLM evaluation", "Failure taxonomy"],
    keyEvidence: [
      "LinkedIn notes measurable reductions in clarification loops and faster reviewer calibration from rubric improvements.",
    ],
  },
  {
    id: "thinkrealty",
    role: "Backend Developer",
    organization: "ThinkRealty Real Estate Agency",
    location: "United Arab Emirates",
    dateRange: "Sep 2025 – Feb 2026",
    responsibilities: [
      "Built CRM backend systems from scratch for Dubai property management, listings, agencies, developers, units, lands and buildings.",
      "Designed relational models and APIs for search, filtering, reverse-search relationship tracing and frontend data access.",
      "Integrated external listing platforms for agency import workflows.",
      "Developed scheduled background jobs for fetch, clean, sync and backup of listing data.",
      "Integrated Slack real-time error notifications for backend and job failures.",
      "Worked on authentication, authorization, API gateway flows, microservices communication and distributed service design.",
    ],
    technicalFocus: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Background jobs",
      "Slack monitoring",
      "Microservices",
    ],
    keyEvidence: [
      "Converted fragmented property data into structured relational models with meaningful relationships.",
      "Owned critical search, sync, integration and monitoring workflows.",
    ],
  },
  {
    id: "turing-qa",
    role: "Image Annotator / English QA",
    organization: "Turing",
    location: "United States",
    dateRange: "Sep 2025 – Oct 2025",
    responsibilities: [
      "Transcribed text from images into English transcriptions.",
      "Reviewed and validated OCR transcriptions against annotation quality standards and performance rubrics.",
      "Promoted from level 1 to level 2 reviewer / QA.",
    ],
    technicalFocus: ["OCR / image-text annotation", "Annotation quality", "QA review"],
    keyEvidence: [
      "CV and LinkedIn both confirm promotion from level 1 to level 2 reviewer.",
      "LinkedIn notes a high first-pass success rate through systematic checks and defect reporting.",
    ],
  },
  {
    id: "devsinc-ii",
    role: "Software Engineer II",
    organization: "Devsinc",
    location: "Lahore, Pakistan",
    dateRange: "May 2025 – Aug 2025",
    responsibilities: [
      "Owned full-stack work on IShowroom, a vehicle marketplace and dealer/consultant platform for Canadian and US markets.",
      "Developed FastAPI backend services for listings, inquiries, consultant workflows, dealer operations and search.",
      "Built Vue.js frontend features for customer, consultant and dealer interactions.",
      "Resolved bugs, improved features, and participated in PR reviews, sprint planning and delivery coordination.",
    ],
    technicalFocus: ["FastAPI", "Vue.js", "SQL", "REST APIs", "Workflow automation"],
    keyEvidence: [
      "Grew into independent end-to-end feature ownership across backend, frontend and business workflows.",
    ],
  },
  {
    id: "devsinc-i",
    role: "Software Engineer I",
    organization: "Devsinc",
    location: "Lahore, Pakistan",
    dateRange: "May 2024 – May 2025",
    responsibilities: [
      "Delivered full-stack features across e-commerce, rewards, mobile and automotive systems using Django, React, React Native, Vue, FastAPI and SQL.",
      "Built APIs and business logic for product management, rewards, seller/brand operations, promotions and administration.",
      "Created customer-, seller- and admin-facing UI workflows and contributed React Native mobile features.",
      "Resolved production and development bugs through ticket review, reproduction, fixes and PR submission.",
    ],
    technicalFocus: [
      "Django",
      "React.js",
      "React Native",
      "Vue.js",
      "FastAPI",
      "SQL / Django ORM",
    ],
    keyEvidence: [
      "Stood out by switching across backend, frontend, database and mobile work while maintaining delivery quality.",
    ],
  },
  {
    id: "devsinc-associate",
    role: "Associate Software Engineer",
    organization: "Devsinc",
    location: "Lahore, Pakistan",
    dateRange: "May 2023 – May 2024",
    responsibilities: [
      "Completed accelerated probation and joined real-time client projects earlier than the standard period.",
      "Contributed to a Java Spring Boot microservices warehouse automation system, including documentation, backend work, Keycloak SSO and JUnit tests.",
      "Transitioned into a Python Django SaaS project with React frontend and REST API delivery.",
      "Participated in standups, PR reviews and production engineering practices.",
    ],
    technicalFocus: [
      "Java Spring Boot",
      "Microservices",
      "Keycloak SSO",
      "JUnit",
      "Django",
      "React.js",
    ],
    keyEvidence: [
      "Documentation reduced onboarding effort by approximately 50% for new developers on the warehouse project.",
      "Adapted from Java Spring Boot to Python Django within the first year.",
    ],
  },
  {
    id: "qbatch",
    role: "Software Engineer Intern",
    organization: "Qbatch",
    location: "Lahore, Pakistan",
    dateRange: "Jul 2022 – Aug 2022",
    responsibilities: [
      "Completed a software engineering internship focused on practical web and product development exposure.",
    ],
    technicalFocus: ["Web development", "Software engineering internship"],
    keyEvidence: [
      "Internship listed on LinkedIn; certificate also appears under licenses & certifications.",
    ],
  },
  {
    id: "freelance",
    role: "Full-Stack Developer",
    organization: "Self-employed / Freelancer",
    location: "Pakistan",
    dateRange: "Mar 2020 – Feb 2023",
    responsibilities: [
      "Designed and developed small-scale websites and CRUD web applications for client requirements.",
      "Built interactive responsive interfaces and contributed to web design processes.",
      "Developed functional prototypes for visualization, testing and validation of proposed digital solutions.",
    ],
    technicalFocus: [
      "HTML/CSS/JavaScript",
      "Bootstrap",
      "React.js",
      "Figma",
      "UI/UX",
      "Client delivery",
    ],
    keyEvidence: [
      "Early multidisciplinary practice combining frontend engineering with design tooling.",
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
  thesis: "Virtual Reality-Based E-Commerce Web Application: MetaMart",
};

export const certifications: Certification[] = [
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic Education",
    issued: "Jun 2026",
    credentialUrl: "https://verify.skilljar.com/c/q4impd4ee64c",
    image: "/certificates/anthropic-ai-fluency.png",
    fileUrl: "/certificates/anthropic-ai-fluency.pdf",
  },
  {
    title: "Gemini CLI: Code & Create with an Open-Source Agent",
    issuer: "DeepLearning.AI · Google",
    issued: "Jan 2026",
  },
  {
    title: "micro1 AI Interview: Outstanding Performance",
    issuer: "micro1",
    issued: "Jun 2026",
    image: "/certificates/micro1-ai-interview.jpeg",
  },
  {
    title: "CSS Essential Training",
    issuer: "LinkedIn Learning",
    issued: "May 2024",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/0019373ae0de367b01a28306e757f66cefd16cd80300fa281a52afd7d31039af",
    image: "/certificates/linkedin-css-essential-training.png",
    fileUrl: "/certificates/linkedin-css-essential-training.pdf",
  },
  {
    title: "Django Certification",
    issuer: "Great Learning",
    issued: "May 2024",
  },
  {
    title: "SmallTalk English Speaking Level Test",
    issuer: "SmallTalk2Me",
    issued: "May 2024",
    credentialUrl: "https://app.smalltalk2.me/cert/4b906cd0",
  },
  {
    title: "Computer Science Principles: The Internet",
    issuer: "LinkedIn Learning",
    issued: "Apr 2024",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/6e4a2fabf4b15d16319bd86898b92aa26eed30ac081b98ef968ec80d4d7748de",
    image: "/certificates/linkedin-cs-principles-internet.png",
    fileUrl: "/certificates/linkedin-cs-principles-internet.pdf",
  },
  {
    title: "JavaScript as a Second Language",
    issuer: "LinkedIn Learning",
    issued: "Apr 2024",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/478ad967b062528ba71d73c865e865b22a6d6f03c680b8bd4c578a4ed26b979f",
    image: "/certificates/linkedin-javascript-second-language.png",
    fileUrl: "/certificates/linkedin-javascript-second-language.pdf",
  },
  {
    title: "Programming Foundations: Data Structures",
    issuer: "LinkedIn Learning",
    issued: "Apr 2024",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/e184a9aa5f366469c9ccfdc934bf257e01d4429a08b95efb9a365be5c2eca97e",
    image: "/certificates/linkedin-data-structures.png",
    fileUrl: "/certificates/linkedin-data-structures.pdf",
  },
  {
    title: "Front-End Web Development with React",
    issuer: "Coursera (HKUST)",
    issued: "Nov 2022",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/ASSPMYN4QRN7",
    image: "/certificates/coursera-frontend-react.png",
    fileUrl: "/certificates/coursera-frontend-react.pdf",
  },
  {
    title: "Software Engineer Intern",
    issuer: "Qbatch",
    issued: "Aug 2022",
    image: "/certificates/qbatch-internship.jpeg",
  },
  {
    title: "Web Development Bootcamp",
    issuer: "Codekaro",
    issued: "Oct 2021",
    image: "/certificates/codekaro-web-bootcamp.png",
    fileUrl: "/certificates/codekaro-web-bootcamp.pdf",
  },
  {
    title: "Web Development Internship",
    issuer: "UET Tribune",
    issued: "Jan 2021",
    image: "/certificates/uet-tribune-web-internship.jpeg",
  },
  {
    title: "HSK Level 1 Chinese Language Certificate",
    issuer: "UET Lahore",
    issued: "A+ grade",
  },
  {
    title: "Freelancing Course",
    issuer: "Digiskills",
    image: "/certificates/digiskills-freelancing.jpg",
  },
  {
    title: "WordPress Course",
    issuer: "Digiskills",
    image: "/certificates/digiskills-wordpress.jpg",
  },
  {
    title: "Graphic Designing Certificate",
    issuer: "Training program",
    image: "/certificates/graphic-designing.jpg",
  },
  {
    title: "Video Editing Certificate",
    issuer: "Training program",
    image: "/certificates/video-editing.jpg",
  },
  {
    title: "ASME Membership Certificate",
    issuer: "ASME · UET Lahore",
    image: "/certificates/asme-certificate.jpg",
  },
];

export const teachingExperience: TeachingExperience = {
  title: "Instructor | Content Development and Web Fundamentals",
  org: "Devsinc Non-Tech Trainee Program",
  duration: "3 months",
  summary:
    "Instructed non-technical learners entering technology through content development and basic web technologies across mixed age groups and professional backgrounds.",
  contributions: [
    "Instructed a cohort of 150+ learners in foundational web technologies, including HTML, CSS and JavaScript.",
    "Helped learners connect design decisions with layout, structure and user experience.",
    "Guided design research, template analysis, content planning and basic implementation strategy.",
    "Explained technical concepts in beginner-friendly language to build confidence.",
  ],
  impact:
    "Strengthened communication, mentoring and curriculum delivery skills while helping non-technical learners begin transitions into technology-related roles.",
};

export const volunteering: Volunteering[] = [
  {
    org: "ASME",
    role: "General Member",
    dateRange: "Dec 2019 – Dec 2020",
    location: "UET Lahore",
  },
  {
    org: "EFE",
    role: "Head of Team Documentation",
    dateRange: "Dec 2019 – Dec 2022",
    location: "UET Lahore",
  },
  {
    org: "USF",
    role: "Head of Team Finance and Membership",
    dateRange: "Jan 2020 – Dec 2022",
    location: "UET Lahore",
  },
  {
    org: "MLSA",
    role: "General Member",
    dateRange: "Jan 2021 – Dec 2021",
    location: "UET Lahore",
  },
  {
    org: "AIC",
    role: "Head of Team Web Development",
    dateRange: "Feb 2021 – Dec 2021",
    location: "UET Lahore",
  },
  {
    org: "Jasarat Press",
    role: "Secretary",
    dateRange: "Oct 2021 – Dec 2022",
    location: "UET Lahore",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Peter V.",
    relationship: "Collaborator at Turing: Terminal-Bench / Harbor LLM alignment benchmarks",
    linkedinUrl: "https://www.linkedin.com/in/petevanc",
    quote:
      "Having worked alongside Maham Wajid at Turing.com generating LLM alignment benchmarks for Terminal-Bench / Harbor, I can confidently recommend her as a strong asset for any team she joins. She consistently delivered high quality work, on time, with a thoughtful approach that looked forward to the next set of problems and solutions. I remember examining her work (Rust for implementations, English for specifications) to learn more about her approach. I was impressed by her ability to articulate scenarios cleanly. I firmly believe that the full value of someone is measured not just by their work, but by the wake that they leave behind. Maham is ambitious, friendly, helpful, and skilled. She did the work quickly, with high quality, while helping those around her. Positive attitude, growth mindset, collaborative, and generous: the perfect teammate. I wholeheartedly recommend Maham for your team.",
  },
  {
    name: "Hamza Baig",
    relationship: "Teammate: Full Stack Developer · worked with Maham on the same team (Sep 2025)",
    linkedinUrl: "https://www.linkedin.com/in/hamza-baig-782b0b252",
    quote:
      "I had the pleasure of working with Maham on a recent project, and I was truly impressed by her dedication and eagerness to learn. She was always proactive in asking questions, picking my brain to understand the finer details of the project, and making sure she had the complete picture before moving forward. What stood out most was her willingness to go the extra mile, whether it meant putting in additional hours or taking time to deeply understand the requirements. This commitment not only helped her deliver high quality work but also allowed me to confidently offload tasks to her, knowing they would be handled effectively. Her efforts played a big role in the overall success of the project, and I’d be glad to collaborate with her again in the future.",
  },
  {
    name: "Fahad Shuja",
    relationship: "Colleague at Devsinc",
    linkedinUrl: "https://www.linkedin.com/in/s-fahad-shuja",
    quote:
      "I had the pleasure of working with Maham during our time at Devsinc, where she consistently demonstrated dedication, professionalism, and a strong willingness to learn. She quickly adapted to challenges, delivered high-quality work, and maintained a positive, collaborative attitude that made her a valuable team member. Her commitment to growth and her proactive approach make her an asset to any team.",
  },
];

export const languages: LanguageProficiency[] = [
  { language: "Urdu", level: "Mother tongue" },
  { language: "English", level: "C2 listening/reading · C1 speaking/writing" },
  { language: "Chinese Mandarin", level: "Basic, HSK Level 1 (A+)" },
  { language: "Korean", level: "A1" },
];

export const recognitions: Recognition[] = [
  {
    title: "Team of the Year 2024",
    org: "Devsinc · JR Squad",
    description:
      "Awarded in recognition and appreciation for contributions to the team’s success over the year.",
    image: "/certificates/devsinc-team-of-the-year.jpg",
  },
  {
    title: "Recognized for Best Final Year Project",
    org: "UET Lahore",
    description:
      "Recognized among the top 10 best performing and creative final-year projects in the final presentation of thesis and project by university authorities and visiting organizations.",
    image: "/certificates/fyp-competition.jpeg",
  },
  {
    title: "FYP ITEC Participation",
    org: "UET Lahore / ITEC",
    description: "Participation certificate for final-year project exhibition at ITEC.",
    image: "/certificates/fyp-itec-participation.jpeg",
  },
  {
    title: "Selected as Instructor for Devsinc Trainee Program",
    org: "Devsinc",
    description:
      "Instructed 150+ non-technical learners in web fundamentals, logical thinking and content-development concepts over a three-month trainee program.",
  },
  {
    title: "Scholarship Certificate",
    org: "Academic recognition",
    description: "Scholarship recognition certificate from academic studies.",
    image: "/certificates/scholarship-certificate.jpeg",
  },
  {
    title: "Breaking the GPA Barrier",
    org: "Academic recognition",
    description: "Recognition for academic performance related to GPA achievement.",
    image: "/certificates/breaking-gpa-barrier.png",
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
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "Background jobs",
      "Slack alerts",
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
      "Use scheduled jobs and Slack alerts to keep sync failures visible",
      "Publish only anonymized architectural narratives",
    ],
    outcome:
      "Transformed scattered property data into a structured CRM backend with search, import and monitoring workflows. Public commercial metrics unavailable.",
    learned: [
      "Ambiguous real-estate data becomes tractable when modelled as explicit entities and contracts.",
      "Gateway, auth, reverse-search and monitoring are part of the product surface, not afterthoughts.",
    ],
    responsibleNotes: [
      "Do not publish confidential code or internal diagrams",
      "Use simplified conceptual architecture only",
    ],
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    featured: true,
    relatedSlugs: ["ishowroom-vehicle-marketplace", "ownership-transfer-system"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "metamart-vr-ecommerce",
    title: "MetaMart: VR E-Commerce",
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
      "VR shopping experience design in Unity/C#",
      "Metaverse-inspired e-commerce flows with web integration",
      "Interactive 3D avatars and apparel modelling with Clo3D and MakeHuman",
      "Product management, cart and admin dashboard features",
      "Thesis documentation covering ERD, DFD and UML design artefacts",
    ],
    approach: [
      "Prototype a 3D meta-mart shopping environment",
      "Connect spatial product browsing with e-commerce interaction ideas",
      "Present interaction rationale alongside technical delivery",
    ],
    technologies: ["Unity", "C#", "VR", "HCI", "UI/UX", "Clo3D", "MakeHuman", "MERN"],
    decisions: [
      "Treat VR as an interaction research surface, not a production storefront claim",
      "Combine Unity spatial commerce with web e-commerce workflows",
    ],
    outcome:
      "Recognized in the Best Final Year Project context at UET Lahore among top performing and creative FYPs.",
    learned: [
      "Spatial commerce requires careful information hierarchy and feedback.",
      "HCI education strengthens engineering judgment for emerging interfaces.",
      "Web-to-Unity and VR configuration trade-offs matter as much as visual polish.",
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
    slug: "ishowroom-vehicle-marketplace",
    title: "IShowroom: Interactive Vehicle Showcase",
    shortTitle: "IShowroom",
    category: ["Backend", "Full-Stack", "Marketplace"],
    lens: ["engineering", "product-hci"],
    summary:
      "Full-stack contributions to an automotive marketplace for Canadian and US customers, consultants and dealers.",
    context:
      "Devsinc production work on IShowroom, a centralized digital system for vehicle search, comparison, inquiries and dealer-side workflows.",
    problem:
      "Dealers, consultants and customers need coordinated listing, inquiry and workflow routing with reliable search and filtering across regions.",
    role: "Software Engineer II / Full-Stack Developer",
    responsibilities: [
      "Developed and optimized REST APIs for vehicle and workflow data",
      "Built and modified Vue.js components for customer, consultant and dealer experiences",
      "Improved PostgreSQL and MySQL queries for responsiveness",
      "Integrated and maintained AWS services for scalability",
      "Tracked work in JIRA with GitHub-based delivery",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Django / Hypermea (Eve)",
      "Vue.js",
      "PostgreSQL",
      "MySQL",
      "AWS",
      "JavaScript",
      "TypeScript",
      "REST APIs",
    ],
    outcome:
      "The platform reduced dependency on manual vehicle-search and dealer-consultant coordination by centralizing major workflows. Public commercial metrics unavailable.",
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    demoUrl: "https://sales-ui.qa.stellantis.ue1.aws.cri-stellantis.com/Landing",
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
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "React.js",
      "React Native",
      "TypeScript",
      "REST APIs",
      "Caching",
      "MVI architecture",
    ],
    outcome:
      "Improved web/mobile responsiveness and backend efficiency for rewards workflows. Public commercial metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    demoUrl: "https://www.getchipsloyalty.com/",
    featured: false,
    relatedSlugs: ["microsoft-chronos", "ishowroom-vehicle-marketplace"],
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
    slug: "adaptec-warehouse-automation",
    title: "Adaptec Warehouse Automation System",
    category: ["Backend", "Enterprise", "Microservices"],
    lens: ["engineering"],
    summary:
      "Associate-engineer work on a Java Spring Boot microservices warehouse automation system with SSO and documentation.",
    context:
      "Devsinc client project supporting warehouse operations connected to robotic workflows and automated movement directions.",
    role: "Associate Software Engineer",
    responsibilities: [
      "Studied microservices architecture, service communication and warehouse workflow rules",
      "Created technical documentation for core services and onboarding",
      "Contributed backend services using Java Spring Boot",
      "Implemented Single Sign-On with Keycloak",
      "Wrote JUnit unit tests and fixed bugs through PR review cycles",
    ],
    technologies: ["Java", "Spring Boot", "Microservices", "Keycloak", "JUnit", "Git", "Docker"],
    outcome:
      "Documentation reduced onboarding effort by approximately 50% for new developers. Public commercial metrics unavailable.",
    evidenceLevel: "professional",
    publicStatus: "anonymized",
    featured: false,
    relatedSlugs: ["microsoft-chronos", "dubai-real-estate-crm"],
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
      "Mobile learning prototype exploring educational engagement through interaction design, paired with related Unity/C# 2D educational games.",
    role: "Developer / UI/UX",
    responsibilities: [
      "Flutter application development",
      "UI/UX design for children’s learning flows using Figma",
      "Exploration of gamification and educational technology concepts",
      "Related Unity/C# 2D educational game prototypes focused on problem-solving and logical thinking",
    ],
    technologies: ["Flutter", "UI/UX design", "Figma", "Unity", "C#"],
    outcome: "Public demos available via YouTube. Product-scale metrics unavailable.",
    evidenceLevel: "project",
    publicStatus: "public",
    demoUrl: "https://youtu.be/RiO5-t6SftA?si=Q6HXHhQZkunO2DvQ",
    demoUrls: [
      "https://youtu.be/RiO5-t6SftA?si=Q6HXHhQZkunO2DvQ",
      "https://youtu.be/YeMrWNxUGvY?si=FAP8e0y5vm-_2gjf",
      "https://youtu.be/rPGuDCszWQY?si=3nECtI_OEX2-8rF3",
    ],
    featured: false,
    relatedSlugs: ["metamart-vr-ecommerce", "hostel-management-system"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "educational-2d-games",
    title: "2D Educational Games",
    category: ["Game Development", "EdTech"],
    lens: ["product-hci"],
    summary:
      "Multiple Unity/C# 2D educational games focused on problem-solving, logical thinking and learning engagement.",
    context:
      "Academic/creative game-development work applying game theory and user-motivation concepts to interactive learning systems.",
    role: "Game Developer",
    responsibilities: [
      "Created multiple 2D educational games focused on problem-solving and logical thinking",
      "Applied game theory and user motivation concepts to interactive learning systems",
      "Improved creativity, engagement awareness and educational software design skills",
    ],
    technologies: ["Unity", "C#", "Game design"],
    outcome: "Public YouTube demos available. Product-scale metrics unavailable.",
    evidenceLevel: "academic",
    publicStatus: "public",
    demoUrl: "https://youtu.be/YeMrWNxUGvY?si=FAP8e0y5vm-_2gjf",
    demoUrls: [
      "https://youtu.be/RiO5-t6SftA?si=Q6HXHhQZkunO2DvQ",
      "https://youtu.be/YeMrWNxUGvY?si=FAP8e0y5vm-_2gjf",
      "https://youtu.be/rPGuDCszWQY?si=3nECtI_OEX2-8rF3",
    ],
    featured: false,
    secondaryLab: true,
    compactCard: true,
    relatedSlugs: ["english-learning-app", "metamart-vr-ecommerce"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    category: ["Web", "Database", "Academic"],
    lens: ["engineering"],
    summary:
      "Full-stack hostel management web application focused on multi-user workflows and relational data integrity.",
    context:
      "Academic web application project covering workflow design, multi-user data handling and database systems.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Designed and developed a full-stack hostel management platform",
      "Focused on workflow design, multi-user data handling and database integrity",
      "Practiced software architecture and relational database systems",
    ],
    technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    outcome: "Public repository available. Academic project, no commercial metrics.",
    evidenceLevel: "academic",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/hostel-management-system",
    featured: false,
    secondaryLab: true,
    compactCard: true,
    relatedSlugs: ["hospital-management-system", "english-learning-app"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    category: ["Desktop", "Healthcare", "Academic"],
    lens: ["engineering"],
    summary:
      "Desktop hospital management system for patient records and resource management.",
    context:
      "Academic desktop application practicing modular design, database operations and UI patterns for healthcare record workflows.",
    role: "Desktop Application Developer",
    responsibilities: [
      "Built a desktop hospital management system for patient records and resource management",
      "Practiced modular design, database operations and UI design patterns",
      "Strengthened understanding of data security and record-management workflows",
    ],
    technologies: ["C#", "SQL Server"],
    outcome: "Public repository available. Academic project, not a clinical product.",
    evidenceLevel: "academic",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/hospital-management-system",
    featured: false,
    secondaryLab: true,
    compactCard: true,
    relatedSlugs: ["hostel-management-system", "heart-disease-prediction"],
    verifiedAt: "2026-07-31",
  },
  {
    slug: "prompt-engineering-training",
    title: "AI Prompt Engineering and Generative AI Training",
    category: ["AI Evaluation", "Prompt Engineering"],
    lens: ["ai-evaluation"],
    summary:
      "Prompt design and generative-AI output evaluation focused on instruction following, coherence and failure analysis.",
    context:
      "Training contribution work improving generative AI accuracy, coherence and response reliability through structured prompts and evaluation.",
    role: "Prompt Engineer / AI Training Contributor",
    responsibilities: [
      "Designed and refined AI training prompts",
      "Evaluated outputs for reasoning accuracy, coherence and instruction following",
      "Analysed model-behaviour patterns and useful failure cases",
      "Used AI coding agents to accelerate development workflows",
    ],
    technologies: [
      "Prompt engineering",
      "Generative AI evaluation",
      "Failure analysis",
      "AI-assisted development",
    ],
    outcome:
      "Strengthened prompt-engineering and evaluation practice; CV notes ~30% personal development-efficiency gains from AI-assisted workflows, not a production model claim.",
    evidenceLevel: "project",
    publicStatus: "anonymized",
    demoUrl: "https://outlier.ai/",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["llm-coding-agent-evaluation"],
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
    slug: "heart-disease-prediction",
    title: "Heart Disease Prediction",
    category: ["Machine Learning", "Data Analysis"],
    lens: ["engineering"],
    summary:
      "Academic/exploratory machine-learning project for heart-disease prediction using supervised learning workflows.",
    context:
      "Part of a machine-learning prediction series practicing preprocessing, training and evaluation on tabular medical features.",
    role: "ML Practitioner",
    responsibilities: [
      "Data preprocessing and feature engineering",
      "Supervised model training and evaluation",
      "Exploratory analysis for data-driven prediction practice",
    ],
    technologies: ["Python", "scikit-learn", "Pandas", "NumPy"],
    outcome:
      "Exploratory academic/portfolio project. Not a production medical or diagnostic system.",
    evidenceLevel: "exploratory",
    publicStatus: "public",
    repositoryUrl: "https://github.com/Maham-Wajid/heart-disease-prediction",
    featured: false,
    secondaryLab: true,
    relatedSlugs: ["diabetes-prediction", "rainfall-prediction"],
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
      "Academic supervised-learning exploration of soil data for cotton yield prediction, agriculture technology and sustainability.",
    role: "Academic researcher / explorer",
    responsibilities: [
      "Academic exploration of supervised learning for soil suitability in cotton production",
      "Interest in AI applications for agriculture and sustainability",
    ],
    technologies: ["Python", "Supervised learning"],
    outcome:
      "Compact research exploration. No invented accuracy claims beyond the verified academic description.",
    evidenceLevel: "academic",
    publicStatus: "public",
    repositoryUrl:
      "https://github.com/Maham-Wajid/soil-detection-for-cotton-production",
    featured: false,
    secondaryLab: true,
    compactCard: true,
    relatedSlugs: ["rainfall-prediction", "diabetes-prediction", "heart-disease-prediction"],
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
      name: "heart-disease-prediction",
      description: "Exploratory heart-disease classification notebook.",
      url: "https://github.com/Maham-Wajid/heart-disease-prediction",
      tags: ["Python", "scikit-learn", "Pandas"],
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
      "Research-interest notes on neurointerfaces and human-AI interaction, not professional neurotechnology delivery.",
    status: "concept",
  },
];

export const aboutStory = {
  intro:
    "I am a software engineer and LLM trainer with professional experience across backend systems, full-stack products, microservices, CRM platforms, marketplaces and coding-agent evaluation.",
  body: [
    "My path runs from freelance product work, through Devsinc full-stack delivery and warehouse/SaaS systems, into ThinkRealty CRM architecture and Turing roles spanning image QA, LLM evaluation and full-stack engineering.",
    "I convert ambiguous requirements into structured services, document complex workflows, debug production issues and use AI-assisted development carefully to ship reliable software faster.",
    "Alongside engineering, I care about UI/UX, HCI and human-centred systems, including VR thesis work and teaching 150+ non-technical learners web fundamentals. Neurointerfaces remain a research interest, not a professional claim.",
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
