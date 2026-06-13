"use client";

import React from "react";
import { motion } from "framer-motion";
import { Server, Layout, Cpu, Database, ShieldAlert, GitBranch, Terminal, Blocks, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  gradient: string;
}

const servicesData: ServiceItem[] = [
  {
    id: "cloud-engineering",
    title: "Cloud Architecture & Migration",
    description: "Designing highly available, secure, and auto-scaling cloud deployments on AWS and Google Cloud Platform.",
    icon: <Server className="h-6 w-6" />,
    gradient: "from-emerald-500/20 to-cyan-500/10",
    details: [
      "Multi-region, highly available infrastructure setup (Infrastructure as Code via Terraform)",
      "Serverless architecture migration (AWS Lambda, Google Cloud Run)",
      "Cost optimization audits (reducing average billings by 30-40%)",
      "Containerization strategies (Docker, ECS, Kubernetes)"
    ]
  },
  {
    id: "enterprise-saas",
    title: "Custom Enterprise SaaS",
    description: "Building production-ready, multi-tenant SaaS products with robust subscription models and access controls.",
    icon: <Blocks className="h-6 w-6" />,
    gradient: "from-violet-500/20 to-pink-500/10",
    details: [
      "Multi-tenant database isolation strategies (Row-level security or schema separation)",
      "Subscription flow billing integration (Stripe, Lemon Squeezy)",
      "Flexible role-based access control (RBAC)",
      "Real-time event logging and audit trails"
    ]
  },
  {
    id: "api-development",
    title: "High-Performance APIs",
    description: "Engineering blazing fast REST, GraphQL, and gRPC endpoints designed for raw speed and infinite scale.",
    icon: <Terminal className="h-6 w-6" />,
    gradient: "from-amber-500/20 to-orange-500/10",
    details: [
      "Ultra-low latency Node.js, Go, or Python microservices",
      "Robust caching strategies utilizing Redis and Memcached",
      "Comprehensive API documentation (Swagger, OpenAPI, GraphiQL)",
      "Rate limiting, telemetry, and request tracing"
    ]
  },
  {
    id: "ai-integration",
    title: "AI & Machine Learning",
    description: "Integrating LLMs, custom vector embeddings, semantic search, and intelligent AI agents into workflows.",
    icon: <Cpu className="h-6 w-6" />,
    gradient: "from-blue-500/20 to-indigo-500/10",
    details: [
      "Custom GPT & OpenAI models fine-tuning and API integration",
      "Retrieval-Augmented Generation (RAG) with vector databases (Pinecone, pgvector)",
      "Semantic similarity search tools and conversational AI assistants",
      "Automated prompt-engineering pipelines and testing"
    ]
  },
  {
    id: "modern-frontends",
    title: "Modern Web Frontends",
    description: "Responsive, SEO-optimized frontends built using Next.js 15, React 19, TypeScript, and Tailwind CSS.",
    icon: <Layout className="h-6 w-6" />,
    gradient: "from-cyan-500/20 to-blue-500/10",
    details: [
      "Server-side rendering (SSR) and Static Site Generation (SSG) for instant page load times",
      "Advanced fluid UI animations via Framer Motion",
      "Rigorous mobile-first responsive design testing",
      "Perfect score lighthouse performance configurations"
    ]
  },
  {
    id: "devops",
    title: "DevOps & CI/CD Pipelines",
    description: "Automating testing, compilation, deployment, and performance monitoring for stable shipping.",
    icon: <GitBranch className="h-6 w-6" />,
    gradient: "from-red-500/20 to-purple-500/10",
    details: [
      "Automated CI/CD pipelines (GitHub Actions, GitLab CI)",
      "Zero-downtime deployment setups (Blue-Green or Canary releases)",
      "Centralized system logging and health alerts (Datadog, Prometheus, Grafana)",
      "Infrastructure security compliance hardening"
    ]
  },
  {
    id: "database-engineering",
    title: "Database Architecture",
    description: "Designing reliable SQL/NoSQL databases, writing optimized queries, and tuning configurations.",
    icon: <Database className="h-6 w-6" />,
    gradient: "from-teal-500/20 to-emerald-500/10",
    details: [
      "Advanced PostgreSQL, MySQL, and MongoDB architecture",
      "Query profiling, indexing optimization, and query execution planning",
      "High-scale replication, read-replicas, and sharding strategies",
      "Automated backup procedures and point-in-time recovery configurations"
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & WAF",
    description: "Protecting public endpoints against DDoS, cross-site scripting, and OWASP top-10 security threats.",
    icon: <ShieldAlert className="h-6 w-6" />,
    gradient: "from-rose-500/20 to-red-500/10",
    details: [
      "Web Application Firewall (WAF) deployment (Cloudflare, AWS WAF)",
      "Security headers configuration and penetration testing",
      "Compliance readiness checks (SOC2, GDPR, HIPAA patterns)",
      "Encryption at rest and in transit policy enforcement"
    ]
  }
];

export function Services() {

  // Dynamic cursor spotlight tracker
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="services" className="py-24 border-t border-zinc-900 bg-[#04060a]/30 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Core Capabilities</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Engineering Services Built for Scalability
          </h3>
          <p className="text-zinc-400">
            We deliver premium full-cycle engineering, from clean architecture design to robust deployment, ensuring performance and stability.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <Card
                className="glow-card h-full bg-zinc-950/40 border-zinc-900/80 flex flex-col justify-between overflow-hidden relative cursor-default group"
                onMouseMove={handleMouseMove}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10`} />
                
                <CardHeader className="space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-emerald-400 group-hover:text-white group-hover:border-emerald-500/30 transition-all duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="pt-4 border-t border-zinc-900/40">
                  <Dialog>
                    <DialogTrigger
                      render={
                        <Button
                          variant="link"
                          className="p-0 text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 group/btn"
                        >
                          Learn More
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      }
                    />
                    
                    {/* Interactive Modal */}
                    <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-lg rounded-2xl">
                      <DialogHeader className="space-y-3">
                        <DialogTitle className="text-xl font-bold flex items-center gap-3">
                          <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                            {service.icon}
                          </span>
                          {service.title}
                        </DialogTitle>
                        <DialogDescription className="text-zinc-400 leading-relaxed">
                          {service.description}
                        </DialogDescription>
                      </DialogHeader>

                      <div className="mt-4 space-y-4">
                        <h4 className="text-sm font-bold text-zinc-300 uppercase tracking-widest">Detailed Deliverables</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                          {service.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-400 font-bold">✔</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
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
