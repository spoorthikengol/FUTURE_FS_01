import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/profile";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE, LUXURY_SPRING } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
  RevealBlock,
} from "./motion/MotionPrimitives";

const usageMap: Record<string, string[]> = {
  programming: ["MediMind AI", "SafetyNet AI (Team)", "DSA Practice", "Portfolio"],
  development: ["MediMind AI", "Future Interns", "Engineering in Kannada"],
  databases: ["MediMind AI", "MongoDB Certifications", "HackerRank SQL"],
  "ai-ml": ["MediMind AI", "SafetyNet AI (Team)", "MRI Enhancement (Team)"],
  tools: ["All Repositories", "Open Source PRs", "Team Hackathons"],
};

export function TechnicalExpertise() {
  const [selectedId, setSelectedId] = useState<string>(skillCategories[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedId) ?? skillCategories[0];

  return (
    <section
      id="expertise"
      className="relative border-b border-border bg-surface/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="02"
          eyebrow="Technical Expertise"
          title="Tools chosen for clarity, reliability & real execution."
          highlightWords={["clarity", "execution"]}
          description="Organized by engineering domain — no arbitrary percentage bars, only technologies applied across real projects and coursework."
          rightMeta="5 CORE DOMAINS"
        />

        {/* Interactive Split Matrix */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.42fr_0.58fr]">
          {/* Left Interactive Domain Index + Context Note */}
          <div className="flex flex-col gap-5">
            <RevealBlock>
              <div className="flex flex-col divide-y divide-border overflow-hidden rounded-2xl border border-border bg-bg">
                {skillCategories.map((category) => {
                  const isSelected = category.id === selectedId;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedId(category.id)}
                      onMouseEnter={() => setSelectedId(category.id)}
                      className={cn(
                        "group relative flex items-center justify-between px-6 py-5 text-left transition-colors duration-200",
                        isSelected ? "bg-surface-2" : "hover:bg-surface/60"
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="expertiseIndicator"
                          transition={
                            shouldReduceMotion ? { duration: 0 } : LUXURY_SPRING
                          }
                          className="absolute inset-y-0 left-0 w-1 bg-[#E6C68E]"
                        />
                      )}

                      <div>
                        <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                          {category.code}
                        </span>
                        <p className="mt-1 font-display text-xl font-semibold text-soft">
                          {category.label}
                        </p>
                      </div>

                      <span className="font-tag text-xs font-normal text-muted transition-colors group-hover:text-secondary">
                        {String(category.items.length).padStart(2, "0")} STACK
                      </span>
                    </button>
                  );
                })}
              </div>
            </RevealBlock>

            <LuxuryCard delay={0.08}>
              <div className="rounded-2xl border border-border bg-bg/80 p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/40 hover:shadow-[0_12px_32px_rgba(157,134,247,0.08)]">
                <p className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#E6C68E]">
                  Stack Philosophy
                </p>
                <p className="mt-2 text-xs font-normal leading-relaxed text-muted sm:text-[13px]">
                  Every listed technology corresponds to shipped repositories,
                  coursework implementations, or verified certifications — selected
                  based on architectural fit rather than hype.
                </p>
              </div>
            </LuxuryCard>
          </div>

          {/* Right Active Domain Detail + Complete Grid Overview */}
          <div className="flex flex-col gap-6">
            {/* Highlighted Active Domain Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="rounded-2xl border border-[#9D86F7]/40 bg-surface p-7 shadow-[0_14px_38px_rgba(157,134,247,0.1)] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#E6C68E]">
                    {activeCategory.code} · {activeCategory.label}
                  </span>
                  <span className="font-tag text-xs font-normal text-muted">
                    Applied in: {(usageMap[activeCategory.id] ?? []).join(" · ")}
                  </span>
                </div>

                <p className="mt-3 text-sm font-normal leading-relaxed text-secondary sm:text-[15px]">
                  {activeCategory.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {activeCategory.items.map((skill, sIdx) => (
                    <motion.span
                      key={skill}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: sIdx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-[#080A12] px-4 py-2.5 font-tag text-xs font-medium text-soft transition-colors hover:border-[#9D86F7]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9D86F7]" />
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Full Scannable Taxonomy Grid (All 5 Categories Visible Simultaneously) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skillCategories.map((category, idx) => {
                const isSelected = category.id === selectedId;
                return (
                  <LuxuryCard
                    key={category.id}
                    delay={idx * 0.05}
                    className={cn(idx === skillCategories.length - 1 && "sm:col-span-2")}
                  >
                    <div
                      className={cn(
                        "h-full rounded-2xl border p-5 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#9D86F7]/50 hover:shadow-[0_14px_34px_rgba(157,134,247,0.1)]",
                        isSelected
                          ? "border-[#9D86F7]/50 bg-surface-2 shadow-[0_12px_30px_rgba(157,134,247,0.1)]"
                          : "border-border bg-bg/70"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                          {category.label}
                        </span>
                        <span className="font-tag text-xs font-normal text-muted">
                          {category.code}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-secondary"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </LuxuryCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
