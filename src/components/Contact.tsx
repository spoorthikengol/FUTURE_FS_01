import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  XCircle,
} from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { BUTTON_HOVER, BUTTON_TAP } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
  Magnetic,
} from "./motion/MotionPrimitives";

type Status = "idle" | "loading" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-border bg-[#080A12] px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted-dim focus-visible:border-[#9D86F7] focus-visible:shadow-[0_0_0_3px_rgba(157,134,247,0.18)]";

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMessage("Name, email and message are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.error || "Something went wrong. Please try again."
        );
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="09"
          eyebrow="Contact"
          title="Open for software & AI/ML internships and thoughtful builds."
          highlightWords={["internships", "thoughtful"]}
          rightMeta={site.location}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Direct Channels */}
          <LuxuryCard className="h-full">
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-border-strong bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:shadow-[0_18px_44px_rgba(157,134,247,0.08)] sm:p-9">
              <div>
                <p className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#B6A4FF]">
                  Direct Channels
                </p>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-soft sm:text-3xl">
                  Let's start a technical conversation.
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-secondary">
                  Whether you're hiring for software engineering, full-stack, or
                  AI/ML internship roles, or want to discuss one of my projects,
                  feel free to reach out directly.
                </p>

                {/* Primary Email Card */}
                <motion.a
                  href={`mailto:${site.email}`}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                  className="group mt-7 flex items-center justify-between gap-3 rounded-2xl border border-border bg-[#080A12] p-4 transition-colors hover:border-[#E6C68E]/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-[#E6C68E]">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                        Email
                      </p>
                      <p className="break-all text-xs font-medium text-soft group-hover:text-[#E6C68E] sm:text-sm">
                        {site.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6C68E]"
                  />
                </motion.a>
              </div>

              {/* Social & Resume Buttons */}
              <div className="space-y-3 border-t border-border pt-6">
                <p className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                  Profiles &amp; Resume
                </p>

                <div className="flex flex-wrap gap-2.5">
                  <Magnetic strength={0.18}>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-[#080A12] px-4 py-2 text-xs font-semibold text-soft transition-colors hover:border-[#9D86F7] hover:text-[#B6A4FF]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight size={12} />
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.18}>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-[#080A12] px-4 py-2 text-xs font-semibold text-soft transition-colors hover:border-[#9D86F7] hover:text-[#B6A4FF]"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" />
                      LinkedIn
                      <ArrowUpRight size={12} />
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.18}>
                    <a
                      href={site.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#E6C68E]/40 bg-[#E6C68E]/10 px-4 py-2 text-xs font-semibold text-[#E6C68E] transition-colors hover:border-[#E6C68E] hover:bg-[#E6C68E] hover:text-[#080A12]"
                    >
                      <Download size={13} />
                      Resume (PDF)
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </LuxuryCard>

          {/* Right Contact Form */}
          <LuxuryCard delay={0.08} hover={false}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5 rounded-3xl border border-border-strong bg-surface p-7 transition-[border-color,box-shadow] duration-300 focus-within:border-[#9D86F7]/50 sm:p-9"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="company"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-tag text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Your name"
                    className={inputClass}
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-tag text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="you@example.com"
                    className={inputClass}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-tag text-[11px] uppercase tracking-[0.12em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  value={form.subject}
                  onChange={handleChange("subject")}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-tag text-[11px] uppercase tracking-[0.12em] text-muted"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Share a brief note..."
                  className={cn(inputClass, "resize-none")}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Magnetic strength={0.2}>
                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                    whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#9D86F7] px-6 py-3 text-sm font-semibold text-[#080A12] shadow-[0_8px_24px_rgba(157,134,247,0.28)] transition-[background-color,box-shadow] hover:bg-[#B5A3FA] hover:shadow-[0_12px_32px_rgba(157,134,247,0.38)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </>
                    )}
                  </motion.button>
                </Magnetic>

                <div aria-live="polite">
                  {status === "success" && (
                    <p className="flex items-center gap-2 text-xs font-medium text-[#E6C68E]">
                      <CheckCircle2 size={15} />
                      Message sent — I'll get back to you soon.
                    </p>
                  )}

                  {status === "error" && (
                    <p className="flex items-center gap-2 text-xs font-medium text-red-400">
                      <XCircle size={15} />
                      {errorMessage}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </LuxuryCard>
        </div>
      </div>
    </section>
  );
}
