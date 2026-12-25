import type { NavigationConfig } from "@/types/content";

export const navigationConfig: NavigationConfig = {
  mainSite: {
    headerLinks: [
      { name: "Services", href: "#services" },
      { name: "Why Us", href: "#why-choose-us" },
      { name: "Technologies", href: "#technologies" },
      { name: "Solutions", href: "#solutions" },
      { name: "Case Studies", href: "#case-studies" },
      { name: "Clients", href: "/clients" },
      { name: "AI Training", href: "/training" },
      { name: "Process", href: "#process" },
      { name: "About", href: "#about" },
    ],
  },
  training: {
    headerLinks: [
      { name: "Who It's For", href: "#who-should-join" },
      { name: "Curriculum", href: "#curriculum" },
      { name: "Projects", href: "#projects" },
      { name: "Trainer", href: "#trainer" },
      { name: "Masterclass", href: "#masterclass" },
      { name: "Program", href: "#program" },
      { name: "FAQ", href: "#faq" },
    ],
    footerProgramLinks: [
      { name: "About Trainer", href: "#trainer" },
      { name: "Course Curriculum", href: "#curriculum" },
      { name: "Contact Us", href: "#register" },
    ],
    footerInfoLinks: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms & Conditions", href: "/terms" },
      { name: "ZuvoCloud Website", href: "/" },
    ],
  },
};
