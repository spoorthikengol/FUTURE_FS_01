import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Shield, Users } from "lucide-react";
import type { HackathonProject } from "@/data/projects";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/lib/motion";
import { Magnetic, RevealBlock } from "../motion/MotionPrimitives";

interface Props {
  project: HackathonProject;
}

const modes = {
  school: {
    label: "School Mode",
    focus: "Physical-altercation movement patterns",
    tier: "Suspicious → Critical",
    description:
      "Tracks multi-person joint velocity spikes and sudden proximity collapses without recording facial identities.",
  },
  shop: {
    label: "Shop Mode",
    focus: "Shoplifting & concealment motion patterns",
    tier: "Normal → Suspicious",
    description:
      "Evaluates posture transitions, wrist-to-torso trajectory anomalies, and rapid exit gestures over a 30-frame window.",
  },
} as const;

export function SafetyNetShowcase({ project }: Props) {
  const [mode, setMode] = useState<"school" | "shop">("school");
  const [expanded, setExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const currentMode = modes[mode];

  return (
    <RevealBlock delay={0.05}>
      <article
        data-cursor="project"
        data-cursor-label="HACKATHON"
        className="overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT: Collaborative Context, Contribution, Pipeline, Links */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-4xl font-bold leading-none text-[#E6C68E]/40 sm:text-5xl">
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

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                {project.name}
              </h3>

              <p className="mt-2 text-lg font-medium text-ink/90">
                “{project.tagline}”
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.summary}
              </p>

              {/* Verified Collaborative Contribution */}
              <div className="mt-5 rounded-2xl border border-border bg-[#080A12] p-4">
                <p className="font-tag text-[11px] uppercase tracking-[0.12em] text-[#E6C68E]">
                  My Verified Contribution
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {project.verifiedContribution}
                </p>
              </div>

              {/* Pipeline Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {project.pipeline.map((step, idx) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-border bg-bg px-2.5 py-1.5 font-tag text-[11px] text-ink/90">
                      {step}
                    </span>
                    {idx < project.pipeline.length - 1 && (
                      <span className="font-tag text-xs text-[#B5A3FA]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                ))}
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

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              {project.links.map((link) => (
                <Magnetic key={link.href} strength={0.2}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="view"
                    data-cursor-label="GITHUB"
                    className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-[#9D86F7] hover:text-[#B5A3FA]"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              ))}

              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 font-tag text-xs uppercase tracking-[0.12em] text-[#E6C68E] hover:opacity-80"
              >
                {expanded ? "Close Technical Notes" : "Technical Details"}
                <motion.span animate={{ rotate: expanded ? 180 : 0 }}>
                  <ChevronDown size={15} />
                </motion.span>
              </button>
            </div>
          </div>

          {/* RIGHT: Interactive Skeletal Pose & Environment Mode Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-strong bg-[#080A12] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#E6C68E]" />
                <span className="font-tag text-[11px] uppercase tracking-[0.12em] text-ink">
                  Pose-Only Anomaly Demo
                </span>
              </div>

              <div className="flex rounded-full border border-border bg-surface p-0.5">
                {(["school", "shop"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={cn(
                      "rounded-full px-3 py-1 font-tag text-[11px] uppercase tracking-[0.1em] transition-colors",
                      mode === key
                        ? "bg-[#9D86F7] text-[#080A12] font-semibold"
                        : "text-muted hover:text-ink"
                    )}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative my-4 flex items-center justify-center rounded-xl border border-border bg-tech-dots py-6">
              <svg
                viewBox="0 0 260 150"
                className="h-36 w-full max-w-[260px]"
                role="img"
                aria-label="Conceptual human skeletal landmark wireframe used instead of raw pixels"
              >
                <rect
                  x="65"
                  y="12"
                  width="130"
                  height="126"
                  rx="8"
                  fill="none"
                  stroke="rgba(157,134,247,0.38)"
                  strokeDasharray="4 4"
                />
                <g
                  stroke={mode === "school" ? "#E6C68E" : "#B5A3FA"}
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="130" y1="36" x2="130" y2="76" />
                  <line x1="104" y1="50" x2="156" y2="50" />
                  <line x1="104" y1="50" x2="90" y2={mode === "school" ? "34" : "66"} />
                  <line x1="156" y1="50" x2="174" y2={mode === "school" ? "38" : "64"} />
                  <line x1="130" y1="76" x2="112" y2="118" />
                  <line x1="130" y1="76" x2="148" y2="118" />
                </g>
                {[
                  [130, 28],
                  [104, 50],
                  [156, 50],
                  [90, mode === "school" ? 34 : 66],
                  [174, mode === "school" ? 38 : 64],
                  [130, 76],
                  [112, 118],
                  [148, 118],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="3.5"
                    fill="#080A12"
                    stroke="#E6C68E"
                    strokeWidth="1.8"
                  />
                ))}
              </svg>

              <span className="absolute bottom-2.5 left-3 font-tag text-[10px] uppercase tracking-[0.12em] text-muted">
                PIXELS DISCARDED · SKELETON ONLY
              </span>
              <span className="absolute right-3 top-2.5 rounded border border-[#E6C68E]/40 bg-[#E6C68E]/10 px-2 py-0.5 font-tag text-[10px] text-[#E6C68E]">
                {currentMode.tier}
              </span>
            </div>

            <motion.div
              key={mode}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <p className="font-tag text-[11px] uppercase tracking-[0.12em] text-[#B5A3FA]">
                {currentMode.label} · {currentMode.focus}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {currentMode.description}
              </p>
            </motion.div>

            {project.boundaryNote && (
              <p className="mt-3 font-tag text-[11px] leading-relaxed text-muted">
                Note: {project.boundaryNote}
              </p>
            )}
          </div>
        </div>

        {/* Expandable 4-Part Technical Breakdown */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-7 sm:grid-cols-2">
                {project.caseStudy.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-border bg-[#080A12] p-5"
                  >
                    <span className="inline-flex items-center gap-1.5 font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B5A3FA]">
                      <span>{step.number}</span>
                      <span aria-hidden="true" className="text-muted">·</span>
                      <span>{step.heading}</span>
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {step.body[0]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </RevealBlock>
  );
}
