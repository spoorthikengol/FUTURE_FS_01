import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ScanEye, Users } from "lucide-react";
import type { HackathonProject } from "@/data/projects";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/lib/motion";
import { Magnetic, RevealBlock } from "../motion/MotionPrimitives";

interface Props {
  project: HackathonProject;
}

const stages = [
  {
    id: "raw",
    label: "01. Raw",
    note: "Baseline MRI slice with lower local contrast and indistinct tissue boundaries.",
  },
  {
    id: "enhanced",
    label: "02. Enhanced",
    note: "Image enhancement filtering sharpens structural edges and clarifies intensity regions.",
  },
  {
    id: "segmented",
    label: "03. Segmented",
    note: "Computer vision segmentation isolates target structures for clear visual inspection.",
  },
] as const;

export function MriShowcase({ project }: Props) {
  const [stage, setStage] = useState<"raw" | "enhanced" | "segmented">("segmented");
  const shouldReduceMotion = useReducedMotion();

  const currentStage = stages.find((s) => s.id === stage) ?? stages[0];

  return (
    <RevealBlock delay={0.08}>
      <article
        data-cursor="project"
        data-cursor-label="HACKATHON"
        className="overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          {/* LEFT: Interactive Conceptual MRI Stage Inspector */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-strong bg-[#080A12] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <ScanEye size={15} className="text-[#B5A3FA]" />
                <span className="font-tag text-[11px] uppercase tracking-[0.12em] text-ink">
                  Pipeline Stage Preview
                </span>
              </div>
              <span className="font-tag text-[11px] text-muted">
                CONCEPTUAL VISUAL
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-surface p-1">
              {stages.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStage(s.id)}
                  className={cn(
                    "rounded-lg px-2 py-2 font-tag text-[10px] sm:text-[11px] transition-colors",
                    stage === s.id
                      ? "bg-[#9D86F7] text-[#080A12] font-semibold"
                      : "text-muted hover:text-ink"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="my-5 flex items-center justify-center rounded-xl border border-border bg-[#05070D] py-6">
              <svg
                viewBox="0 0 220 150"
                className="h-40 w-full max-w-[240px]"
                role="img"
                aria-label="Conceptual illustration of raw, contrast-enhanced, and segmented MRI scan stages"
              >
                <ellipse
                  cx="110"
                  cy="75"
                  rx="68"
                  ry="54"
                  fill={stage === "raw" ? "rgba(158,166,190,0.08)" : "rgba(157,134,247,0.12)"}
                  stroke={stage === "raw" ? "rgba(158,166,190,0.35)" : "#B5A3FA"}
                  strokeWidth={stage === "raw" ? 1.2 : 2}
                />
                <path
                  d="M74 62 C88 42, 132 42, 146 62 C154 78, 138 104, 110 106 C82 104, 66 78, 74 62 Z"
                  fill="none"
                  stroke={
                    stage === "raw"
                      ? "rgba(158,166,190,0.28)"
                      : "rgba(242,244,250,0.55)"
                  }
                  strokeWidth={stage === "enhanced" || stage === "segmented" ? 1.8 : 1}
                />
                <motion.ellipse
                  cx="126"
                  cy="68"
                  rx="18"
                  ry="13"
                  animate={{
                    opacity: stage === "segmented" ? 1 : stage === "enhanced" ? 0.55 : 0.25,
                    scale: stage === "segmented" ? 1.05 : 1,
                  }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }}
                  fill={
                    stage === "segmented"
                      ? "rgba(230,198,142,0.22)"
                      : "rgba(157,134,247,0.12)"
                  }
                  stroke={stage === "segmented" ? "#E6C68E" : "#B5A3FA"}
                  strokeDasharray={stage === "segmented" ? "none" : "3 3"}
                  strokeWidth={stage === "segmented" ? 2 : 1.2}
                />
              </svg>
            </div>

            <motion.p
              key={currentStage.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="text-xs leading-relaxed text-muted"
            >
              {currentStage.note}
            </motion.p>
          </div>

          {/* RIGHT: Collaborative Context, Contribution, Tech & 2x2 Breakdown */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl font-bold leading-none text-[#9D86F7]/45 sm:text-5xl">
                    {project.number}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9D86F7]/40 bg-[#9D86F7]/12 px-2.5 py-0.5 font-tag text-[11px] uppercase tracking-[0.1em] text-[#B5A3FA]">
                        <Users size={11} />
                        {project.team}
                      </span>
                      <span className="font-tag text-[11px] uppercase tracking-[0.12em] text-muted">
                        {project.event} · {project.institution} · {project.date}
                      </span>
                    </div>
                    <p className="mt-1.5 font-tag text-[11px] uppercase tracking-[0.12em] text-muted">
                      {project.category}
                    </p>
                  </div>
                </div>

                {project.links.map((link) => (
                  <Magnetic key={link.href} strength={0.2}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="view"
                      data-cursor-label="GITHUB"
                      className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-[#E6C68E] hover:text-[#E6C68E]"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </Magnetic>
                ))}
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {project.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.summary}
              </p>

              {/* Verified Collaborative Contribution */}
              <div className="mt-4 rounded-2xl border border-border bg-[#080A12] p-4">
                <p className="font-tag text-[11px] uppercase tracking-[0.12em] text-[#E6C68E]">
                  My Verified Contribution
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {project.verifiedContribution}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border-strong bg-surface-2 px-3 py-1 font-tag text-[11px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* 2x2 Engineering Breakdown */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {project.caseStudy.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-border bg-bg/75 p-4 transition-colors hover:border-border-strong"
                >
                  <span className="font-tag text-[11px] uppercase tracking-[0.12em] text-[#E6C68E]">
                    {step.number} · {step.heading}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {step.body[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </RevealBlock>
  );
}
