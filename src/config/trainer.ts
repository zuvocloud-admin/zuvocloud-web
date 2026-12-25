import type { TrainerProfile } from "@/types/content";
import { siteConfig } from "@/config/site";

export const trainerConfig: TrainerProfile = {
  sectionLabel: "Meet Your Trainer",
  heading: "Learn From Industry Experience, Not Just Theory",
  name: siteConfig.training.brandTitle,
  initials: siteConfig.training.brandInitials,
  role: "Solution Architect | GenAI & AI Application Engineer",
  experienceYears: "15 Years",
  location: siteConfig.training.location,
  // Set to e.g. "/images/jitendra-saini.jpg" once a trainer photo is added under public/
  profileImagePath: null,
  bio: "With 15 years of IT experience across software engineering, cloud-native architecture, distributed systems and AI application development, Jitendra brings practical industry experience into the training program.",
  appliedWork:
    "He has worked on real-world AI applications involving voice-enabled assistants, multimodal AI, video analytics, local LLM inference and enterprise application architecture.",
  expertise: [
    "Generative AI and LLM application development.",
    "Agentic AI, RAG and MCP.",
    "Vision Language Models and computer vision.",
    "Voice AI, ASR and TTS.",
    "Microservices and distributed systems.",
    "Cloud-native application architecture.",
    "Docker, Kubernetes and production deployment.",
    "AI model inference and performance optimization.",
  ],
  certifications: [
    "Google Cloud Professional Architect.",
    "AWS Solutions Architect Associate.",
    "Microsoft Azure Administrator Associate.",
    "Oracle Certified Java Programmer.",
  ],
  philosophyLabel: "Training Philosophy",
  philosophy:
    "Understand the architecture. Write the code. Build the application. Deploy it.",
};
