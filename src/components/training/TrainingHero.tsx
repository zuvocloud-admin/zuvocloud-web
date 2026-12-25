"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Mic,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  CompleteProgramConfig,
  EnquiryType,
  HeroConfig,
  MasterclassDetails,
} from "@/types/content";

interface TrainingHeroProps {
  hero: HeroConfig;
  masterclass: MasterclassDetails;
  program: CompleteProgramConfig;
  onSelectCta: (type: EnquiryType) => void;
}

const dayIconMap = {
  terminal: Terminal,
  database: Database,
  bot: Bot,
} as const;

const dayAccentMap = {
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
} as const;

const chipIconMap = {
  video: Video,
  mic: Mic,
  cpu: Cpu,
  layers: Layers,
} as const;

export function TrainingHero({
  hero,
  masterclass,
  program,
  onSelectCta,
}: TrainingHeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 flex items-center overflow-hidden"
    >
      {/* Subtle radial accents */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[12%] left-[18%] h-[420px] w-[420px] md:h-[680px] md:w-[680px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.09)_0%,transparent_65%)] blur-[60px]" />
        <div className="absolute bottom-[5%] right-[10%] h-[360px] w-[360px] md:h-[520px] md:w-[520px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.08)_0%,transparent_65%)] blur-[70px]" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 text-left"
        >
          <div className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 tracking-wide">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              {hero.sectionLabel}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
            {hero.headingStart}{" "}
            <span className="text-gradient-emerald">
              {hero.headingHighlight}
            </span>
          </h1>

          <div className="space-y-3 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            <p>{hero.subheadingPrimary}</p>
            <p className="text-sm sm:text-base text-zinc-400">
              {hero.subheadingSecondary}
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
            {hero.highlights.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-2.5 text-sm font-medium text-zinc-200"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-3">
            <Button
              size="lg"
              onClick={() => onSelectCta("Register for FREE Masterclass")}
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm sm:text-base h-13 px-7 shadow-[0_0_32px_rgba(16,185,129,0.28)] group cursor-pointer"
            >
              {hero.primaryCta}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                onSelectCta("Enquire About Complete Training Program")
              }
              className="rounded-full border-zinc-700 bg-zinc-950/60 text-zinc-100 hover:text-white hover:bg-zinc-900 hover:border-emerald-500/40 font-semibold text-sm sm:text-base h-13 px-7 cursor-pointer"
            >
              {hero.secondaryCta}
            </Button>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            {hero.urgencyNote}
          </p>
        </motion.div>

        {/* Right column: Prominent Free 3-Day Masterclass Offer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-emerald-500/15 via-cyan-500/10 to-violet-500/10 rounded-[2rem] blur-2xl -z-10" />

          <div className="glass-panel rounded-3xl border border-emerald-500/25 p-6 sm:p-7 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-violet-500" />

            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live Online • {masterclass.platform}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 leading-snug">
                  {hero.masterclassOfferTitle}
                </h2>
              </div>
              <span className="shrink-0 rounded-xl bg-emerald-500 text-black font-black text-xs px-3 py-1.5 uppercase tracking-wider shadow-lg shadow-emerald-500/20">
                {hero.masterclassOfferBadge}
              </span>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              {hero.masterclassOfferDescription}
            </p>

            <div className="space-y-3">
              {masterclass.days.map((session) => {
                const Icon = dayIconMap[session.icon];
                return (
                  <div
                    key={session.day}
                    className="flex items-center gap-3.5 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-3.5 hover:border-zinc-700 transition-colors"
                  >
                    <div
                      className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${dayAccentMap[session.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        {session.day}
                      </p>
                      <p className="text-sm font-bold text-white truncate">
                        {session.title}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        {session.shortSubtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-5 border-t border-zinc-800/80">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500 mb-3">
                Full {program.duration} Stack Preview
              </p>
              <div className="flex flex-wrap gap-2">
                {hero.capabilityChips.map((chip) => {
                  const Icon = chipIconMap[chip.icon];
                  return (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      <Icon className="h-3 w-3 text-cyan-400" />
                      {chip.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs">
              <span className="text-zinc-400">
                Complete Program Founding Batch:{" "}
                <strong className="text-white font-bold">{program.fee}</strong>
              </span>
              <a
                href="#masterclass"
                className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                See Schedule →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
