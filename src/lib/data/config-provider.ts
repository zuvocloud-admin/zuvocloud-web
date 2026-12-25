import {
  curriculumConfig,
  faqsConfig,
  masterclassConfig,
  navigationConfig,
  projectsConfig,
  registrationConfig,
  siteConfig,
  trainerConfig,
  trainingConfig,
} from "@/config";
import type { ContentDataProvider } from "@/lib/data/provider";

/**
 * Configuration-backed implementation of ContentDataProvider.
 * When connecting a database (e.g., PostgreSQL + Prisma/Drizzle), add a
 * db-provider.ts implementing ContentDataProvider and switch the active provider
 * inside src/lib/data/index.ts.
 */
export const configDataProvider: ContentDataProvider = {
  async getSiteConfig() {
    return siteConfig;
  },
  async getTrainingDetails() {
    return trainingConfig;
  },
  async getCurriculum() {
    return curriculumConfig;
  },
  async getProjects() {
    return projectsConfig;
  },
  async getTrainerDetails() {
    return trainerConfig;
  },
  async getMasterclassDetails() {
    return masterclassConfig;
  },
  async getFAQs() {
    return faqsConfig;
  },
  async getNavigationConfig() {
    return navigationConfig;
  },
  async getRegistrationOptions() {
    return registrationConfig;
  },
};
