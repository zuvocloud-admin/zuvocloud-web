"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Info,
  Layers,
  Server,
} from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TrainingDetails } from "@/types/content";

interface TrainingAudienceProps {
  audience: TrainingDetails["audience"];
}

const iconMap = {
  code: Code2,
  server: Server,
  briefcase: Briefcase,
  cloud: Cloud,
  "graduation-cap": GraduationCap,
  layers: Layers,
} as const;

export function TrainingAudience({ audience }: TrainingAudienceProps) {
  return (
    <section
      id="who-should-join"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#04060a]/40 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            {audience.sectionLabel}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {audience.heading}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {audience.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audience.items.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card className="h-full bg-zinc-950/50 border border-zinc-900 hover:border-emerald-500/30 transition-all duration-300 group rounded-2xl p-1">
                  <CardHeader className="space-y-3.5 p-5">
                    <div className="h-11 w-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10 max-w-4xl mx-auto rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
            <Info className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-300">
              {audience.prerequisitesTitle}
            </h3>
            <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
              {audience.prerequisitesText}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
