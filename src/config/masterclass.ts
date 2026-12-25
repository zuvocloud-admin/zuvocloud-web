import type { MasterclassDetails } from "@/types/content";

/**
 * Single source of truth for Masterclass schedule & delivery details.
 * Edit these values once to update the landing page, Hero card, legal pages,
 * and confirmation emails everywhere automatically.
 */
const masterclassSchedule = {
  name: "FREE 3-Day GenAI Developer Masterclass",
  format: "Live Online Sessions",
  platform: "Google Meet",
  duration: "3 Days",
  feeLabel: "Registration Fee",
  // String value so you can set "FREE", "₹499", "Early Bird ₹199", etc.
  feeText: "FREE",
  priceNumeric: 0,
  currency: "INR",
  dateText: "1 Jan 2027",
  timeText: "5:00 PM – 8:00 PM IST",
};

export const masterclassConfig: MasterclassDetails = {
  sectionLabel: "Free 3-Day GenAI Developer Masterclass",
  headingStart: "Experience Practical GenAI Training –",
  headingHighlight: "Absolutely FREE!",
  description:
    "Before joining the complete program, experience the training through three live interactive sessions.",
  ...masterclassSchedule,
  days: [
    {
      day: "DAY 1",
      title: "Build Your First LLM Application",
      shortSubtitle: "OpenAI • Gemini • Structured Outputs",
      icon: "terminal",
      accent: "emerald",
      points: [
        "Understand LLM fundamentals.",
        "Connect an LLM using Python.",
        "Learn prompt engineering.",
        "Build a functional AI chatbot.",
      ],
    },
    {
      day: "DAY 2",
      title: "Build Your First RAG Application",
      shortSubtitle: "Embeddings • FAISS • ChromaDB • pgvector",
      icon: "database",
      accent: "cyan",
      points: [
        "Understand RAG architecture.",
        "Learn embeddings and vector search.",
        "Process documents.",
        "Build a document-based AI assistant.",
      ],
    },
    {
      day: "DAY 3",
      title: "Build Your First AI Agent",
      shortSubtitle: "Function Calling • Tool Use • Multi-Agent",
      icon: "bot",
      accent: "violet",
      points: [
        "Understand agentic AI.",
        "Learn function calling and tool integration.",
        "Introduction to MCP.",
        "Build an AI agent that interacts with external tools.",
      ],
    },
  ],
  details: [
    {
      label: "Format",
      value: masterclassSchedule.format,
      highlight: false,
      icon: "radio",
    },
    {
      label: "Platform",
      value: masterclassSchedule.platform,
      highlight: false,
      icon: "video",
    },
    {
      label: "Duration",
      value: masterclassSchedule.duration,
      highlight: false,
      icon: "calendar",
    },
    {
      label: masterclassSchedule.feeLabel,
      value: masterclassSchedule.feeText,
      highlight: true,
      icon: "rupee",
    },
    {
      label: "Date",
      value: masterclassSchedule.dateText,
      highlight: false,
      icon: "calendar",
    },
    {
      label: "Time",
      value: masterclassSchedule.timeText,
      highlight: false,
      icon: "clock",
    },
  ],
  ctaLabel: "RESERVE MY FREE SEAT",
  ctaNote:
    "Limited seats for the upcoming masterclass. Joining link shared via email & WhatsApp.",
};
