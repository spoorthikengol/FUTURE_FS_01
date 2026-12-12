import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Eye, FileText, ShieldCheck, X } from "lucide-react";
import { certifications, type Certification } from "@/data/certifications";
import { cn } from "@/lib/utils";
import {
  BUTTON_HOVER,
  BUTTON_TAP,
  EDITORIAL_EASE,
  LUXURY_SPRING,
} from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
} from "./motion/MotionPrimitives";

const categories = [
  "All",
  "Engineering & Internship",
  "Databases",
  "AI & Hackathons",
] as const;

export function Certifications() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    selectedCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!previewCert) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="relative border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="07"
          eyebrow="Certifications & Credentials"
          title="Verified credentials & hackathon records."
          highlightWords={["Verified", "records"]}
          description="All certificates link directly to their source documents or verified credential badges."
          rightMeta={`${certifications.length} CREDENTIALS`}
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-full border px-4 py-2 font-tag text-xs font-medium uppercase tracking-[0.1em] transition-colors",
                  active
                    ? "border-[#9D86F7] text-ink"
                    : "border-border bg-surface text-muted hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="certFilterPill"
                    transition={
                      shouldReduceMotion ? { duration: 0 } : LUXURY_SPRING
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[#9D86F7]/15"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Certificate Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <LuxuryCard key={cert.id} delay={idx * 0.05} className="h-full">
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/50 hover:shadow-[0_18px_42px_rgba(157,134,247,0.1)]">
                {/* Preview Thumbnail (Unobstructed Artwork) */}
                <div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    data-cursor="view"
                    data-cursor-label="PREVIEW"
                    className="block aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#080A12] text-left focus-visible:outline-offset-[-2px]"
                  >
                    {cert.assetType === "image" ? (
                      <img
                        src={cert.asset}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-tech-dots p-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E6C68E]/40 bg-[#E6C68E]/10 text-[#E6C68E]">
                          <FileText size={22} />
                        </div>
                        <div>
                          <p className="font-display text-sm font-semibold text-soft">
                            {cert.title}
                          </p>
                          <p className="mt-0.5 font-tag text-[11px] uppercase tracking-[0.12em] text-muted">
                            PDF Certificate · {cert.issuer}
                          </p>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Metadata */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                        <Award size={12} />
                        {cert.category}
                      </span>
                      <span className="font-tag text-xs font-normal text-muted">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-soft">
                      {cert.title}
                    </h3>

                    <p className="mt-1 text-xs font-normal text-secondary">{cert.issuer}</p>

                    {cert.credentialId && (
                      <p className="mt-2 font-tag text-xs font-normal text-muted">
                        {cert.credentialId}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2.5 px-6 pb-6 pt-2">
                  <motion.button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    data-cursor="view"
                    data-cursor-label="PREVIEW"
                    whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                    whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9D86F7]/45 bg-[#9D86F7]/12 px-3.5 py-2 text-xs font-semibold text-[#B6A4FF] transition-colors hover:bg-[#9D86F7] hover:text-[#080A12]"
                  >
                    <Eye size={13} />
                    Preview
                  </motion.button>

                  <motion.a
                    href={cert.asset}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="view"
                    data-cursor-label="OPEN"
                    whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                    whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-bg px-3.5 py-2 text-xs font-semibold text-soft transition-colors hover:border-[#9D86F7] hover:text-[#B6A4FF]"
                  >
                    View Certificate
                    <ArrowUpRight size={13} />
                  </motion.a>

                  {cert.verificationUrl && (
                    <motion.a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                      whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C68E]/35 bg-[#E6C68E]/10 px-3.5 py-2 text-xs font-semibold text-[#E6C68E] transition-colors hover:border-[#E6C68E] hover:bg-[#E6C68E] hover:text-[#080A12]"
                    >
                      <ShieldCheck size={13} />
                      {cert.verificationLabel ?? "Verify"}
                    </motion.a>
                  )}
                </div>
              </article>
            </LuxuryCard>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.title} certificate preview`}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-border-strong bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                <div>
                  <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                    {previewCert.title}
                  </h4>
                  <p className="text-xs text-muted">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewCert.asset}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-bg px-3.5 py-1.5 text-xs font-medium text-ink hover:border-[#9D86F7]"
                  >
                    Open Original
                    <ArrowUpRight size={13} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-muted hover:text-ink"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="max-h-[75vh] overflow-auto bg-[#080A12] p-4 sm:p-6">
                {previewCert.assetType === "image" ? (
                  <img
                    src={previewCert.asset}
                    alt={previewCert.title}
                    className="mx-auto max-h-[66vh] w-auto rounded-xl object-contain"
                  />
                ) : (
                  <div className="space-y-4">
                    <iframe
                      src={previewCert.asset}
                      title={previewCert.title}
                      className="hidden h-[62vh] w-full rounded-xl border border-border bg-white sm:block"
                    />
                    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-surface p-6 text-center sm:hidden">
                      <FileText size={28} className="text-[#E6C68E]" />
                      <p className="text-sm font-medium text-ink">
                        PDF preview opens directly on mobile devices.
                      </p>
                      <a
                        href={previewCert.asset}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#9D86F7] px-4 py-2 text-xs font-semibold text-[#080A12]"
                      >
                        Open PDF Certificate
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
