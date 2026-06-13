"use client";

import { motion } from "framer-motion";
import { Trophy, Landmark, BrainCircuit } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  metric: string;
  metricLabel: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  icon: React.ReactNode;
}

const caseStudies: CaseStudy[] = [
  {
    id: "zenith-saas",
    title: "Zenith Monolith to Serverless AWS Migration",
    client: "Zenith Retail Inc.",
    metric: "-70% Latency",
    metricLabel: "Reduced average api response times",
    description: "Re-engineered an outdated legacy monolithic web system into highly available, stateless serverless routes on AWS.",
    problem: "The legacy application suffered from high hosting costs, server crashes during traffic spikes (Black Friday), and average endpoint response times exceeding 850ms.",
    solution: "We separated frontend assets into AWS S3 + CloudFront, built API gateways invoking auto-scaling Node.js Lambda functions, and structured structured Redis-cached database calls in DynamoDB.",
    techStack: ["React", "AWS Lambda", "API Gateway", "DynamoDB", "Redis"],
    icon: <Trophy className="h-6 w-6 text-emerald-400" />,
  },
  {
    id: "fintech-flow",
    title: "FinTech Flow High-Throughput Ledger",
    client: "FinTech Flow Ltd.",
    metric: "10M+ Daily Events",
    metricLabel: "Processed with zero data inconsistency",
    description: "Engineered a double-entry accounting ledger handling heavy subscription billing with strict transactional isolation.",
    problem: "Concurrent balance operations caused account race conditions and transaction mismatches under heavy transaction traffic, leading to database lockups.",
    solution: "We built a specialized Go billing service utilizing distributed locks in Redis and isolated multi-tenant transactions in PostgreSQL using serializable transaction locks.",
    techStack: ["Golang", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    icon: <Landmark className="h-6 w-6 text-cyan-400" />,
  },
  {
    id: "ai-support",
    title: "AI Support Chat Bot Integration",
    client: "Global Logistics Corp",
    metric: "60% Automation",
    metricLabel: "Support tickets resolved without human agents",
    description: "Integrated OpenAI's GPT models, prompt orchestrations, and local vector search to auto-answer customer shipping tickets.",
    problem: "Support staff spent 75% of workdays answering routine package queries, driving up operational overhead and increasing customer support delay wait times.",
    solution: "Built a Retrieval-Augmented Generation (RAG) agent that matches incoming user tickets against local vector embeddings in pgvector, resolving common queries instantly.",
    techStack: ["OpenAI API", "pgvector", "Next.js", "FastAPI", "LangChain"],
    icon: <BrainCircuit className="h-6 w-6 text-violet-400" />,
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 border-t border-zinc-900 bg-[#04060a]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Case Studies</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Real Impact, Proven Results
          </h3>
          <p className="text-zinc-400">
            Explore how we partnered with global companies to build secure, low-latency, and high-conversion software solutions.
          </p>
        </div>

        {/* List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-zinc-950/40 border-zinc-900 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative group overflow-hidden">
                {/* Accent glow corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-300" />
                
                <CardHeader className="space-y-4 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      {study.icon}
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{study.client}</p>
                      <CardTitle className="text-base font-bold text-white mt-0.5 leading-snug">
                        {study.title}
                      </CardTitle>
                    </div>
                  </div>

                  {/* Highlight Metric */}
                  <div className="py-6 border-y border-zinc-900/60 my-2">
                    <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 tracking-tight">
                      {study.metric}
                    </p>
                    <p className="text-xs text-zinc-500 font-medium mt-1 uppercase tracking-wider">
                      {study.metricLabel}
                    </p>
                  </div>

                  <CardDescription className="text-zinc-400 text-sm leading-relaxed">
                    {study.description}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="pt-4 border-t border-zinc-900/40">
                  <Dialog>
                    <DialogTrigger
                      render={
                        <Button
                          variant="outline"
                          className="w-full rounded-xl border-zinc-800 hover:border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-white transition-all text-xs font-semibold py-5"
                        >
                          Read Deep Dive
                        </Button>
                      }
                    />
                    
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-xl rounded-2xl max-h-[85vh] overflow-y-auto">
                      <DialogHeader className="space-y-2">
                        <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{study.client}</p>
                        <DialogTitle className="text-xl font-extrabold">{study.title}</DialogTitle>
                        <DialogDescription className="text-zinc-400 text-sm">
                          Case Study & Technical Implementation Details
                        </DialogDescription>
                      </DialogHeader>

                      {/* Stat summary */}
                      <div className="bg-zinc-900/40 border border-zinc-900 p-4 rounded-xl flex items-center justify-between my-4">
                        <div>
                          <p className="text-2xl font-black text-emerald-400">{study.metric}</p>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{study.metricLabel}</p>
                        </div>
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {study.techStack.map((tech) => (
                            <span key={tech} className="text-[9px] font-mono bg-zinc-950 px-2 py-0.5 rounded text-zinc-400 border border-zinc-800/30">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="space-y-4 mt-2">
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">The Challenge</h4>
                          <p className="text-sm text-zinc-400 leading-relaxed">{study.problem}</p>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Our Engineering Solution</h4>
                          <p className="text-sm text-zinc-400 leading-relaxed">{study.solution}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
