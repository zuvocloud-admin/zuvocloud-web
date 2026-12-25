"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  Radio,
  Sparkles,
  Video,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { EnquiryType, MasterclassDetails } from "@/types/content";

interface TrainingMasterclassProps {
  masterclass: MasterclassDetails;
  onSelectCta: (type: EnquiryType) => void;
}

const detailIcons = {
  radio: Radio,
  video: Video,
  calendar: Calendar,
  rupee: IndianRupee,
  clock: Clock,
} as const;

export function TrainingMasterclass({
  masterclass,
  onSelectCta,
}: TrainingMasterclassProps) {
  return (
    <section
      id="masterclass"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-gradient-to-b from-emerald-950/20 via-[#04060a]/80 to-[#030408] relative scroll-mt-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,transparent_70%)] blur-[70px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            {masterclass.sectionLabel}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-tight">
            {masterclass.headingStart}{" "}
            <span className="text-gradient-emerald">
              {masterclass.headingHighlight}
            </span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base">
            {masterclass.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {masterclass.days.map((session, idx) => (
            <motion.div
              key={session.day}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Card className="h-full glass-panel border-emerald-500/20 hover:border-emerald-400/45 transition-all duration-300 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 to-cyan-400" />
                <CardHeader className="p-6 pb-3 space-y-3">
                  <span className="inline-flex w-fit items-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-mono font-bold text-emerald-300">
                    {session.day}
                  </span>
                  <CardTitle className="text-xl font-bold text-white leading-snug">
                    {session.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <ul className="space-y-3">
                    {session.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-emerald-500/30 bg-zinc-950/75 p-6 sm:p-8 lg:p-10 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-5">
                Masterclass Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {masterclass.details.map((detail) => {
                  const Icon = detailIcons[detail.icon];
                  return (
                    <div
                      key={detail.label}
                      className={`rounded-xl border p-4 ${
                        detail.highlight
                          ? "border-emerald-500/40 bg-emerald-500/10"
                          : "border-zinc-800/80 bg-zinc-900/50"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-zinc-400 text-[11px] font-semibold uppercase tracking-wider">
                        <Icon className="h-3.5 w-3.5 text-emerald-400" />
                        {detail.label}
                      </div>
                      <p
                        className={`mt-1.5 text-sm font-bold ${
                          detail.highlight
                            ? "text-emerald-300 text-base"
                            : "text-white"
                        }`}
                      >
                        {detail.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:w-72 shrink-0 flex flex-col items-stretch lg:items-center text-left lg:text-center gap-3 pt-4 lg:pt-0 lg:pl-8 lg:border-l border-zinc-800/80">
              <Button
                size="lg"
                onClick={() => onSelectCta("Register for FREE Masterclass")}
                className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm sm:text-base h-13 px-6 shadow-[0_0_32px_rgba(16,185,129,0.28)] group cursor-pointer"
              >
                {masterclass.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <p className="text-xs text-zinc-400">{masterclass.ctaNote}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
