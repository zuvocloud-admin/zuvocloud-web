import { configDataProvider } from "@/lib/data/config-provider";
import type { ContentDataProvider } from "@/lib/data/provider";
import type { TrainingPageData } from "@/types/content";

/**
 * Active data provider.
 * Swap this single binding to a database-backed repository when PostgreSQL/MySQL
 * is introduced (e.g., via an env flag or direct import replacement).
 */
const activeProvider: ContentDataProvider = configDataProvider;

export function getSiteConfig() {
  return activeProvider.getSiteConfig();
}

export function getTrainingDetails() {
  return activeProvider.getTrainingDetails();
}

export function getCurriculum() {
  return activeProvider.getCurriculum();
}

export function getProjects() {
  return activeProvider.getProjects();
}

export function getTrainerDetails() {
  return activeProvider.getTrainerDetails();
}

export function getMasterclassDetails() {
  return activeProvider.getMasterclassDetails();
}

export function getFAQs() {
  return activeProvider.getFAQs();
}

export function getNavigationConfig() {
  return activeProvider.getNavigationConfig();
}

export function getRegistrationOptions() {
  return activeProvider.getRegistrationOptions();
}

/**
 * Convenience aggregator used by Server Components to load the full training page payload.
 */
export async function getTrainingPageData(): Promise<TrainingPageData> {
  const [
    siteConfig,
    training,
    curriculum,
    projects,
    trainer,
    masterclass,
    faqs,
    navigation,
    registration,
  ] = await Promise.all([
    getSiteConfig(),
    getTrainingDetails(),
    getCurriculum(),
    getProjects(),
    getTrainerDetails(),
    getMasterclassDetails(),
    getFAQs(),
    getNavigationConfig(),
    getRegistrationOptions(),
  ]);

  return {
    site: siteConfig.training,
    training,
    curriculum,
    projects,
    trainer,
    masterclass,
    faqs,
    navigation: navigation.training,
    registration,
  };
}
