"use client";

import { motion } from "framer-motion";
import { Zap, Layers, RefreshCw, BarChart, ShieldCheck, HeartHandshake } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface PillarItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const pillars: PillarItem[] = [
  {
    title: "Speed & Performance First",
    description: "We optimize every line of code to achieve near-instantaneous load times, perfect Lighthouse metrics, and minimal client payload.",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    title: "Modern & Robust Stack",
    description: "Utilizing Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui, we build robust applications that are maintainable for years.",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    title: "Agile & Client-Centric",
    description: "Enjoy transparent workflow communication with weekly demo updates, git integration reports, and real-time Slack channels.",
    icon: <RefreshCw className="h-5 w-5" />,
  },
  {
    title: "Cloud & Scalability Architecture",
    description: "Designed for scale. We implement stateless application routes, automated read replicas, and fast content delivery networks.",
    icon: <BarChart className="h-5 w-5" />,
  },
  {
    title: "Enterprise Grade Security",
    description: "Security is never an afterthought. We enforce encrypted environment keys, SSL handshakes, and input/output schema sanitizations.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Reliable Support & Monitoring",
    description: "Sleep easy knowing your systems are monitored with automated alerts, crash logging, and access to direct developer support.",
    icon: <HeartHandshake className="h-5 w-5" />,
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 border-t border-zinc-900 bg-[#030408]/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Our DNA</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Engineering Principles that Guide Us
          </h3>
          <p className="text-zinc-400">
            We don&apos;t just write code — we build lasting software assets. Here is how we ensure your software is engineered to win.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="h-full bg-zinc-950/20 border-zinc-900/60 hover:border-emerald-500/20 transition-all duration-300">
                <CardHeader className="space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400">
                    {pillar.icon}
                  </div>
                  <CardTitle className="text-base font-bold text-white">
                    {pillar.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-sm leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
