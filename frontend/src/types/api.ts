export type SocialLink = {
  label: string;
  href: string;
};

export type Avatar = {
  image: string;
  alt: string;
};

export type Identity = {
  name: string;
  displayRole: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  headline: string;
  objective: string;
  heroQuote: string;
  availability: string;
  avatar: Avatar;
  resumeUrl: string;
  socialLinks: SocialLink[];
};

export type Metric = {
  value: string;
  label: string;
};

export type SkillCategory = {
  id?: number;
  category: string;
  items: string[];
};

export type Achievement = {
  id?: number;
  title: string;
  description: string;
  highlights: string[];
  year: string;
  rank: string;
  accent: string;
};

export type Project = {
  id?: number;
  slug: string;
  name: string;
  period: string;
  description: string;
  features: string[];
  techStack: string[];
  demoUrl?: string | null;
  githubUrl?: string | null;
  previewImage: string;
  galleryImages: string[];
  style: string;
};

export type Education = {
  id?: number;
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  extra: string;
};

export type Experience = {
  id?: number;
  period: string;
  role: string;
  company: string;
  summary: string;
};

export type Seo = {
  title: string;
  description: string;
  keywords: string[];
};

export type Portfolio = {
  identity: Identity;
  metrics: Metric[];
  skills: SkillCategory[];
  achievements: Achievement[];
  projects: Project[];
  education: Education[];
  experiences: Experience[];
  seo: Seo;
};

export type AnalyticsPoint = {
  label: string;
  value: number;
  tone: string;
};

export type DashboardOverview = {
  portfolio: Portfolio;
  analytics: AnalyticsPoint[];
};

export type User = {
  id: number;
  fullName: string;
  email: string;
  role: string;
  avatarUrl?: string | null;
};

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
};

export type ForgotPasswordResponse = {
  message: string;
  previewResetToken?: string | null;
};

export type ProjectListResponse = {
  items: Project[];
  meta: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
};

export type UploadResponse = {
  fileName: string;
  url: string;
  kind: string;
};
