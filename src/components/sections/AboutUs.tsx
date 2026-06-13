"use client";

import { motion } from "framer-motion";
import { Compass, GraduationCap, MapPin, Target } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function AboutUs() {
  return (
    <section id="about" className="py-24 border-t border-zinc-900 bg-[#030408]/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Narrative Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-4 py-1 text-xs font-semibold text-emerald-400">
              <MapPin className="h-3 w-3 animate-pulse" />
              Based in Jaipur, India
            </span>

            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Jaipur Roots, Global Standards
            </h3>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              ZuvoCloud was founded in Jaipur, Rajasthan, with a clear mission: to bring world-class software engineering and cloud architecture directly to scaling startups and enterprises. We combine the local values of dedication, detailed craftsmanship, and hospitality with deep technical expertise in modern technology stacks.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Whether you need to design a high-volume financial transaction broker, migrate a legacy server system to serverless architecture, or embed LLMs into complex workflows, our engineers build solutions that scale with your growth.
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-900">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">30+</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Platforms Shipped</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">5+</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Countries Served</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">9ms</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Avg API Latency</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Values Cards */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="bg-zinc-950/40 border-zinc-900 hover:border-emerald-500/20 transition-all duration-300">
              <CardHeader className="flex flex-row gap-4 items-start pb-4">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-white">Our Mission</CardTitle>
                  <CardDescription className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                    To eliminate accidental tech complexity. We deliver clean code bases and sound designs that allow product managers to iterate fast and safely.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-950/40 border-zinc-900 hover:border-emerald-500/20 transition-all duration-300">
              <CardHeader className="flex flex-row gap-4 items-start pb-4">
                <div className="h-10 w-10 rounded-lg bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-white">Code Quality Pledge</CardTitle>
                  <CardDescription className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                    No placeholders. No cut corners. Every module is written using strict typing, unit tests, and performance profiles, ensuring high developer velocity.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-950/40 border-zinc-900 hover:border-emerald-500/20 transition-all duration-300">
              <CardHeader className="flex flex-row gap-4 items-start pb-4">
                <div className="h-10 w-10 rounded-lg bg-violet-500/5 border border-violet-500/10 flex items-center justify-center text-violet-400 shrink-0">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-white">Continuous Innovation</CardTitle>
                  <CardDescription className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                    We keep up with modern engineering frameworks so you don&apos;t have to. You receive the speed and performance of state-of-the-art frameworks.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
