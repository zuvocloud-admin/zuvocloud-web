"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Globe, Award, Sparkles } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GridBackground } from "@/components/GridBackground";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ClientDetail {
  name: string;
  url: string;
  tagline: string;
  metric: string;
  metricLabel: string;
  description: string;
  scope: string[];
  techStack: string[];
  region: string;
}

const clientsList: ClientDetail[] = [
  {
    name: "Digify SEO",
    url: "https://digifyseo.com/",
    region: "Global Marketing",
    tagline: "High-Performance Indexing & Rank Analytics",
    metric: "+140% Sync Speed",
    metricLabel: "Real-time rank updates tracking indexer",
    description: "We partnered with Digify SEO to engineer an analytics dashboard that pulls search engine results pages data, tracks indexing speeds, and profiles competitors. The platform enables SEO managers to visual rankings live with zero delay.",
    scope: [
      "Designed real-time indexing crawlers routing through proxies",
      "Engineered clean database tracking schemas using PostgreSQL",
      "Optimized frontends to render 10,000+ rank data points in charts"
    ],
    techStack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Recharts", "Node.js"],
  },
  {
    name: "Zoom Rentals",
    url: "https://zoomrentals.com/",
    region: "Canada / Vehicle Fleet",
    tagline: "Distributed Car Rental Booking Middleware",
    metric: "-45% Checkout Latency",
    metricLabel: "Reduction in customer reservation transaction times",
    description: "For Zoom Car Rentals Canada, we designed a distributed API booking middleware that synchronizes fleet booking availabilities, coordinates branches across Canada, and processes checkout transactions securely.",
    scope: [
      "Built multi-region read replicas to keep branch offices synchronized",
      "Optimized database locking mechanisms to prevent double booking",
      "Integrated real-time email invoicing and Stripe payment events"
    ],
    techStack: ["Golang", "PostgreSQL", "Redis Cache", "AWS ECS", "Stripe API"],
  },
  {
    name: "Superside",
    url: "https://www.superside.com/",
    region: "Global Design Subscription",
    tagline: "Workspace API Automation & Asset Pipelines",
    metric: "5,000+ Files / Day",
    metricLabel: "Design assets routed and indexed automatically",
    description: "We built automated webhook routing handlers and microservices that link Superside's design subscription dashboards with collaborative client Slack channels, automating asset deliveries and instant task alerts.",
    scope: [
      "Configured high-volume webhook receiver pipelines",
      "Built serverless event handlers processing file transcodings",
      "Programmed Slack chatbot notifications sending rich format previews"
    ],
    techStack: ["Node.js", "Serverless Functions", "Google Cloud Storage", "Slack API"],
  },
];

export default function ClientsPage() {
  return (
    <div className="relative min-h-screen flex flex-col w-full text-zinc-100">
      {/* Animated spot background grid */}
      <GridBackground />

      {/* Floating navigation */}
      <Navbar />

      <main className="flex-1 w-full pt-32 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Breadcrumb / Back button */}
          <div className="mb-10">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-4 py-1 text-xs font-semibold text-emerald-400">
              <Award className="h-3.5 w-3.5" />
              Proven Partnerships
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Our Clients & Customers
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              We collaborate with forward-thinking platforms and digital agencies across the globe to build high-performance software, automate workflows, and design clean system architectures.
            </p>
          </div>

          {/* Grid of clients */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {clientsList.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card className="h-full bg-zinc-950/40 border-zinc-900 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative group overflow-hidden">
                  {/* Decorative background hover highlight */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

                  <CardHeader className="space-y-4 pb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded uppercase tracking-wider">
                        {client.region}
                      </span>
                      <a 
                        href={client.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-zinc-500 hover:text-emerald-400 transition-colors p-1"
                        aria-label={`Visit ${client.name} website`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>

                    <div>
                      <CardTitle className="text-xl font-bold text-white flex items-center gap-2 group-hover:text-emerald-400 transition-colors duration-300">
                        <Globe className="h-5 w-5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                        {client.name}
                      </CardTitle>
                      <p className="text-xs font-semibold text-emerald-400 mt-1">{client.tagline}</p>
                    </div>

                    {/* Metric box */}
                    <div className="bg-zinc-900/30 border border-zinc-900/60 p-4 rounded-xl">
                      <p className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors duration-300 tracking-tight">
                        {client.metric}
                      </p>
                      <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest mt-0.5">
                        {client.metricLabel}
                      </p>
                    </div>

                    <CardDescription className="text-zinc-400 text-xs sm:text-sm leading-relaxed pt-2">
                      {client.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 pb-6 flex-1">
                    {/* Deliverables Scope */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Collaboration Scope</h4>
                      <ul className="space-y-1.5 text-xs text-zinc-500">
                        {client.scope.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-emerald-400 font-semibold">✔</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-4 border-t border-zinc-900/40 flex flex-wrap gap-1.5">
                    {client.techStack.map((tech) => (
                      <span key={tech} className="text-[9px] font-mono font-medium text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800/40">
                        {tech}
                      </span>
                    ))}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass-panel p-8 md:p-12 rounded-3xl border border-zinc-900 bg-zinc-950/20 text-center mt-20 space-y-6 max-w-4xl mx-auto relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500" />
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-zinc-400 text-sm max-w-2xl mx-auto">
              Our engineering team builds secure, fast, and scalable infrastructures tailored to your product needs. Let&apos;s talk about your project scope.
            </p>
            <div className="flex justify-center pt-2">
              <Link href="/#contact">
                <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold px-8 py-5">
                  Connect with an Architect
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
