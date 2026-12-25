"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type {
  EnquiryType,
  RegistrationOptions,
  SiteConfig,
} from "@/types/content";

interface TrainingRegistrationFormProps {
  site: SiteConfig["training"];
  options: RegistrationOptions;
  selectedEnquiryType: EnquiryType;
  onEnquiryTypeChange: (type: EnquiryType) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  currentStatus: string;
  yearsOfExperience: string;
  programmingLanguage: string;
  learningInterests: string[];
  additionalQuestions: string;
  consentGiven: boolean;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<keyof FormState | "enquiryType", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_CHARS = /^[+\d][\d\s\-()]{6,22}$/;

const selectClassName =
  "w-full h-11 rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 text-sm text-white focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-colors";

const inputClassName =
  "h-11 rounded-xl border-zinc-800 bg-zinc-950/80 text-white placeholder:text-zinc-500 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20";

export function TrainingRegistrationForm({
  site,
  options,
  selectedEnquiryType,
  onEnquiryTypeChange,
}: TrainingRegistrationFormProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    currentStatus: "",
    yearsOfExperience: "",
    programmingLanguage: "",
    learningInterests: [],
    additionalQuestions: "",
    consentGiven: false,
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [confirmationSent, setConfirmationSent] = useState<boolean | null>(null);
  // Synchronous ref guard prevents rapid double-clicks from dispatching duplicate emails
  const submittingRef = useRef(false);

  const clearFieldError = (field: keyof FormState | "enquiryType") => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.learningInterests.includes(interest);
      return {
        ...prev,
        learningInterests: exists
          ? prev.learningInterests.filter((item) => item !== interest)
          : [...prev.learningInterests, interest],
      };
    });
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const { minPhoneDigits, maxPhoneDigits } = options.limits;

    if (!formData.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }

    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(emailTrimmed)) {
      errors.email = "Please enter a valid email address.";
    }

    const phoneTrimmed = formData.phone.trim();
    const digitsOnly = phoneTrimmed.replace(/\D/g, "");
    if (!phoneTrimmed) {
      errors.phone = "Please enter your WhatsApp or mobile number.";
    } else if (
      !PHONE_ALLOWED_CHARS.test(phoneTrimmed) ||
      digitsOnly.length < minPhoneDigits ||
      digitsOnly.length > maxPhoneDigits
    ) {
      errors.phone = `Enter a valid mobile number (${minPhoneDigits}–${maxPhoneDigits} digits, e.g. ${site.phone}).`;
    }

    if (!formData.currentStatus) {
      errors.currentStatus = "Please select your current status.";
    }

    if (!selectedEnquiryType) {
      errors.enquiryType = "Please select an enquiry type.";
    }

    if (!formData.consentGiven) {
      errors.consentGiven =
        "Please accept the consent checkbox so we can share session details.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setServerMessage("");
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields and try again.");
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/api/training-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          currentStatus: formData.currentStatus,
          yearsOfExperience: formData.yearsOfExperience,
          programmingLanguage: formData.programmingLanguage,
          learningInterests: formData.learningInterests,
          enquiryType: selectedEnquiryType,
          additionalQuestions: formData.additionalQuestions.trim(),
          consentGiven: formData.consentGiven,
          website: formData.website,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("success");
        setConfirmationSent(data.confirmationSent === true);
        setServerMessage(
          data.message || "Your submission has been received successfully."
        );
      } else {
        setStatus("error");
        setServerMessage(
          data?.message ||
            "We could not complete your registration. Please try again or contact us directly."
        );
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting your request. Please check your connection and try again."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      currentStatus: "",
      yearsOfExperience: "",
      programmingLanguage: "",
      learningInterests: [],
      additionalQuestions: "",
      consentGiven: false,
      website: "",
    });
    setFieldErrors({});
    setServerMessage("");
    setConfirmationSent(null);
    setStatus("idle");
  };

  return (
    <section
      id="register"
      className="py-20 sm:py-24 border-t border-zinc-900 bg-[#04060a]/65 scroll-mt-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
            Registration &amp; Enquiry
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {options.heading}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {options.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Contact */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-300 font-bold text-sm">
                <ShieldCheck className="h-5 w-5" />
                What Happens Next?
              </div>
              <ol className="space-y-3 text-sm text-zinc-300 list-decimal list-inside">
                <li>Submit your details using the registration form.</li>
                <li>Our team is notified immediately via email.</li>
                <li>
                  You receive a confirmation email and follow-up via email, phone,
                  or WhatsApp with schedule &amp; joining details.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/60 p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                Direct Contact
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3.5 text-zinc-300 hover:text-white transition-colors group"
                >
                  <span className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0 group-hover:border-emerald-500/40">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Email
                    </span>
                    <span className="block text-sm font-semibold truncate">
                      {site.email}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-3.5 text-zinc-300 hover:text-white transition-colors group"
                >
                  <span className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0 group-hover:border-emerald-500/40">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Phone / WhatsApp
                    </span>
                    <span className="block text-sm font-semibold">{site.phone}</span>
                  </span>
                </a>

                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-zinc-300 hover:text-emerald-300 transition-colors group"
                >
                  <span className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0 group-hover:border-emerald-500/40">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Quick Chat
                    </span>
                    <span className="block text-sm font-semibold">
                      Message on WhatsApp
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-3.5 text-zinc-300">
                  <span className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Location
                    </span>
                    <span className="block text-sm font-semibold">
                      {site.location}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8"
          >
            <Card className="glass-panel border-zinc-800/80 rounded-3xl p-6 sm:p-8 lg:p-9 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-violet-500" />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="py-12 flex flex-col items-center text-center gap-4"
                    role="status"
                    aria-live="polite"
                  >
                    <div
                      className={`h-16 w-16 rounded-full flex items-center justify-center border ${
                        confirmationSent === false
                          ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                          : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                      }`}
                    >
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">
                      {selectedEnquiryType === "Register for FREE Masterclass"
                        ? "Seat Request Received!"
                        : "Enquiry Received!"}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-300 max-w-lg leading-relaxed">
                      {serverMessage}
                    </p>
                    {confirmationSent === false && (
                      <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2.5 max-w-lg">
                        Our team has received your submission, so please do not
                        submit again. If you need immediate details, contact{" "}
                        {site.email} or {site.phone}.
                      </p>
                    )}
                    <Button
                      type="button"
                      onClick={resetForm}
                      variant="outline"
                      className="mt-4 rounded-full border-zinc-700 text-zinc-200 hover:bg-zinc-900 px-6 h-11 cursor-pointer"
                    >
                      Submit Another Response
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="reg-website">Website</label>
                      <input
                        id="reg-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            website: e.target.value,
                          }))
                        }
                      />
                    </div>

                    {/* Enquiry Type */}
                    <div className="space-y-2.5">
                      <label
                        htmlFor="enquiryType"
                        className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                      >
                        Enquiry Type <span className="text-emerald-400">*</span>
                      </label>
                      <div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                        role="radiogroup"
                        aria-label="Enquiry Type"
                      >
                        {options.enquiryTypes.map((type) => {
                          const active = selectedEnquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => {
                                onEnquiryTypeChange(type);
                                clearFieldError("enquiryType");
                              }}
                              className={`text-left rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                                active
                                  ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/30"
                                  : "border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-zinc-700"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                      <select
                        id="enquiryType"
                        name="enquiryType"
                        value={selectedEnquiryType}
                        onChange={(e) => {
                          onEnquiryTypeChange(e.target.value as EnquiryType);
                          clearFieldError("enquiryType");
                        }}
                        className="sr-only"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        {options.enquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.enquiryType && (
                        <p className="text-xs text-rose-400">
                          {fieldErrors.enquiryType}
                        </p>
                      )}
                    </div>

                    {/* Full Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label
                          htmlFor="fullName"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          Full Name <span className="text-emerald-400">*</span>
                        </label>
                        <Input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            clearFieldError("fullName");
                          }}
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          aria-describedby={
                            fieldErrors.fullName ? "err-fullName" : undefined
                          }
                          className={inputClassName}
                          required
                        />
                        {fieldErrors.fullName && (
                          <p id="err-fullName" className="text-xs text-rose-400">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          Email Address <span className="text-emerald-400">*</span>
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            clearFieldError("email");
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email ? "err-email" : undefined
                          }
                          className={inputClassName}
                          required
                        />
                        {fieldErrors.email && (
                          <p id="err-email" className="text-xs text-rose-400">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Phone & Current Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          WhatsApp / Mobile Number{" "}
                          <span className="text-emerald-400">*</span>
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder={site.phone}
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }));
                            clearFieldError("phone");
                          }}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={
                            fieldErrors.phone ? "err-phone" : undefined
                          }
                          className={inputClassName}
                          required
                        />
                        {fieldErrors.phone && (
                          <p id="err-phone" className="text-xs text-rose-400">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="currentStatus"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          Current Status <span className="text-emerald-400">*</span>
                        </label>
                        <select
                          id="currentStatus"
                          name="currentStatus"
                          value={formData.currentStatus}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              currentStatus: e.target.value,
                            }));
                            clearFieldError("currentStatus");
                          }}
                          aria-invalid={Boolean(fieldErrors.currentStatus)}
                          aria-describedby={
                            fieldErrors.currentStatus
                              ? "err-currentStatus"
                              : undefined
                          }
                          className={selectClassName}
                          required
                        >
                          <option value="">Select your current status</option>
                          {options.currentStatusOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.currentStatus && (
                          <p
                            id="err-currentStatus"
                            className="text-xs text-rose-400"
                          >
                            {fieldErrors.currentStatus}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Years of Experience & Primary Language */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label
                          htmlFor="yearsOfExperience"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          Years of Experience{" "}
                          <span className="text-zinc-500 font-normal normal-case">
                            (Optional)
                          </span>
                        </label>
                        <select
                          id="yearsOfExperience"
                          name="yearsOfExperience"
                          value={formData.yearsOfExperience}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              yearsOfExperience: e.target.value,
                            }))
                          }
                          className={selectClassName}
                        >
                          <option value="">Select experience level</option>
                          {options.experienceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="programmingLanguage"
                          className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                        >
                          Primary Programming Language{" "}
                          <span className="text-zinc-500 font-normal normal-case">
                            (Optional)
                          </span>
                        </label>
                        <select
                          id="programmingLanguage"
                          name="programmingLanguage"
                          value={formData.programmingLanguage}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              programmingLanguage: e.target.value,
                            }))
                          }
                          className={selectClassName}
                        >
                          <option value="">Select primary language</option>
                          {options.programmingLanguageOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Learning Interests */}
                    <fieldset className="space-y-2.5">
                      <legend className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                        What are you interested in learning?{" "}
                        <span className="text-zinc-500 font-normal normal-case">
                          (Optional)
                        </span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {options.learningInterestOptions.map((topic) => {
                          const checked =
                            formData.learningInterests.includes(topic);
                          return (
                            <label
                              key={topic}
                              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                                checked
                                  ? "border-cyan-500/60 bg-cyan-500/10 text-cyan-200"
                                  : "border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleInterest(topic)}
                                className="h-4 w-4 rounded border-zinc-600 bg-zinc-900 accent-emerald-500 shrink-0"
                              />
                              <span>{topic}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Additional Questions */}
                    <div className="space-y-2">
                      <label
                        htmlFor="additionalQuestions"
                        className="text-xs font-bold uppercase tracking-wider text-zinc-300"
                      >
                        Additional Questions{" "}
                        <span className="text-zinc-500 font-normal normal-case">
                          (Optional)
                        </span>
                      </label>
                      <Textarea
                        id="additionalQuestions"
                        name="additionalQuestions"
                        rows={4}
                        placeholder="Share any questions about the masterclass, syllabus, schedule, or batch details..."
                        value={formData.additionalQuestions}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            additionalQuestions: e.target.value,
                          }))
                        }
                        className="rounded-xl border-zinc-800 bg-zinc-950/80 text-white placeholder:text-zinc-500 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/20"
                      />
                    </div>

                    {/* Consent */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="consentGiven"
                        className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed cursor-pointer"
                      >
                        <input
                          id="consentGiven"
                          name="consentGiven"
                          type="checkbox"
                          checked={formData.consentGiven}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              consentGiven: e.target.checked,
                            }));
                            clearFieldError("consentGiven");
                          }}
                          aria-invalid={Boolean(fieldErrors.consentGiven)}
                          className="mt-1 h-4 w-4 rounded border-zinc-600 bg-zinc-900 accent-emerald-500 shrink-0"
                          required
                        />
                        <span>
                          {options.consentTextPrefix}{" "}
                          <Link
                            href={options.privacyPolicyHref}
                            className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
                          >
                            {options.privacyPolicyLabel}
                          </Link>
                          . <span className="text-emerald-400">*</span>
                        </span>
                      </label>
                      {fieldErrors.consentGiven && (
                        <p className="text-xs text-rose-400 pl-7">
                          {fieldErrors.consentGiven}
                        </p>
                      )}
                    </div>

                    {status === "error" && serverMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs sm:text-sm text-rose-300"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{serverMessage}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      size="lg"
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm sm:text-base h-13 shadow-[0_0_28px_rgba(16,185,129,0.25)] group cursor-pointer disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          {options.submitLabel}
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
