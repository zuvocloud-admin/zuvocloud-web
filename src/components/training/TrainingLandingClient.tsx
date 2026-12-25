"use client";

import { useState } from "react";
import { GridBackground } from "@/components/GridBackground";
import { TrainingNavbar } from "@/components/training/TrainingNavbar";
import { TrainingHero } from "@/components/training/TrainingHero";
import { TrainingAudience } from "@/components/training/TrainingAudience";
import { TrainingCurriculum } from "@/components/training/TrainingCurriculum";
import { TrainingProjects } from "@/components/training/TrainingProjects";
import { TrainingTrainer } from "@/components/training/TrainingTrainer";
import { TrainingMasterclass } from "@/components/training/TrainingMasterclass";
import { TrainingProgram } from "@/components/training/TrainingProgram";
import { TrainingRegistrationForm } from "@/components/training/TrainingRegistrationForm";
import { TrainingFaq } from "@/components/training/TrainingFaq";
import { TrainingFinalCta } from "@/components/training/TrainingFinalCta";
import { TrainingFooter } from "@/components/training/TrainingFooter";
import type { EnquiryType, TrainingPageData } from "@/types/content";

interface TrainingLandingClientProps {
  data: TrainingPageData;
}

export function TrainingLandingClient({ data }: TrainingLandingClientProps) {
  const [selectedEnquiryType, setSelectedEnquiryType] = useState<EnquiryType>(
    data.registration.enquiryTypes[0] ?? "Register for FREE Masterclass"
  );

  const handleSelectCta = (type: EnquiryType) => {
    setSelectedEnquiryType(type);
    document
      .querySelector("#register")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen flex flex-col w-full text-zinc-100 selection:bg-emerald-500/25 selection:text-white">
      <GridBackground />

      <TrainingNavbar
        site={data.site}
        links={data.navigation.headerLinks}
        onSelectCta={handleSelectCta}
      />

      <main className="flex-1 w-full">
        <TrainingHero
          hero={data.training.hero}
          masterclass={data.masterclass}
          program={data.training.completeProgram}
          onSelectCta={handleSelectCta}
        />

        <TrainingAudience audience={data.training.audience} />

        <TrainingCurriculum curriculum={data.curriculum} />

        <TrainingProjects
          projects={data.projects}
          onSelectCta={handleSelectCta}
        />

        <TrainingTrainer trainer={data.trainer} />

        <TrainingMasterclass
          masterclass={data.masterclass}
          onSelectCta={handleSelectCta}
        />

        <TrainingProgram
          program={data.training.completeProgram}
          ctaLabel={data.training.finalCta.secondaryCta}
          onSelectCta={handleSelectCta}
        />

        <TrainingRegistrationForm
          site={data.site}
          options={data.registration}
          selectedEnquiryType={selectedEnquiryType}
          onEnquiryTypeChange={setSelectedEnquiryType}
        />

        <TrainingFaq faqs={data.faqs} />

        <TrainingFinalCta
          finalCta={data.training.finalCta}
          onSelectCta={handleSelectCta}
        />
      </main>

      <TrainingFooter site={data.site} navigation={data.navigation} />
    </div>
  );
}
