import type { Metadata } from "next";
import { TrainingLandingClient } from "@/components/training/TrainingLandingClient";
import {
  getSiteConfig,
  getTrainingDetails,
  getTrainingPageData,
} from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const [siteConfig, training] = await Promise.all([
    getSiteConfig(),
    getTrainingDetails(),
  ]);
  const { seo } = training;
  const { training: trainingSite } = siteConfig;

  return {
    title: seo.title,
    description: seo.description,
    keywords: [...seo.keywords],
    authors: [{ name: trainingSite.brandTitle }],
    openGraph: {
      type: "website",
      locale: seo.locale,
      title: seo.ogTitle,
      description: seo.ogDescription,
      siteName: `${trainingSite.brandTitle} — ${trainingSite.brandSubtitle}`,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle,
      description: seo.twitterDescription,
    },
  };
}

export default async function TrainingPage() {
  const data = await getTrainingPageData();
  const program = data.training.completeProgram;

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.name,
    description: data.training.seo.description,
    provider: {
      "@type": "Person",
      name: data.trainer.name,
      jobTitle: data.trainer.role,
      email: data.site.email,
      telephone: data.site.phone,
    },
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        name: data.masterclass.name,
        courseMode: "online",
        offers: {
          "@type": "Offer",
          price: String(data.masterclass.priceNumeric),
          priceCurrency: data.masterclass.currency,
        },
      },
      {
        "@type": "CourseInstance",
        name: `${program.name} (Founding Batch)`,
        courseMode: "online",
        courseWorkload: program.workloadIso,
        offers: {
          "@type": "Offer",
          price: String(program.feeNumeric),
          priceCurrency: program.currency,
        },
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <TrainingLandingClient data={data} />
    </>
  );
}
