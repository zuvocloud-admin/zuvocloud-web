"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Eye, FileText, Mic, Rocket } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { EnquiryType, ProjectsData } from "@/types/content";

interface TrainingProjectsProps {
  projects: ProjectsData;
  onSelectCta: (type: EnquiryType) => void;
}

const projectIcons = {
  "file-text": FileText,
  bot: Bot,
  mic: Mic,
  eye: Eye,
  rocket: Rocket,
} as const;

export function TrainingProjects({
  projects,
  onSelectCta,
}: TrainingProjectsProps) {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#04060a]/45 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            {projects.sectionLabel}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {projects.heading}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            {projects.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.items.map((project, index) => {
            const Icon = projectIcons[project.icon];
            const isFeatured = index === projects.items.length - 1;
            return (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={isFeatured ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <Card
                  className={`h-full rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
                    isFeatured
                      ? "bg-gradient-to-br from-emerald-950/35 via-zinc-950/75 to-cyan-950/25 border-emerald-500/30 hover:border-emerald-400/50"
                      : "bg-zinc-950/55 border-zinc-900 hover:border-cyan-500/30"
                  }`}
                >
                  <CardHeader className="p-6 pb-3 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`h-11 w-11 rounded-xl border flex items-center justify-center ${
                          isFeatured
                            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                            : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md">
                        PROJECT 0{project.number}
                      </span>
                    </div>

                    <CardTitle className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      Project {project.number}: {project.title}
                    </CardTitle>

                    <CardDescription className="text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-6 py-2">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono font-medium text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-2.5 py-1 rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="p-6 pt-4 mt-2 border-t border-zinc-900/80 bg-transparent flex items-center justify-between">
                    <span className="text-xs text-zinc-500">
                      Guided implementation + GitHub source code
                    </span>
                    {isFeatured && (
                      <Button
                        size="sm"
                        onClick={() =>
                          onSelectCta("Enquire About Complete Training Program")
                        }
                        className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs px-4 cursor-pointer hidden sm:inline-flex"
                      >
                        Explore Program
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
