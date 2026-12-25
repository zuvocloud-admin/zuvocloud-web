import type { SiteConfig } from "@/types/content";

/**
 * Centralized public site & brand configuration.
 * Keep private secrets (SMTP passwords, API keys, DB URLs, private inbox overrides)
 * strictly in environment variables (.env.local), never here.
 */
export const siteConfig: SiteConfig = {
  company: {
    name: "ZuvoCloud",
    tagline: "Premium Software Development & Cloud Solutions",
    url: "https://zuvocloud.com",
    location:
      "Capital Highstreet Mall, Apparel Park, Mahal Road, Jagatpura, Jaipur, Rajasthan, 302017 India",
    email: "jitendra@zuvocloud.com",
    phone: "+91 (141) 444-4444",
    phoneHref: "+911414444444",
    socialLinks: [
      { label: "GitHub", href: "https://github.com/zuvocloud" },
      { label: "Twitter", href: "https://twitter.com/zuvocloud" },
      { label: "LinkedIn", href: "https://linkedin.com/company/zuvocloud" },
    ],
  },
  training: {
    brandTitle: "Jitendra Saini",
    brandShortName: "GenAI Engineering Training",
    brandInitials: "JS",
    brandSubtitle: "GenAI & AI Application Engineering Training",
    // email: "Jitendra.ejb@gmail.com",
    email: "rajeshpushp94@gmail.com",
    phone: "+91 9694879050",
    phoneHref: "+919694879050",
    whatsappHref: "https://wa.me/919694879050",
    location: "Bangalore, India",
    copyrightHolder: "Jitendra Saini",
  },
};
