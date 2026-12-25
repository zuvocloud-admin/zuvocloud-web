import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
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
    title: `Terms & Conditions | ${site.brandSubtitle}`,
    description: `Terms and conditions for the ${site.brandSubtitle} masterclass and complete program.`,
  };
}

export default async function TermsPage() {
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
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <FileText className="h-3.5 w-3.5" />
              Legal Information
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-zinc-400">
              {site.brandTitle} — {site.brandSubtitle}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">1. Program Delivery</h2>
              <p>
                Both the {masterclass.name} and the complete {program.name}{" "}
                program are conducted as live online, instructor-led sessions via{" "}
                {masterclass.platform}. Final dates, timings, and joining links
                are shared directly with registered candidates.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                2. Fees &amp; Founding Batch
              </h2>
              <p>
                Registration for the {masterclass.duration} masterclass is{" "}
                {masterclass.feeText}. The founding batch fee for the complete{" "}
                {program.duration} program (approximately {program.totalSessions})
                is {program.fee} and applies to the initial cohort. Submitting the
                enquiry form does not process any payment or create a payment
                obligation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                3. No Job Placement Guarantee
              </h2>
              <p>
                No job placement or salary guarantee is offered. The program
                focuses on practical skills, hands-on application development, and
                real-world engineering knowledge.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">
                4. Course Materials &amp; Code
              </h2>
              <p>
                Training-related source code and project implementations are
                shared through a GitHub repository for participating learners&apos;
                personal educational use and skill development.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-white">5. Contact</h2>
              <p>
                For any questions about these terms or upcoming training cohorts,
                please reach out at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-emerald-400 hover:underline"
                >
                  {site.email}
                </a>{" "}
                or {site.phone}.
              </p>
            </section>
          </div>
        </div>
      </main>

      <TrainingFooter site={site} navigation={navigation.training} />
    </div>
  );
}
