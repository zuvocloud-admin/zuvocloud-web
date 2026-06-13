"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    },
  };

  const dashboardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring" as const, stiffness: 60, damping: 18, delay: 0.5 }
    },
  };

  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 h-[500px] w-[500px] md:h-[800px] md:w-[800px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.05)_0%,transparent_60%)] blur-[60px]" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading and Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-4 py-1 text-xs font-semibold text-emerald-400">
              <Sparkles className="h-3 w-3" />
              Crafting Digital Excellence
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
          >
            We Architect{" "}
            <span className="text-gradient-emerald">High-Performance</span>{" "}
            Digital Solutions
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-lg text-zinc-400 max-w-2xl"
          >
            Jaipur&apos;s premier software engineering agency. We design and build enterprise SaaS, high-performance APIs, scalable cloud architecture, and custom AI solutions that drive global business growth.
          </motion.p>

          {/* Actions */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <Button
              onClick={() => handleScrollTo("#contact")}
              size="lg"
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold text-base py-6 px-8 group shadow-lg shadow-emerald-500/10"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button
              onClick={() => handleScrollTo("#solutions")}
              variant="outline"
              size="lg"
              className="rounded-full border-zinc-800 bg-zinc-950/30 text-zinc-300 hover:text-white hover:bg-zinc-900/50 hover:border-zinc-700 font-medium py-6 px-8 text-base"
            >
              Explore Solutions
            </Button>
          </motion.div>

          {/* Client Trust indicators */}
          <motion.div 
            variants={itemVariants}
            className="pt-8 border-t border-zinc-900 flex flex-col gap-3"
          >
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
              Trusted by tech innovators at
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-zinc-500 font-bold text-sm">
              <span className="hover:text-zinc-400 transition-colors">Vercel Inc.</span>
              <span className="hover:text-zinc-400 transition-colors">Linear Corp</span>
              <span className="hover:text-zinc-400 transition-colors">Resend Inc</span>
              <span className="hover:text-zinc-400 transition-colors">Stripe</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive Illustration / Dashboard */}
        <motion.div
          variants={dashboardVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 relative"
        >
          {/* Decorative ambient background shape */}
          <div className="absolute inset-0 -m-8 bg-gradient-to-tr from-emerald-500/10 to-indigo-500/10 rounded-3xl blur-2xl -z-10" />

          {/* Dashboard Canvas Mock */}
          <div className="glass-panel rounded-2xl p-6 border border-zinc-800 shadow-2xl relative overflow-hidden">
            {/* Window controls */}
            <div className="flex items-center gap-1.5 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/40" />
              <span className="text-xs font-mono text-zinc-600 ml-4">zuvocloud-monitoring-daemon.sh</span>
            </div>

            {/* Simulated Server Console */}
            <div className="font-mono text-xs text-zinc-400 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                <span className="text-emerald-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Cluster State: ACTIVE
                </span>
                <span className="text-zinc-500">Latency: 12ms</span>
              </div>

              {/* Progress metrics */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-zinc-500 mb-1">
                    <span>Database CPU Load</span>
                    <span className="text-emerald-400">22.4%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "22.4%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-emerald-400 rounded-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-zinc-500 mb-1">
                    <span>API Router Throughput</span>
                    <span className="text-cyan-400">12,840 req/s</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "82%" }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                      className="h-full bg-cyan-400 rounded-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-zinc-500 mb-1">
                    <span>Memory Optimization Rate</span>
                    <span className="text-indigo-400">99.98%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "99%" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="h-full bg-indigo-400 rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Live console logs */}
              <div className="bg-[#030408]/90 rounded-lg p-4 mt-4 text-[11px] text-zinc-500 border border-zinc-900 h-28 overflow-y-auto space-y-1 scrollbar-none">
                <p><span className="text-emerald-500">✔</span> [SYS] Database connection pool initialized.</p>
                <p><span className="text-emerald-500">✔</span> [SYS] CDN nodes synchronization completed (edge-34).</p>
                <p><span className="text-cyan-500">i</span> [API] Health status check: OK (200 OK)</p>
                <p><span className="text-emerald-500">✔</span> [AI] Inference model loaded successfully. Model version v2.1.9</p>
                <p className="text-zinc-600 animate-pulse">&gt; Monitoring incoming events...</p>
              </div>
            </div>

            {/* Little floating component */}
            <motion.div
              animate={{ 
                y: [0, -6, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-8 -right-4 bg-zinc-900 border border-zinc-800 p-3 rounded-xl shadow-xl flex items-center gap-3"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Shield className="h-4 w-4" />
              </div>
              <div className="text-left pr-4">
                <p className="text-xs text-zinc-400 font-bold">SSL / WAF Shield</p>
                <p className="text-[10px] text-emerald-400 font-medium">Fully Guarded</p>
              </div>
            </motion.div>

            {/* Another floating component */}
            <motion.div
              animate={{ 
                y: [0, 6, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-12 -left-6 bg-zinc-900 border border-zinc-800 p-3 rounded-xl shadow-xl flex items-center gap-3"
            >
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <Code className="h-4 w-4" />
              </div>
              <div className="text-left pr-4">
                <p className="text-xs text-zinc-400 font-bold">API Route Optimized</p>
                <p className="text-[10px] text-cyan-400 font-medium">9.2ms execution</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
