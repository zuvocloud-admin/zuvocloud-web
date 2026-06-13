"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote: "ZuvoCloud completely overhauled our cloud database and APIs. Our hosting costs dropped by 45%, and the application feels incredibly responsive now. Working with their developers was seamless.",
    author: "Alexander Wright",
    role: "VP of Infrastructure",
    company: "Zenith Retail",
    rating: 5,
  },
  {
    quote: "The billing system built by ZuvoCloud handles our massive user activity without breaking a sweat. Their expertise in double-entry bookkeeping, Go programming, and SQL locking was clear.",
    author: "Sarah Jenkins",
    role: "Co-Founder & CTO",
    company: "FinTech Flow",
    rating: 5,
  },
  {
    quote: "Integrating their conversational AI assistant saved our support team hundreds of hours. Customers are getting accurate package answers instantly. Highest recommendation.",
    author: "David Vance",
    role: "Director of Product",
    company: "Global Logistics Corp",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 border-t border-zinc-900 bg-[#030408]/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Reviews</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Loved by Scaling Product Teams
          </h3>
          <p className="text-zinc-400">
            Hear directly from the engineering managers and startup founders who chose ZuvoCloud to build their product cores.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full bg-zinc-950/20 border-zinc-900/60 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300">
                <CardHeader className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
                    ))}
                  </div>
                  <CardContent className="p-0 text-sm text-zinc-300 italic leading-relaxed">
                    &quot;{test.quote}&quot;
                  </CardContent>
                </CardHeader>
                <div className="px-6 pb-6 pt-4 border-t border-zinc-900/40 mt-auto">
                  <h4 className="text-sm font-bold text-white">{test.author}</h4>
                  <p className="text-xs text-zinc-500 font-medium mt-0.5">
                    {test.role}, <span className="text-zinc-400">{test.company}</span>
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
