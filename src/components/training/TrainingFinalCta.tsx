"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EnquiryType, TrainingDetails } from "@/types/content";

interface TrainingFinalCtaProps {
  finalCta: TrainingDetails["finalCta"];
  onSelectCta: (type: EnquiryType) => void;
}

export function TrainingFinalCta({
  finalCta,
  onSelectCta,
}: TrainingFinalCtaProps) {
  return (
    <section className="py-20 sm:py-24 border-t border-zinc-900 bg-[#04060a]/50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/35 via-[#070b12] to-cyan-950/30 p-8 sm:p-12 lg:p-16 text-center space-y-6 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-violet-500" />
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_70%)] blur-[50px]" />

          <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              {finalCta.sectionLabel}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {finalCta.headingStart}{" "}
              <span className="text-gradient-emerald">
                {finalCta.headingHighlight}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
              {finalCta.descriptionPrimary}
            </p>

            <p className="text-sm sm:text-base text-zinc-400">
              {finalCta.descriptionSecondary}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-3">
              <Button
                size="lg"
                onClick={() => onSelectCta("Register for FREE Masterclass")}
                className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm sm:text-base h-13 px-7 shadow-[0_0_32px_rgba(16,185,129,0.28)] group cursor-pointer"
              >
                {finalCta.primaryCta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  onSelectCta("Enquire About Complete Training Program")
                }
                className="rounded-full border-zinc-700 bg-zinc-950/70 text-zinc-100 hover:text-white hover:bg-zinc-900 hover:border-emerald-500/40 font-semibold text-sm sm:text-base h-13 px-7 cursor-pointer"
              >
                {finalCta.secondaryCta}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
