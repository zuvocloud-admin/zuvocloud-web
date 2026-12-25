"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import type { NavigationConfig, SiteConfig } from "@/types/content";

interface TrainingFooterProps {
  site: SiteConfig["training"];
  navigation: Pick<
    NavigationConfig["training"],
    "footerProgramLinks" | "footerInfoLinks"
  >;
}

export function TrainingFooter({ site, navigation }: TrainingFooterProps) {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const router = useRouter();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    if (pathname !== "/training") {
      router.push(`/training${href}`);
      return;
    }
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-zinc-900 bg-[#030408] py-14 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 text-black text-xs font-black">
              {site.brandInitials}
            </span>
            <div>
              <p className="text-base font-extrabold text-white leading-tight">
                {site.brandTitle}
              </p>
              <p className="text-xs text-emerald-400 font-medium">
                {site.brandSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 text-sm">
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-white transition-colors"
              >
                {site.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
              <a
                href={`tel:${site.phoneHref}`}
                className="hover:text-white transition-colors"
              >
                {site.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>{site.location}</span>
            </p>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            Program
          </h2>
          <ul className="space-y-2.5 text-sm">
            {navigation.footerProgramLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            Information
          </h2>
          <ul className="space-y-2.5 text-sm">
            {navigation.footerInfoLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`hover:text-white transition-colors ${
                    link.href === "/" ? "text-zinc-500" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900/70 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
        <p>
          Copyright © {currentYear} {site.copyrightHolder}. All Rights Reserved.
        </p>
        <p>{site.brandSubtitle}</p>
      </div>
    </footer>
  );
}
