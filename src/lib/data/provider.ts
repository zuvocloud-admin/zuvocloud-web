import type {
  CurriculumData,
  FaqData,
  MasterclassDetails,
  NavigationConfig,
  ProjectsData,
  RegistrationOptions,
  SiteConfig,
  TrainerProfile,
  TrainingDetails,
} from "@/types/content";

/**
 * Contract for any content data source (static config today, PostgreSQL/MySQL/CMS later).
 * Keeping all methods async ensures callers (Server Components, services, API routes)
 * require zero refactoring when swapping to a database-backed repository.
 */
export interface ContentDataProvider {
  getSiteConfig(): Promise<SiteConfig>;
  getTrainingDetails(): Promise<TrainingDetails>;
  getCurriculum(): Promise<CurriculumData>;
  getProjects(): Promise<ProjectsData>;
  getTrainerDetails(): Promise<TrainerProfile>;
  getMasterclassDetails(): Promise<MasterclassDetails>;
  getFAQs(): Promise<FaqData>;
  getNavigationConfig(): Promise<NavigationConfig>;
  getRegistrationOptions(): Promise<RegistrationOptions>;
}
