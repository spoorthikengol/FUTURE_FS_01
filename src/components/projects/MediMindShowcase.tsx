import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Layers,
  ShieldAlert,
} from "lucide-react";
import type { FeaturedProject } from "@/data/projects";
import { cn } from "@/lib/utils";
import {
  BUTTON_HOVER,
  BUTTON_TAP,
  EDITORIAL_EASE,
  createFadeUpVariant,
  createStaggerContainer,
} from "@/lib/motion";
import {
  LuxuryCard,
  Magnetic,
  RevealBlock,
} from "../motion/MotionPrimitives";

interface Props {
  project: FeaturedProject;
}

const layerIcons = [Layers, Cpu, FileText, Database];

export function MediMindShowcase({ project }: Props) {
  const [activeLayer, setActiveLayer] = useState(0);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const layers = project.architecture ?? [];
  const currentLayer = layers[activeLayer];
  const featContainer = createStaggerContainer(0.05, 0.04);
  const featItem = createFadeUpVariant(10, 0.42);

  return (
    <RevealBlock>
      <article
        data-cursor="project"
        data-cursor-label="FLAGSHIP"
        className="relative overflow-hidden rounded-3xl border border-[#9D86F7]/35 bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/50 hover:shadow-[0_24px_56px_rgba(157,134,247,0.08)] sm:p-10 lg:p-12"
      >
        {/* Subtle Lavender-Champagne Top Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#9D86F7] via-[#B5A3FA] to-[#E6C68E]"
        />

        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-start gap-3.5 sm:gap-5">
            <span className="font-display text-4xl font-bold leading-none tracking-tight text-[#9D86F7]/40 sm:text-7xl">
              {project.number}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#E6C68E]/40 bg-[#E6C68E]/10 px-3 py-1 font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#E6C68E]">
                  Main Project
                </span>
                <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                {project.name}
              </h3>

              <p className="mt-2 text-lg font-medium text-soft sm:text-xl">
                “{project.tagline}”
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex flex-wrap items-center gap-3">
              {project.links.map((link) => {
                const isDemo = link.label.toLowerCase().includes("demo");
                return (
                  <Magnetic key={link.href} strength={0.2}>
                    <motion.a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="view"
                      data-cursor-label={isDemo ? "DEMO" : "CODE"}
                      whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                      whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                      className={cn(
                        "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
                        isDemo
                          ? "bg-[#9D86F7] text-[#080A12] shadow-[0_8px_24px_rgba(157,134,247,0.28)] hover:bg-[#B5A3FA]"
                          : "border border-border-strong bg-bg text-ink hover:border-[#E6C68E] hover:text-[#E6C68E]"
                      )}
                    >
                      {isDemo ? <ExternalLink size={14} /> : null}
                      {link.label}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </motion.a>
                  </Magnetic>
                );
              })}
            </div>
            {project.liveDemoNote && (
              <span className="font-tag text-xs font-medium text-muted">
                {project.liveDemoNote}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Split Stage: Overview + System Architecture Diagram */}
        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Summary, Features, Stack & Boundary */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="text-[15px] font-normal leading-relaxed text-secondary sm:text-base">
                {project.summary}
              </p>

              {/* Key Capabilities */}
              {project.features && (
                <div className="mt-6">
                  <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                    Core Capabilities
                  </p>
                  <motion.ul
                    variants={shouldReduceMotion ? undefined : featContainer}
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView={shouldReduceMotion ? undefined : "visible"}
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {project.features.map((feat) => (
                      <motion.li
                        key={feat}
                        variants={shouldReduceMotion ? undefined : featItem}
                        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                        className="flex items-center gap-2.5 rounded-xl border border-border bg-bg/75 px-3.5 py-2.5 text-xs font-medium text-secondary transition-colors hover:border-[#9D86F7]/45 hover:text-ink"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6C68E]" />
                        {feat}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border-strong bg-surface-2 px-3 py-1 font-tag text-xs font-medium text-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.boundaryNote && (
              <div className="flex items-start gap-3 rounded-xl border border-border bg-bg/80 p-4">
                <ShieldAlert
                  size={16}
                  className="mt-0.5 shrink-0 text-[#B6A4FF]"
                />
                <p className="text-xs font-normal leading-relaxed text-muted">
                  {project.boundaryNote}
                </p>
              </div>
            )}
          </div>

          {/* Right: Interactive 4-Layer Architecture Explorer */}
          <div className="rounded-2xl border border-border-strong bg-[#080A12] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                  Interactive System Architecture
                </p>
                <p className="mt-1 text-xs font-normal text-muted">
                  Select any layer to inspect request flow and responsibility.
                </p>
              </div>
              <span className="font-tag text-xs font-medium text-[#E6C68E]">
                4-TIER FLOW
              </span>
            </div>

            {/* Layer Nodes */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {layers.map((item, idx) => {
                const Icon = layerIcons[idx % layerIcons.length];
                const isActive = idx === activeLayer;
                return (
                  <motion.button
                    key={item.layer}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
                    whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-[border-color,background-color,box-shadow] duration-200",
                      isActive
                        ? "border-[#9D86F7] bg-[#9D86F7]/12 shadow-[0_8px_24px_rgba(157,134,247,0.18)]"
                        : "border-border bg-surface/60 hover:border-[#9D86F7]/40"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                        isActive
                          ? "border-[#9D86F7]/50 bg-[#9D86F7]/20 text-[#E6C68E]"
                          : "border-border bg-bg text-muted"
                      )}
                    >
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-tag text-[11px] font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                        {item.layer}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-soft">
                        {item.component}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Selected Layer Detail Readout */}
            <AnimatePresence mode="wait">
              {currentLayer && (
                <motion.div
                  key={currentLayer.layer}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="mt-4 rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#E6C68E]">
                      {currentLayer.component}
                    </span>
                    <span className="font-tag text-[11px] font-normal text-muted">
                      LAYER 0{activeLayer + 1} / 0{layers.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-normal leading-relaxed text-secondary sm:text-[13px]">
                    {currentLayer.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Expandable 10-Part Deep Engineering Case Study */}
        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setCaseStudyOpen((v) => !v)}
              aria-expanded={caseStudyOpen}
              className="group inline-flex items-center gap-3 rounded-full border border-border-strong bg-bg px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:border-[#9D86F7]"
            >
              <span>
                {caseStudyOpen
                  ? "Hide Complete Engineering Case Study"
                  : "Read Full 10-Part Engineering Case Study"}
              </span>
              <motion.span
                animate={{ rotate: caseStudyOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown size={16} className="text-[#E6C68E]" />
              </motion.span>
            </button>

            <span className="font-tag text-[11px] uppercase tracking-[0.14em] text-muted">
              10 SECTIONS · PROBLEM → FUTURE SCOPE
            </span>
          </div>

          <AnimatePresence initial={false}>
            {caseStudyOpen && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <div className="mt-7 rounded-2xl border border-border bg-[#080A12] p-5 sm:p-7">
                  {/* Interactive Index Pills for quick jump */}
                  <div className="flex flex-wrap gap-2 border-b border-border pb-5">
                    {project.caseStudy.map((step, idx) => (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStepIndex(idx)}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 font-tag text-[11px] transition-colors",
                          activeStepIndex === idx
                            ? "border-[#E6C68E] bg-[#E6C68E]/12 text-[#E6C68E]"
                            : "border-border bg-surface text-muted hover:text-ink"
                        )}
                      >
                        {step.number}. {step.heading}
                      </button>
                    ))}
                  </div>

                  {/* Highlighted Active Step + Full Grid Below */}
                  <div className="mt-6 rounded-xl border border-[#9D86F7]/35 bg-surface p-5">
                    <span className="font-tag text-xs font-medium text-[#B6A4FF]">
                      SECTION {project.caseStudy[activeStepIndex].number}
                    </span>
                    <h4 className="mt-1 font-display text-xl font-semibold text-soft">
                      {project.caseStudy[activeStepIndex].heading}
                    </h4>
                    <div className="mt-3 space-y-2">
                      {project.caseStudy[activeStepIndex].body.map((p, i) => (
                        <p key={i} className="text-sm font-normal leading-relaxed text-secondary">
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Complete 10-Section Grid */}
                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {project.caseStudy.map((step, idx) => (
                      <LuxuryCard key={step.number} delay={idx * 0.03} hover={true} className="h-full">
                        <button
                          type="button"
                          onClick={() => setActiveStepIndex(idx)}
                          className={cn(
                            "h-full w-full rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200",
                            activeStepIndex === idx
                              ? "border-[#E6C68E]/50 bg-surface-2 shadow-[0_10px_26px_rgba(230,198,142,0.08)]"
                              : "border-border bg-surface/50 hover:border-[#9D86F7]/45"
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-tag text-[11px] font-medium text-[#B6A4FF]">
                              {step.number}
                            </span>
                            <h5 className="font-display text-sm font-semibold text-soft">
                              {step.heading}
                            </h5>
                          </div>
                          <p className="mt-2 text-xs font-normal leading-relaxed text-muted">
                            {step.body[0]}
                          </p>
                        </button>
                      </LuxuryCard>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </article>
    </RevealBlock>
  );
}
