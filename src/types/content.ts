export type EnquiryType =
  | "Register for FREE Masterclass"
  | "Enquire About Complete Training Program";

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  company: {
    name: string;
    tagline: string;
    url: string;
    location: string;
    email: string;
    phone: string;
    phoneHref: string;
    socialLinks: readonly SocialLink[];
  };
  training: {
    brandTitle: string;
    brandShortName: string;
    brandInitials: string;
    brandSubtitle: string;
    email: string;
    phone: string;
    phoneHref: string;
    whatsappHref: string;
    location: string;
    copyrightHolder: string;
  };
}

export interface HeroHighlight {
  id: string;
  text: string;
}

export interface AudienceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "server" | "briefcase" | "cloud" | "graduation-cap" | "layers";
}

export interface ProgramSpec {
  label: string;
  value: string;
}

export interface CompleteProgramConfig {
  name: string;
  shortName: string;
  duration: string;
  format: string;
  totalSessions: string;
  workloadIso: string;
  mode: string;
  fee: string;
  feeNumeric: number;
  currency: string;
  feeLabel: string;
  feeNote: string;
  specs: readonly ProgramSpec[];
  inclusions: readonly string[];
}

export interface HeroConfig {
  sectionLabel: string;
  headingStart: string;
  headingHighlight: string;
  subheadingPrimary: string;
  subheadingSecondary: string;
  highlights: readonly HeroHighlight[];
  masterclassOfferBadge: string;
  masterclassOfferTitle: string;
  masterclassOfferDescription: string;
  primaryCta: string;
  secondaryCta: string;
  urgencyNote: string;
  capabilityChips: readonly {
    label: string;
    icon: "video" | "mic" | "cpu" | "layers";
  }[];
}

export interface TrainingDetails {
  hero: HeroConfig;
  audience: {
    sectionLabel: string;
    heading: string;
    description: string;
    items: readonly AudienceItem[];
    prerequisitesTitle: string;
    prerequisitesText: string;
  };
  completeProgram: CompleteProgramConfig;
  finalCta: {
    sectionLabel: string;
    headingStart: string;
    headingHighlight: string;
    descriptionPrimary: string;
    descriptionSecondary: string;
    primaryCta: string;
    secondaryCta: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: readonly string[];
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    locale: string;
  };
}

export interface CurriculumModule {
  number: number;
  title: string;
  tag: string;
  topics: readonly string[];
}

export interface CurriculumData {
  sectionLabel: string;
  heading: string;
  description: string;
  modules: readonly CurriculumModule[];
}

export interface HandsOnProject {
  number: number;
  title: string;
  description: string;
  stack: readonly string[];
  icon: "file-text" | "bot" | "mic" | "eye" | "rocket";
}

export interface ProjectsData {
  sectionLabel: string;
  heading: string;
  description: string;
  items: readonly HandsOnProject[];
}

export interface TrainerProfile {
  sectionLabel: string;
  heading: string;
  name: string;
  initials: string;
  role: string;
  experienceYears: string;
  location: string;
  profileImagePath: string | null;
  bio: string;
  appliedWork: string;
  expertise: readonly string[];
  certifications: readonly string[];
  philosophyLabel: string;
  philosophy: string;
}

export interface MasterclassDay {
  day: string;
  title: string;
  shortSubtitle: string;
  icon: "terminal" | "database" | "bot";
  accent: "emerald" | "cyan" | "violet";
  points: readonly string[];
}

export interface MasterclassDetailItem {
  label: string;
  value: string;
  highlight: boolean;
  icon: "radio" | "video" | "calendar" | "rupee" | "clock";
}

export interface MasterclassDetails {
  sectionLabel: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  name: string;
  priceNumeric: number;
  currency: string;
  format: string;
  platform: string;
  duration: string;
  feeLabel: string;
  feeText: string;
  dateText: string;
  timeText: string;
  days: readonly MasterclassDay[];
  details: readonly MasterclassDetailItem[];
  ctaLabel: string;
  ctaNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  sectionLabel: string;
  heading: string;
  items: readonly FaqItem[];
}

export interface NavLinkItem {
  name: string;
  href: string;
}

export interface NavigationConfig {
  mainSite: {
    headerLinks: readonly NavLinkItem[];
  };
  training: {
    headerLinks: readonly NavLinkItem[];
    footerProgramLinks: readonly NavLinkItem[];
    footerInfoLinks: readonly NavLinkItem[];
  };
}

export interface RegistrationLimits {
  maxFullNameLength: number;
  maxEmailLength: number;
  maxPhoneLength: number;
  maxQuestionsLength: number;
  minPhoneDigits: number;
  maxPhoneDigits: number;
}

export interface RegistrationOptions {
  heading: string;
  description: string;
  submitLabel: string;
  enquiryTypes: readonly EnquiryType[];
  currentStatusOptions: readonly string[];
  experienceOptions: readonly string[];
  programmingLanguageOptions: readonly string[];
  learningInterestOptions: readonly string[];
  consentTextPrefix: string;
  privacyPolicyLabel: string;
  privacyPolicyHref: string;
  limits: RegistrationLimits;
}

export interface TrainingRegistrationData {
  fullName: string;
  email: string;
  phone: string;
  currentStatus: string;
  yearsOfExperience: string;
  programmingLanguage: string;
  learningInterests: string[];
  enquiryType: EnquiryType;
  additionalQuestions: string;
  consentGiven: boolean;
  submittedAt: string;
}

export interface TrainingPageData {
  site: SiteConfig["training"];
  training: TrainingDetails;
  curriculum: CurriculumData;
  projects: ProjectsData;
  trainer: TrainerProfile;
  masterclass: MasterclassDetails;
  faqs: FaqData;
  navigation: NavigationConfig["training"];
  registration: RegistrationOptions;
}
