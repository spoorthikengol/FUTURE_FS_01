import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Compass } from "lucide-react";
import { currentLearningTopics } from "@/data/profile";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
} from "./motion/MotionPrimitives";

export function CurrentLearning() {
  const [activeIndex, setActiveIndex] = useState("01");
  const shouldReduceMotion = useReducedMotion();

  const activeTopic =
    currentLearningTopics.find((t) => t.index === activeIndex) ??
    currentLearningTopics[0];

  return (
    <section
      id="learning"
      className="relative border-b border-border bg-surface/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="08"
          eyebrow="Current Learning"
          title="Focused study in DSA & Machine Learning."
          highlightWords={["DSA", "Machine"]}
          description="The two subjects I am actively studying and practicing right now — shared honestly as ongoing learning rather than finished expertise."
          rightMeta="02 ACTIVE TRACKS"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.52fr_0.48fr]">
          {/* Two Active Learning Tracks */}
          <div className="flex flex-col justify-between gap-4">
            {currentLearningTopics.map((topic, idx) => {
              const isSelected = topic.index === activeIndex;
              return (
                <LuxuryCard key={topic.index} delay={idx * 0.07} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(topic.index)}
                    onMouseEnter={() => setActiveIndex(topic.index)}
                    className={cn(
                      "group relative flex h-full w-full items-start justify-between gap-4 rounded-2xl border p-6 text-left transition-[border-color,background-color,box-shadow] duration-300 sm:p-7",
                      isSelected
                        ? "border-[#9D86F7]/60 bg-surface-2 shadow-[0_12px_32px_rgba(157,134,247,0.1)]"
                        : "border-border bg-bg/70 hover:border-[#9D86F7]/40"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-tag text-xs font-semibold transition-colors",
                          isSelected
                            ? "border-[#E6C68E] bg-[#E6C68E]/12 text-[#E6C68E]"
                            : "border-border bg-surface text-muted"
                        )}
                      >
                        {topic.index}
                      </span>

                      <div>
                        <h3 className="font-display text-xl font-semibold text-soft sm:text-2xl">
                          {topic.title}
                        </h3>
                        <p className="mt-1.5 font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                          {topic.focus}
                        </p>
                        <p className="mt-3 text-xs font-normal leading-relaxed text-secondary sm:text-[13px]">
                          {topic.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 rounded-full border px-3 py-1 font-tag text-[11px] font-medium uppercase tracking-[0.1em]",
                        isSelected
                          ? "border-[#E6C68E]/40 text-[#E6C68E]"
                          : "border-border text-muted"
                      )}
                    >
                      In Progress
                    </span>
                  </button>
                </LuxuryCard>
              );
            })}
          </div>

          {/* Right Selected Track Brief */}
          <LuxuryCard delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-strong bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:shadow-[0_18px_44px_rgba(157,134,247,0.08)] sm:p-9">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="inline-flex items-center gap-2 font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#E6C68E]">
                    <Compass size={14} />
                    Active Study Focus
                  </span>
                  <span className="font-tag text-xs font-normal text-muted">
                    TRACK {activeTopic.index} / 02
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTopic.index}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="mt-6"
                  >
                    <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                      {activeTopic.focus}
                    </span>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-tight text-soft sm:text-3xl">
                      {activeTopic.title}
                    </h4>
                    <p className="mt-4 text-sm font-normal leading-relaxed text-secondary sm:text-[15px]">
                      {activeTopic.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-[#080A12] p-4">
                <BookOpen size={16} className="mt-0.5 shrink-0 text-[#B6A4FF]" />
                <p className="text-xs font-normal leading-relaxed text-muted">
                  Focused deliberately on two core tracks — Data Structures &amp;
                  Algorithms and Machine Learning — alongside Information Science
                  and Engineering coursework at JNNCE.
                </p>
              </div>
            </div>
          </LuxuryCard>
        </div>
      </div>
    </section>
  );
}
