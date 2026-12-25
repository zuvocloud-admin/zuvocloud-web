import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { GridBackground } from "@/components/GridBackground";
import { TrainingFooter } from "@/components/training/TrainingFooter";
import {
  getMasterclassDetails,
  getNavigationConfig,
  getSiteConfig,
  getTrainingDetails,
} from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const site = (await getSiteConfig()).training;
  return {
    title: `Privacy Policy | ${site.brandSubtitle}`,
    description: `How registration and enquiry information submitted for ${site.brandTitle}'s ${site.brandSubtitle} is collected and used.`,
  };
}

export default async function PrivacyPolicyPage() {
  const [siteConfig, navigation, training, masterclass] = await Promise.all([
    getSiteConfig(),
    getNavigationConfig(),
    getTrainingDetails(),
    getMasterclassDetails(),
  ]);
  const site = siteConfig.training;
  const program = training.completeProgram;

  return (
    <div className="relative min-h-screen flex flex-col w-full text-zinc-100">
      <GridBackground />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 relative z-10">
        <Link
          href="/training"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition-colors mb-10 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Training Program
        </Link>

        <div className="glass-panel rounded-3xl border border-zinc-800/80 p-6 sm:p-10 space-y-8">
          <div className="space-y-3 border-b border-zinc-800/80 pb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <Shield className="h-3.5 w-3.5" />
              Legal Information
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="text-sm text-zinc-400">
              {site.brandTitle} — {site.brandSubtitle}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                1. Information We Collect
              </h2>
              <p>
                When you submit the registration or enquiry form for the{" "}
                {site.brandSubtitle}, we collect the information you provide: full
                name, email address, WhatsApp / mobile number, current status,
                enquiry type, and any optional details you choose to share (years
                of experience, primary programming language, learning interests,
                and additional questions).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                2. How We Use Your Information
              </h2>
              <p>Your submitted information is used strictly to:</p>
              <ul className="list-disc list-inside space-y-1.5 text-zinc-300 pl-2">
                <li>
                  Share schedule details and {masterclass.platform} joining links
                  for the {masterclass.name}.
                </li>
                <li>
                  Respond to enquiries about the complete {program.duration}{" "}
                  {program.name} program.
                </li>
                <li>
                  Send confirmation messages and communicate regarding upcoming
                  batch updates via email, phone, or WhatsApp based on your
                  consent.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                3. Data Sharing &amp; Storage
              </h2>
              <p>
                Form submissions are transmitted via email to our training team so
                we can respond to your request. We do not sell, rent, or trade
                your personal contact details with third-party marketers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                4. Your Choices &amp; Contact
              </h2>
              <p>
                You may request to update or stop receiving communications at any
                time by contacting us directly:
              </p>
              <p className="text-zinc-200">
                Email:{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-emerald-400 hover:underline"
                >
                  {site.email}
                </a>
                <br />
                Phone / WhatsApp: {site.phone}
                <br />
                Location: {site.location}
              </p>
            </section>
          </div>
        </div>
      </main>

      <TrainingFooter site={site} navigation={navigation.training} />
    </div>
  );
}
