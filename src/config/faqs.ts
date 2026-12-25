import type { FaqData } from "@/types/content";
import { masterclassConfig } from "@/config/masterclass";
import { trainingConfig } from "@/config/training";

const program = trainingConfig.completeProgram;

export const faqsConfig: FaqData = {
  sectionLabel: "Frequently Asked Questions",
  heading: "Got Questions? We’ve Got Answers.",
  items: [
    {
      id: "faq-1",
      question: "Do I need prior AI or Machine Learning experience?",
      answer:
        "No. Basic programming knowledge is recommended. The program starts with the fundamentals and gradually moves towards advanced AI application development.",
    },
    {
      id: "faq-2",
      question: "Is this a theoretical or practical program?",
      answer:
        "The program emphasizes hands-on implementation, practical assignments and real-world AI application development.",
    },
    {
      id: "faq-3",
      question: "Will the sessions be live?",
      answer: `Yes. Training sessions will be conducted live through ${masterclassConfig.platform}.`,
    },
    {
      id: "faq-4",
      question: "Will I receive the source code?",
      answer:
        "Yes. Training-related source code and project implementations will be shared through a GitHub repository.",
    },
    {
      id: "faq-5",
      question: "Can working professionals join?",
      answer:
        "Yes. The program is designed for working professionals and developers looking to upskill in AI engineering.",
    },
    {
      id: "faq-6",
      question: "What is the duration of the program?",
      answer: `The flagship program is planned for ${program.duration.toLowerCase()}, with approximately ${program.totalSessions} of live training.`,
    },
    {
      id: "faq-7",
      question: "What is the fee?",
      answer: `The founding batch fee is ${program.fee}. Register for the free masterclass or submit an enquiry for more information.`,
    },
    {
      id: "faq-8",
      question: "Will I receive a job placement guarantee?",
      answer:
        "No job placement or salary guarantee is offered. The focus is on practical skills, application development and engineering knowledge.",
    },
  ],
};
