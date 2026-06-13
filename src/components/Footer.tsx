"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const pathname = usePathname();
  const router = useRouter();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus("success");
      setEmail("");
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id.startsWith("/")) {
      router.push(id);
    } else if (pathname !== "/") {
      router.push("/" + id);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-zinc-900 bg-[#030408] py-16 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4">
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, "#")}
            className="flex items-center gap-2 font-sans text-xl font-bold tracking-tight text-white"
          >
            <div className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400">
              <span className="text-black text-sm font-black">Z</span>
            </div>
            <span>
              Zuvo<span className="text-emerald-400">Cloud</span>
            </span>
          </a>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
            Premium software engineering consultancy based in Jaipur, Rajasthan. Building high-performance SaaS, secure cloud architectures, and AI-driven workflow engines.
          </p>
          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            <a href="https://github.com/zuvocloud" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
            <a href="https://twitter.com/zuvocloud" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            </a>
            <a href="https://linkedin.com/company/zuvocloud" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
          </div>
        </div>

        {/* Links Column 1: Services */}
        <div className="md:col-span-2 space-y-4">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider">Services</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="hover:text-white transition-colors">Cloud Architecture</a></li>
            <li><a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="hover:text-white transition-colors">Enterprise SaaS</a></li>
            <li><a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="hover:text-white transition-colors">High-Performance APIs</a></li>
            <li><a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="hover:text-white transition-colors">AI & LLM Integration</a></li>
          </ul>
        </div>

        {/* Links Column 2: Company */}
        <div className="md:col-span-2 space-y-4">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider">Company</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#about" onClick={(e) => handleScrollTo(e, "#about")} className="hover:text-white transition-colors">About Jaipur HQ</a></li>
            <li><a href="#why-choose-us" onClick={(e) => handleScrollTo(e, "#why-choose-us")} className="hover:text-white transition-colors">Our DNA</a></li>
            <li><a href="#case-studies" onClick={(e) => handleScrollTo(e, "#case-studies")} className="hover:text-white transition-colors">Case Studies</a></li>
            <li><a href="/clients" onClick={(e) => handleScrollTo(e, "/clients")} className="hover:text-white transition-colors">Our Clients</a></li>
            <li><a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="hover:text-white transition-colors">Work with Us</a></li>
          </ul>
        </div>

        {/* Column 3: Newsletter */}
        <div className="md:col-span-4 space-y-4">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider">Newsletter</h5>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Subscribe to our tech brief for system design articles and open-source releases.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="developer@agency.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-zinc-950/60 border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl text-xs py-4"
              />
              <Button
                type="submit"
                className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs px-4"
              >
                Join
              </Button>
            </div>
            {status === "success" && (
              <p className="text-[10px] font-semibold text-emerald-400">Successfully subscribed to tech brief.</p>
            )}
          </form>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 border-t border-zinc-900/60 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600 font-medium">
        <p>© {new Date().getFullYear()} ZuvoCloud. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Engineered with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> in Jaipur, Rajasthan.
        </p>
      </div>
    </footer>
  );
}
