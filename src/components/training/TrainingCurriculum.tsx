"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Check,
  Cpu,
  Database,
  Eye,
  LayoutGrid,
  Mic,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CurriculumData } from "@/types/content";

interface TrainingCurriculumProps {
  curriculum: CurriculumData;
}

const moduleIcons = [
  Sparkles,
  Database,
  Bot,
  Eye,
  Mic,
  Cpu,
  ServerCog,
  LayoutGrid,
];

export function TrainingCurriculum({ curriculum }: TrainingCurriculumProps) {
  return (
    <section
      id="curriculum"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#030408]/60 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            {curriculum.sectionLabel}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {curriculum.heading}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            {curriculum.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {curriculum.modules.map((mod, index) => {
            const Icon = moduleIcons[index] ?? Sparkles;
            const modLabel = String(mod.number).padStart(2, "0");
            return (
              <motion.div
                key={mod.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
              >
                <Card className="h-full bg-zinc-950/55 border border-zinc-900 hover:border-emerald-500/30 transition-all duration-300 rounded-2xl relative overflow-hidden group">
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <CardHeader className="p-6 pb-3 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-mono font-bold text-emerald-400">
                        MODULE {modLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                        {mod.tag}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5 pt-1">
                      <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
                        Module {mod.number}: {mod.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6 pt-2">
                    <ul className="space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                        >
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
