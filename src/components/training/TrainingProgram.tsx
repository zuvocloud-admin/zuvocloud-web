"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Radio,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CompleteProgramConfig, EnquiryType } from "@/types/content";

interface TrainingProgramProps {
  program: CompleteProgramConfig;
  ctaLabel: string;
  onSelectCta: (type: EnquiryType) => void;
}

const specIcons = [CalendarDays, Radio, Clock, UserCheck];

export function TrainingProgram({
  program,
  ctaLabel,
  onSelectCta,
}: TrainingProgramProps) {
  return (
    <section
      id="program"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#030408]/60 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            Complete Training Program
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Take Your AI Engineering Skills to the Next Level
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Program:{" "}
            <span className="text-zinc-200 font-semibold">{program.name}</span>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-5xl mx-auto rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950/90 via-[#070d14] to-emerald-950/20 overflow-hidden shadow-2xl"
        >
          <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-emerald-500 to-violet-500" />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Flagship Cohort
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {program.name}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {program.specs.map((spec, idx) => {
                  const Icon = specIcons[idx] ?? CalendarDays;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-4"
                    >
                      <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                        <Icon className="h-4 w-4 text-cyan-400" />
                        {spec.label}
                      </div>
                      <p className="text-base sm:text-lg font-extrabold text-white mt-1.5">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  What&apos;s Included
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-zinc-950/80 border-t lg:border-t-0 lg:border-l border-zinc-800/80 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {program.feeLabel}
                </span>

                <div className="pt-1">
                  <p className="text-5xl sm:text-6xl font-black tracking-tight text-white">
                    {program.fee}
                  </p>
                  <p className="text-xs font-medium text-zinc-400 mt-2">
                    Initial founding cohort pricing
                  </p>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed pt-3 border-t border-zinc-800/80">
                  {program.feeNote}
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  size="lg"
                  onClick={() =>
                    onSelectCta("Enquire About Complete Training Program")
                  }
                  className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm h-13 px-6 shadow-[0_0_28px_rgba(16,185,129,0.25)] group cursor-pointer"
                >
                  {ctaLabel}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>

                <button
                  type="button"
                  onClick={() => onSelectCta("Register for FREE Masterclass")}
                  className="w-full text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition-colors py-1.5 cursor-pointer"
                >
                  Want to try first? Register for the FREE 3-Day Masterclass →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
