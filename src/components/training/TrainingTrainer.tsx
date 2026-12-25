"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle2, MapPin, Quote, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { TrainerProfile } from "@/types/content";

interface TrainingTrainerProps {
  trainer: TrainerProfile;
}

export function TrainingTrainer({ trainer }: TrainingTrainerProps) {
  return (
    <section
      id="trainer"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#030408]/60 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            {trainer.sectionLabel}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {trainer.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Profile & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="glass-panel border-zinc-800/80 rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500" />

              {trainer.profileImagePath ? (
                <div className="mx-auto relative h-24 w-24 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                  <Image
                    src={trainer.profileImagePath}
                    alt={`${trainer.name} — ${trainer.role}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="mx-auto h-24 w-24 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-400 p-[2px] shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                  <div className="h-full w-full rounded-[14px] bg-[#070a10] flex items-center justify-center">
                    <span className="text-3xl font-black text-gradient-emerald tracking-tight">
                      {trainer.initials}
                    </span>
                  </div>
                </div>
              )}

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-5">
                {trainer.name}
              </h3>
              <p className="text-sm font-semibold text-emerald-400 mt-1.5">
                {trainer.role}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-1 text-xs font-medium text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {trainer.location}
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-zinc-800/80">
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/70 p-3.5">
                  <p className="text-xl font-black text-white">
                    {trainer.experienceYears}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mt-0.5">
                    IT Experience
                  </p>
                </div>
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/70 p-3.5">
                  <p className="text-xl font-black text-emerald-400">
                    {trainer.certifications.length}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mt-0.5">
                    Certifications
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-zinc-950/55 border border-zinc-900 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-cyan-400" />
                <h4 className="text-sm font-bold uppercase tracking-widest text-white">
                  Certifications
                </h4>
              </div>
              <ul className="space-y-3">
                {trainer.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Right: Bio, Expertise & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 sm:p-8 space-y-6">
              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
                {trainer.bio}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  His Expertise Includes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trainer.expertise.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-3 text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed pt-2 border-t border-zinc-900">
                {trainer.appliedWork}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/5 to-transparent p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Quote className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    {trainer.philosophyLabel}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-white mt-1.5 leading-snug">
                    {trainer.philosophy}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
