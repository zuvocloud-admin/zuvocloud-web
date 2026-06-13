"use client";

import { motion } from "framer-motion";
import { Search, Compass, Shield, Rocket } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    step: "01",
    title: "Technical Discovery",
    description: "Deep-dive mapping of business processes, feature milestones, compute resources, and budget limits.",
    details: "We analyze your tech debt and construct a robust roadmap before writing any code.",
    icon: <Search className="h-5 w-5" />,
  },
  {
    step: "02",
    title: "Architecture & Spec",
    description: "Modeling schema structures, drawing AWS layout files, and defining strict GraphQL/REST API contracts.",
    details: "Strict definitions prevent codebase tangles, ensuring modular development paths.",
    icon: <Compass className="h-5 w-5" />,
  },
  {
    step: "03",
    title: "Iterative Development",
    description: "Continuous programming in Next.js/Go, automated pipeline integrations, and weekly staging updates.",
    details: "You receive access to a staging environment to track code status live in real-time.",
    icon: <Shield className="h-5 w-5" />,
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "Validating production bundles, stress-testing API gateways, and configuring Datadog health monitors.",
    details: "Smooth DNS routing handovers followed by ongoing monitoring and direct escalation SLA.",
    icon: <Rocket className="h-5 w-5" />,
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 border-t border-zinc-900 bg-[#04060a]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Our Method</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            From Blueprint to Scaled Production
          </h3>
          <p className="text-zinc-400">
            A meticulous, engineering-focused design and coding workflow that removes surprises and ships applications on time.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-[68px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-emerald-500/10 via-emerald-500/30 to-cyan-500/10 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative z-10 group"
            >
              {/* Step Circle Pin */}
              <div className="flex justify-center mb-6">
                <div className="h-14 w-14 rounded-full bg-zinc-950 border border-zinc-900 group-hover:border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:text-white transition-all duration-300 relative">
                  {step.icon}
                  {/* Floating Number Badge */}
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black group-hover:border-transparent transition-all duration-300">
                    {step.step}
                  </span>
                </div>
              </div>

              {/* Step Card */}
              <Card className="h-full bg-zinc-950/20 border-zinc-900/60 group-hover:border-zinc-800/80 transition-all duration-300 text-center">
                <CardHeader className="space-y-3">
                  <CardTitle className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-xs leading-relaxed">
                    {step.description}
                  </CardDescription>
                  <p className="text-[11px] text-zinc-600 leading-normal pt-2 border-t border-zinc-900/50">
                    {step.details}
                  </p>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
