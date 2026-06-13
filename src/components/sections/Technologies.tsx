"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TechLogo } from "@/components/TechLogo";

interface TechItem {
  name: string;
  logoKey: string;
  category: "frontend" | "backend" | "ai" | "cloud" | "database";
  level: string;
}

const techItems: TechItem[] = [
  // Frontend
  { name: "React", logoKey: "react", category: "frontend", level: "Core Library" },
  { name: "Next.js", logoKey: "nextjs", category: "frontend", level: "Core Framework" },
  { name: "Tailwind CSS", logoKey: "tailwind", category: "frontend", level: "Design System" },
  { name: "TypeScript", logoKey: "typescript", category: "frontend", level: "Strict Typing" },
  // Backend
  { name: "Node.js", logoKey: "nodejs", category: "backend", level: "Runtime Environment" },
  { name: "GraphQL", logoKey: "graphql", category: "backend", level: "Data Query API" },
  { name: "FastAPI", logoKey: "default", category: "backend", level: "Microservices" },
  { name: "Golang", logoKey: "default", category: "backend", level: "High Performance APIs" },
  // AI/ML
  { name: "OpenAI API", logoKey: "openai", category: "ai", level: "LLM & Fine-Tuning" },
  { name: "Pinecone", logoKey: "default", category: "ai", level: "Vector DB" },
  { name: "Hugging Face", logoKey: "default", category: "ai", level: "Transformers" },
  { name: "LangChain", logoKey: "default", category: "ai", level: "Agent Orchestration" },
  // Cloud & DevOps
  { name: "Amazon Web Services", logoKey: "aws", category: "cloud", level: "Cloud Platform" },
  { name: "Docker", logoKey: "docker", category: "cloud", level: "Containerization" },
  { name: "Terraform", logoKey: "default", category: "cloud", level: "Infrastructure as Code" },
  { name: "GitHub Actions", logoKey: "default", category: "cloud", level: "Automated CI/CD" },
  // Databases
  { name: "PostgreSQL", logoKey: "postgresql", category: "database", level: "Relational Storage" },
  { name: "Redis", logoKey: "default", category: "database", level: "In-Memory Caching" },
  { name: "MongoDB", logoKey: "default", category: "database", level: "Document Storage" },
  { name: "Prisma", logoKey: "default", category: "database", level: "Type-Safe ORM" },
];

const categories = [
  { id: "all", label: "All Technologies" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI & ML" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "database", label: "Databases" },
];

export function Technologies() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredTech = techItems.filter(
    (item) => activeTab === "all" || item.category === activeTab
  );

  return (
    <section id="technologies" className="py-24 border-t border-zinc-900 bg-[#04060a]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Our Stack</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            We Build on Modern Foundations
          </h3>
          <p className="text-zinc-400">
            We use reliable, state-of-the-art frameworks and services that align with startup scale and enterprise robustness.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                activeTab === category.id
                  ? "text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {activeTab === category.id && (
                <motion.div
                  layoutId="active-tech-tab"
                  className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => (
              <motion.div
                layout
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-panel hover:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-900 flex flex-col items-center justify-center text-center gap-4 group hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300">
                  <TechLogo name={tech.logoKey} className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm tracking-tight">{tech.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-medium mt-1 uppercase tracking-wider">{tech.level}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
