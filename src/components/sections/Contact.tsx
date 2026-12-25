"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "saas",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmationNote, setConfirmationNote] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setConfirmationNote(
          data.confirmationSent === false && data.message ? data.message : ""
        );
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit request.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error, please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-900 bg-[#04060a]/30 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Connect</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Let&apos;s Build Something Exceptional
          </h3>
          <p className="text-zinc-400">
            Have a project in mind or need technical guidance? Fill out the form below, and our engineering team will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white">Contact Information</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Connect with our Jaipur HQ for project inquiries, technical advisory consultations, or to join our core development crew.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 text-zinc-300">
                  <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Email Us</p>
                    <a href="mailto:hello@zuvocloud.com" className="text-sm font-semibold hover:text-white transition-colors">
                      jitendra@zuvocloud.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-zinc-300">
                  <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Call Us</p>
                    <a href="tel:+911414444444" className="text-sm font-semibold hover:text-white transition-colors">
                      +91 (141) 444-4444
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-zinc-300">
                  <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Our HQ</p>
                    <p className="text-sm font-semibold leading-relaxed">
                      Capital Highstreet Mall, Apparel Park,<br />
                      Mahal Road, Jagatpura,<br />
                      Jaipur, Rajasthan, 302017 India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote badge */}
            <div className="glass-panel p-6 rounded-2xl border border-zinc-900 bg-zinc-950/20">
              <p className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-2">Quote of the Day</p>
              <p className="text-sm text-zinc-400 italic">
                &quot;Simple systems are easier to build, easier to verify, and far easier to scale.&quot;
              </p>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Card className="bg-zinc-950/40 border-zinc-900 p-6 md:p-8 rounded-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  // Success State
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Inquiry Received Successfully!</h4>
                    <p className="text-zinc-400 text-sm max-w-md leading-relaxed">
                      Thank you for connecting with ZuvoCloud. A principal software engineer has been assigned to review your spec requirements and will contact you via email shortly.
                    </p>
                    {confirmationNote && (
                      <p className="text-amber-400 text-xs max-w-md leading-relaxed">
                        {confirmationNote}
                      </p>
                    )}
                    <Button
                      onClick={() => {
                        setFormData({ name: "", email: "", company: "", projectType: "saas", message: "" });
                        setConfirmationNote("");
                        setStatus("idle");
                      }}
                      className="rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-850 font-medium px-6 py-5 mt-4"
                    >
                      Submit Another Request
                    </Button>
                  </motion.div>
                ) : (
                  // Form State
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="name">
                          Full Name <span className="text-emerald-400">*</span>
                        </label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Jane Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-zinc-950/60 border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl py-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="email">
                          Email Address <span className="text-emerald-400">*</span>
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="jane@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="bg-zinc-950/60 border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl py-5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="company">
                          Company Name
                        </label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Acme Corp"
                          value={formData.company}
                          onChange={handleChange}
                          className="bg-zinc-950/60 border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl py-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="projectType">
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full bg-zinc-950/60 border border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl px-3 h-10 text-sm focus:outline-none"
                        >
                          <option value="saas">Custom SaaS Application</option>
                          <option value="cloud">Cloud Architecture & Infra</option>
                          <option value="ai">AI/ML Models & Agents</option>
                          <option value="api">High-Performance APIs</option>
                          <option value="consulting">Technical Consultation</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="message">
                        Project Brief <span className="text-emerald-400">*</span>
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about the project goals, tech stack preferences, and timeline requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="bg-zinc-950/60 border-zinc-900 focus:border-emerald-500/30 text-white rounded-xl"
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-xs font-semibold text-rose-500">{errorMessage}</p>
                    )}

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-bold text-sm py-6 group shadow-lg shadow-emerald-500/10"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
