import type { TrainingDetails } from "@/types/content";
import { masterclassConfig } from "@/config/masterclass";
import { siteConfig } from "@/config/site";

/**
 * Single source of truth for Complete Program specs & pricing.
 * Updating any field here automatically updates program cards, specs, SEO metadata,
 * legal pages, FAQs, and confirmation emails.
 */
const completeProgramMeta = {
  name: "Generative AI & AI Application Engineering",
  shortName: "GenAI & AI Application Engineering Program",
  duration: "8 Weeks",
  format: "Live Online Training",
  totalSessions: "40–48 Hours",
  workloadIso: "PT40H",
  mode: "Instructor-Led",
  fee: "₹14,999",
  feeNumeric: 14999,
  currency: "INR",
  feeLabel: "Founding Batch Fee",
  feeNote:
    "Founding batch pricing applies to the initial cohort. Final dates and batch details will be communicated to registered candidates.",
} as const;

export const trainingConfig: TrainingDetails = {
  hero: {
    sectionLabel: "GenAI & AI Application Engineering Training Program",
    headingStart: "Don’t Just Learn AI.",
    headingHighlight: "Build Real-World AI Applications.",
    subheadingPrimary:
      "Master Generative AI, Large Language Models (LLMs), RAG, Agentic AI, MCP, Vision Language Models (VLMs) and Voice AI through practical, industry-oriented training.",
    subheadingSecondary:
      "Learn how to design, develop, integrate and deploy production-ready AI applications under the guidance of an experienced Solution Architect.",
    highlights: [
      { id: "practical", text: "100% Practical, Hands-on Learning" },
      { id: "real-world", text: "Real-World AI Application Development" },
      { id: "live", text: "Live Instructor-Led Training" },
      { id: "projects", text: "Industry-Oriented Projects" },
      { id: "architecture", text: "Learn Production-Level AI Architecture" },
    ],
    masterclassOfferBadge: masterclassConfig.feeText,
    masterclassOfferTitle: `Join Our ${masterclassConfig.name}`,
    masterclassOfferDescription:
      "Build your first LLM application, explore RAG architecture and develop an AI agent through live demonstrations.",
    primaryCta: "REGISTER FOR FREE MASTERCLASS",
    secondaryCta: "ENQUIRE ABOUT THE FULL COURSE",
    urgencyNote:
      "Limited seats for the upcoming masterclass. Registration is free.",
    capabilityChips: [
      { label: "VLMs & Vision", icon: "video" },
      { label: "Voice AI & Whisper", icon: "mic" },
      { label: "Ollama & vLLM", icon: "cpu" },
      { label: "FastAPI • Docker • K8s", icon: "layers" },
    ],
  },
  audience: {
    sectionLabel: "Who Is This Program For?",
    heading: "Who Should Join This Program?",
    description:
      "This program is designed for individuals who want to move beyond traditional software development and build practical AI-powered applications.",
    items: [
      {
        id: "software-developers",
        title: "Software Developers",
        description: "Java, Python, Node.js and Full Stack developers.",
        icon: "code",
      },
      {
        id: "backend-engineers",
        title: "Backend Engineers",
        description:
          "Professionals interested in integrating LLMs into enterprise applications.",
        icon: "server",
      },
      {
        id: "working-professionals",
        title: "Working Professionals",
        description:
          "Engineers looking to transition into Generative AI and AI engineering.",
        icon: "briefcase",
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps Engineers",
        description:
          "Professionals interested in AI deployment and infrastructure.",
        icon: "cloud",
      },
      {
        id: "cs-students",
        title: "Computer Science Students",
        description:
          "Students looking to develop practical AI engineering skills.",
        icon: "graduation-cap",
      },
      {
        id: "solution-architects",
        title: "Solution Architects",
        description:
          "Professionals interested in designing scalable AI-powered systems.",
        icon: "layers",
      },
    ],
    prerequisitesTitle: "Prerequisites",
    prerequisitesText:
      "Basic programming knowledge in Python, Java or another programming language is recommended. Prior AI/ML experience is not mandatory.",
  },
  completeProgram: {
    ...completeProgramMeta,
    specs: [
      { label: "Duration", value: completeProgramMeta.duration },
      { label: "Format", value: completeProgramMeta.format },
      { label: "Total Sessions", value: completeProgramMeta.totalSessions },
      { label: "Mode", value: completeProgramMeta.mode },
    ],
    inclusions: [
      "Practical Assignments",
      "Hands-on Projects",
      "GitHub Code Repository",
      "Doubt-Clearing Sessions",
      "Architecture and Code Reviews",
    ],
  },
  finalCta: {
    sectionLabel: "Start Building With AI",
    headingStart: "The Future Belongs to Those Who",
    headingHighlight: "Build with AI.",
    descriptionPrimary:
      "Don’t limit yourself to using AI tools. Learn to engineer AI-powered applications.",
    descriptionSecondary: `Start with our ${masterclassConfig.name} and discover what you can build.`,
    primaryCta: "REGISTER FOR FREE MASTERCLASS",
    secondaryCta: "ENQUIRE ABOUT THE COMPLETE PROGRAM",
  },
  seo: {
    title: `GenAI & AI Application Engineering Training | ${masterclassConfig.name} — ${siteConfig.training.brandTitle}`,
    description: `Don't just learn AI — build real-world AI applications. Join ${siteConfig.training.brandTitle}'s ${masterclassConfig.name} and explore the ${completeProgramMeta.duration} live training covering LLMs, RAG, Agentic AI, MCP, VLMs, Voice AI, and production deployment (Founding Batch: ${completeProgramMeta.fee}).`,
    keywords: [
      "GenAI Training",
      "AI Application Engineering",
      "LLM Training India",
      "RAG Course",
      "Agentic AI",
      "Model Context Protocol",
      "MCP",
      "Vision Language Models",
      "Voice AI",
      "Whisper",
      "Ollama",
      "vLLM",
      siteConfig.training.brandTitle,
      "FREE GenAI Masterclass",
    ],
    ogTitle: `Don't Just Learn AI. Build Real-World AI Applications. | ${masterclassConfig.name}`,
    ogDescription: `Live instructor-led GenAI & AI Application Engineering training by ${siteConfig.training.brandTitle} (15 years IT experience). Start with the ${masterclassConfig.name} on ${masterclassConfig.platform}.`,
    twitterTitle: `GenAI & AI Application Engineering Training | ${masterclassConfig.name}`,
    twitterDescription:
      "Master LLMs, RAG, Agentic AI, MCP, VLMs, Voice AI & production deployment through live hands-on training.",
    locale: "en_IN",
  },
};
