"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart2, ShieldAlert, Cpu, Users, MessageSquareCode, Truck, GraduationCap, ClipboardPlus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface SolutionItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  techStack: string[];
}

const solutions: SolutionItem[] = [
  {
    id: "zuvocrm",
    title: "ZuvoCRM Platform",
    category: "SaaS Enterprise",
    description: "Custom agency customer relation portal mapping pipelines, sales telemetry, and automated outreach triggers.",
    icon: <Users className="h-5 w-5" />,
    techStack: ["Next.js", "PostgreSQL", "Tailwind", "Resend"],
  },
  {
    id: "finflow",
    title: "FinFlow Analytics",
    category: "Financial Technology",
    description: "High-throughput real-time financial tracking dashboard parsing ledger entries, tax filings, and charts.",
    icon: <BarChart2 className="h-5 w-5" />,
    techStack: ["Go", "React", "ClickHouse", "GraphQL"],
  },
  {
    id: "coreauth",
    title: "CoreAuth IAM Gateway",
    category: "Cybersecurity",
    description: "Enterprise single sign-on (SSO) gateway supporting OAuth2, SAML, biometric access, and audit trails.",
    icon: <ShieldAlert className="h-5 w-5" />,
    techStack: ["Node.js", "Redis", "Docker", "OAuth"],
  },
  {
    id: "nexus-iot",
    title: "Nexus IoT Gateway",
    category: "Industrial IoT",
    description: "Distributed message ingestion hub polling sensors, charting logs, and setting trigger thresholds.",
    icon: <Cpu className="h-5 w-5" />,
    techStack: ["MQTT", "Python", "TimescaleDB", "AWS"],
  },
  {
    id: "omnichat",
    title: "OmniChat AI Agent",
    category: "Artificial Intelligence",
    description: "Context-aware customer support agent embedded into websites, reading knowledge bases and resolving tickets.",
    icon: <MessageSquareCode className="h-5 w-5" />,
    techStack: ["OpenAI", "Pinecone", "Next.js", "FastAPI"],
  },
  {
    id: "medrecord",
    title: "MedRecord Portal",
    category: "Healthcare Technology",
    description: "HIPAA-compliant portal enabling secure doctor-patient telemedicine sessions and electronic records sharing.",
    icon: <ClipboardPlus className="h-5 w-5" />,
    techStack: ["React", "Express", "PostgreSQL", "AWS S3"],
  },
  {
    id: "deliverquick",
    title: "DeliverQuick WMS",
    category: "Logistics & Supply",
    description: "Warehouse logistics engine calculating freight routes, tracking inventory SKU counts, and printing barcodes.",
    icon: <Truck className="h-5 w-5" />,
    techStack: ["Next.js", "Python", "MongoDB", "Docker"],
  },
  {
    id: "edlearn",
    title: "EdLearn LMS",
    category: "Education Technology",
    description: "Scalable virtual learning portal hosting video classrooms, assignments submission, and interactive grading dashboards.",
    icon: <GraduationCap className="h-5 w-5" />,
    techStack: ["React", "Node.js", "PostgreSQL", "AWS CloudFront"],
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="py-24 border-t border-zinc-900 bg-[#030408]/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Our Products</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Custom Software Blueprints
          </h3>
          <p className="text-zinc-400">
            We build and license proprietary solutions that can be customized to launch your SaaS platform or automate company processes in weeks.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="h-full bg-zinc-950/40 border-zinc-900/60 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative group overflow-hidden">
                <CardHeader className="space-y-3 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                      {solution.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                  <CardTitle className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2">
                    <span className="text-zinc-500 group-hover:text-emerald-400 transition-colors duration-300">
                      {solution.icon}
                    </span>
                    {solution.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-xs leading-relaxed">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 pb-4">
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {solution.techStack.map((tech) => (
                      <span key={tech} className="text-[9px] font-mono font-medium text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-900/40">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
