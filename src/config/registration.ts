import type { RegistrationOptions } from "@/types/content";

export const registrationConfig: RegistrationOptions = {
  heading: "Register for Your FREE GenAI Masterclass",
  description:
    "Take your first step towards becoming an AI Application Engineer. Fill out the form below and our team will contact you with the masterclass schedule and joining details.",
  submitLabel: "REGISTER NOW",
  enquiryTypes: [
    "Register for FREE Masterclass",
    "Enquire About Complete Training Program",
  ],
  currentStatusOptions: [
    "Student",
    "Software Developer",
    "Working Professional",
    "Freelancer",
    "Other",
  ],
  experienceOptions: [
    "Fresher",
    "1–2 Years",
    "3–5 Years",
    "6–10 Years",
    "10+ Years",
  ],
  programmingLanguageOptions: [
    "Python",
    "Java",
    "JavaScript / Node.js",
    "Other",
    "Beginner",
  ],
  learningInterestOptions: [
    "Generative AI & LLMs",
    "RAG Applications",
    "Agentic AI & MCP",
    "VLM & Computer Vision",
    "Voice AI",
    "Complete AI Application Engineering Program",
  ],
  consentTextPrefix:
    "I agree to be contacted regarding the masterclass and training program through email, phone or WhatsApp. I have read the",
  privacyPolicyLabel: "Privacy Policy",
  privacyPolicyHref: "/privacy-policy",
  limits: {
    maxFullNameLength: 120,
    maxEmailLength: 254,
    maxPhoneLength: 25,
    maxQuestionsLength: 3000,
    minPhoneDigits: 10,
    maxPhoneDigits: 15,
  },
};
