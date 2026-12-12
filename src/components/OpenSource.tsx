import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Flame, GitPullRequest, RotateCcw } from "lucide-react";
import { openSourceContributions } from "@/data/profile";
import { cn } from "@/lib/utils";
import { BUTTON_HOVER, BUTTON_TAP } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
  Magnetic,
} from "./motion/MotionPrimitives";

// Initial sample 28-day state solely to demonstrate the interactive streak UI
const INITIAL_DAYS = [
  1, 1, 0, 1, 1, 1, 0,
  1, 1, 1, 1, 0, 1, 1,
  1, 1, 1, 0, 1, 1, 1,
  1, 1, 1, 1, 1, 1, 1,
];

function computeCurrentStreak(days: number[]): number {
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i] === 1) streak++;
    else break;
  }
  return streak;
}

export function OpenSource() {
  const shouldReduceMotion = useReducedMotion();
  const contribution = openSourceContributions[0];
  const [days, setDays] = useState<number[]>(INITIAL_DAYS);

  const stats = useMemo(() => {
    const completed = days.filter((d) => d === 1).length;
    const currentStreak = computeCurrentStreak(days);
    const nextMilestone = currentStreak < 7 ? 7 : currentStreak < 14 ? 14 : 28;
    return { completed, currentStreak, nextMilestone };
  }, [days]);

  const toggleDay = (index: number) => {
    setDays((prev) => prev.map((v, i) => (i === index ? (v === 1 ? 0 : 1) : v)));
  };

  if (!contribution) return null;

  return (
    <section id="open-source" className="relative border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="05"
          eyebrow="Open Source Contributions"
          title="Shipping stateful learning tools for the community."
          highlightWords={["stateful", "community"]}
          description="Real engineering work contributed to open source — focused on clean client-side state persistence and visual learning feedback."
          rightMeta="ENGINEERING IN KANNADA"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT: Technical Contribution Details */}
          <LuxuryCard className="h-full">
            <article className="flex h-full flex-col justify-between rounded-3xl border border-border-strong bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:shadow-[0_18px_44px_rgba(157,134,247,0.08)] sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C68E]/35 bg-[#E6C68E]/10 px-3.5 py-1 font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#E6C68E]">
                    <GitPullRequest size={12} />
                    Open Source Feature
                  </div>
                  <span className="font-tag text-xs font-normal text-muted">
                    {contribution.tech.join(" · ")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-soft sm:text-3xl">
                  {contribution.project}
                </h3>

                <p className="mt-1.5 font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                  Contribution: {contribution.contribution}
                </p>

                <p className="mt-4 text-sm font-normal leading-relaxed text-secondary sm:text-[15px]">
                  {contribution.summary}
                </p>

                {/* Feature Checklist */}
                <div className="mt-6">
                  <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                    Implemented Capabilities
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {contribution.features.map((feat, idx) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2.5 rounded-xl border border-border bg-[#080A12] px-3.5 py-2.5 text-xs font-medium text-secondary"
                      >
                        <span className="font-tag text-[11px] font-medium text-[#B6A4FF]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <Magnetic strength={0.2}>
                  <motion.a
                    href={contribution.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="view"
                    data-cursor-label="GITHUB"
                    whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                    whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#9D86F7] px-5 py-2.5 text-sm font-semibold text-[#080A12] transition-colors hover:bg-[#B5A3FA]"
                  >
                    View GitHub Profile
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.a>
                </Magnetic>

                <span className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-muted">
                  Zustand · Persistent Storage
                </span>
              </div>
            </article>
          </LuxuryCard>

          {/* RIGHT: Interactive 28-Day Streak & Heatmap Demo */}
          <LuxuryCard delay={0.1} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-strong bg-[#080A12] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:shadow-[0_18px_44px_rgba(157,134,247,0.08)] sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                      Interactive UI Demo
                    </p>
                    <h4 className="mt-1 font-display text-lg font-semibold text-soft">
                      28-Day Streak &amp; Activity Heatmap
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDays(INITIAL_DAYS)}
                    aria-label="Reset demo heatmap"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-tag text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    <RotateCcw size={12} />
                    Reset
                  </button>
                </div>

                {/* Live State Metrics */}
                <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="min-w-0 rounded-xl border border-border bg-surface p-2.5 sm:p-3.5">
                    <div className="flex items-center gap-1 font-tag text-[10px] font-semibold uppercase tracking-normal text-muted sm:gap-1.5 sm:text-[11px] sm:tracking-[0.06em]">
                      <Flame size={11} className="shrink-0 text-[#E6C68E]" />
                      <span className="truncate">Streak</span>
                    </div>
                    <p className="mt-1 font-tag text-base font-bold text-[#E6C68E] sm:font-display sm:text-2xl sm:font-bold">
                      {stats.currentStreak}d
                    </p>
                  </div>

                  <div className="min-w-0 rounded-xl border border-border bg-surface p-2.5 sm:p-3.5">
                    <p className="truncate font-tag text-[10px] font-semibold uppercase tracking-normal text-muted sm:text-[11px] sm:tracking-[0.06em]">
                      Active
                    </p>
                    <p className="mt-1 font-tag text-base font-bold text-ink sm:font-display sm:text-2xl sm:font-bold">
                      {stats.completed}/28
                    </p>
                  </div>

                  <div className="min-w-0 rounded-xl border border-border bg-surface p-2.5 sm:p-3.5">
                    <p className="truncate font-tag text-[10px] font-semibold uppercase tracking-normal text-muted sm:text-[11px] sm:tracking-[0.06em]">
                      Target
                    </p>
                    <p className="mt-1 font-tag text-base font-bold text-[#B6A4FF] sm:font-display sm:text-2xl sm:font-bold">
                      {stats.nextMilestone}d
                    </p>
                  </div>
                </div>

                {/* Clickable 28-Day Heatmap Grid */}
                <div className="mt-6">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="font-tag text-[11px] uppercase tracking-[0.1em] text-muted">
                      Click any cell to simulate daily completion
                    </span>
                    <span className="shrink-0 font-tag text-[11px] text-muted">
                      4 × 7 GRID
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 rounded-2xl border border-border bg-surface p-3 sm:gap-2 sm:p-4">
                    {days.map((active, idx) => (
                      <motion.button
                        key={idx}
                        type="button"
                        onClick={() => toggleDay(idx)}
                        aria-label={`Day ${idx + 1}: ${
                          active ? "completed" : "incomplete"
                        }`}
                        aria-pressed={active === 1}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        className={cn(
                          "aspect-square rounded-lg border transition-colors duration-150",
                          active === 1
                            ? "border-[#9D86F7]/70 bg-[#9D86F7] text-[#080A12] shadow-[0_0_14px_rgba(157,134,247,0.22)]"
                            : "border-border bg-[#080A12] text-muted hover:border-[#9D86F7]/60"
                        )}
                      >
                        <span className="font-tag text-[10px] font-semibold">
                          {idx + 1}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-5 font-tag text-[11px] leading-relaxed text-muted">
                Conceptual client-side state simulation illustrating the Zustand-backed
                streak, persistence, and milestone logic implemented for Engineering in Kannada.
              </p>
            </div>
          </LuxuryCard>
        </div>
      </div>
    </section>
  );
}
