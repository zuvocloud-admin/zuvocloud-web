"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { EnquiryType, NavLinkItem, SiteConfig } from "@/types/content";

interface TrainingNavbarProps {
  site: SiteConfig["training"];
  links: readonly NavLinkItem[];
  onSelectCta: (type: EnquiryType) => void;
}

export function TrainingNavbar({
  site,
  links,
  onSelectCta,
}: TrainingNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsOpen(false);
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-3 pointer-events-none">
      <nav
        aria-label="Training page navigation"
        className={`mx-auto max-w-7xl w-full rounded-2xl xl:rounded-full px-5 sm:px-6 py-2.5 pointer-events-auto transition-all duration-300 ${
          scrolled || isOpen
            ? "glass-navbar shadow-[0_8px_32px_rgba(0,0,0,0.45)] border border-zinc-800/70"
            : "bg-[#05060a]/55 backdrop-blur-md border border-white/5"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => handleAnchorClick(e, "#top")}
            className="flex items-center gap-2.5 font-sans text-base sm:text-lg font-bold tracking-tight text-white shrink-0"
          >
            <span className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 text-black text-xs font-black">
              {site.brandInitials}
            </span>
            <span className="leading-tight">
              <span className="block text-sm sm:text-base font-extrabold text-white">
                {site.brandTitle}
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-zinc-400 tracking-wide">
                {site.brandShortName}
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors px-2 whitespace-nowrap"
            >
              ZuvoCloud
            </Link>
            <Button
              onClick={() => onSelectCta("Register for FREE Masterclass")}
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-bold text-xs sm:text-sm h-9 px-4 sm:px-5 shadow-lg shadow-emerald-500/15 group cursor-pointer"
            >
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Free Masterclass
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="xl:hidden text-zinc-300 hover:text-white p-1.5 rounded-lg border border-zinc-800/80 bg-zinc-950/60"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="xl:hidden overflow-hidden mt-3 pt-3 border-t border-zinc-800/60 flex flex-col gap-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm font-medium text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900/50 rounded-lg px-3 py-2 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/50 rounded-lg px-3 py-2 transition-colors"
                >
                  Back to ZuvoCloud Home
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-zinc-800/50">
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    onSelectCta("Register for FREE Masterclass");
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-bold h-11 text-sm cursor-pointer"
                >
                  Register for FREE Masterclass
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsOpen(false);
                    onSelectCta("Enquire About Complete Training Program");
                  }}
                  className="w-full rounded-xl border-zinc-700 bg-zinc-900/60 text-zinc-100 hover:bg-zinc-800 h-11 text-sm font-semibold cursor-pointer"
                >
                  Enquire About Full Course
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
