export type EvidenceLevel =
  | "professional"
  | "project"
  | "academic"
  | "research-interest"
  | "exploratory";

export type Lens = "engineering" | "ai-evaluation" | "product-hci";

export type PublicStatus = "public" | "private" | "anonymized";

export type MaturityLabel =
  | "Production experience"
  | "Project experience"
  | "Academic/research experience"
  | "Exploring";

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  category: string[];
  lens: Lens[];
  summary: string;
  context: string;
  problem?: string;
  constraints?: string[];
  role: string;
  responsibilities: string[];
  approach?: string[];
  technologies: string[];
  decisions?: string[];
  outcome?: string;
  learned?: string[];
  responsibleNotes?: string[];
  evidenceLevel: EvidenceLevel;
  publicStatus: PublicStatus;
  repositoryUrl?: string;
  demoUrl?: string;
  demoUrls?: string[];
  image?: string;
  featured: boolean;
  secondaryLab?: boolean;
  compactCard?: boolean;
  relatedSlugs?: string[];
  verifiedAt?: string;
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  location: string;
  dateRange: string;
  responsibilities: string[];
  technicalFocus: string[];
  keyEvidence: string[];
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  dateRange: string;
  grade?: string;
  focusAreas: string[];
  thesis?: string;
};

export type Recognition = {
  title: string;
  org: string;
  description: string;
  image?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  issued?: string;
  credentialUrl?: string;
  image?: string;
  fileUrl?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  relationship: string;
  linkedinUrl?: string;
};

export type LanguageProficiency = {
  language: string;
  level: string;
};

export type Volunteering = {
  org: string;
  role: string;
  dateRange: string;
  location?: string;
};

export type TeachingExperience = {
  title: string;
  org: string;
  duration: string;
  summary: string;
  contributions: string[];
  impact: string;
};

export type SkillItem = {
  name: string;
  maturity: MaturityLabel;
};

export type SkillGroup = {
  title: string;
  items: SkillItem[];
};

export type LabItem = {
  title: string;
  description: string;
  href?: string;
  status: "concept" | "prototype" | "archived";
};

export type NavItem = {
  href: string;
  label: string;
};
