import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/data/profile";
import { BUTTON_HOVER, BUTTON_TAP } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
} from "./motion/MotionPrimitives";

export function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative border-b border-border bg-surface/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="04"
          eyebrow="Experience"
          title="Practical web engineering in a production workflow."
          highlightWords={["Practical", "production"]}
          rightMeta="INTERNSHIP RECORD"
        />

        <div className="mt-14 space-y-8">
          {experience.map((entry, idx) => (
            <LuxuryCard key={`${entry.org}-${entry.period}`} delay={idx * 0.08}>
              <article className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/50 hover:shadow-[0_20px_50px_rgba(157,134,247,0.09)] sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.4fr_0.6fr]">
                  {/* Left Role & Metadata Column */}
                  <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#9D86F7]/40 bg-[#9D86F7]/12 px-3.5 py-1 font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                        <Briefcase size={12} />
                        {entry.org}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-soft sm:text-3xl">
                        {entry.role}
                      </h3>

                      <p className="mt-2 font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#E6C68E]">
                        {entry.period}
                      </p>

                      {entry.credentialId && (
                        <p className="mt-2 font-tag text-xs font-normal text-muted">
                          Certificate ID: {entry.credentialId}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <motion.a
                        href="/certificates/future-interns-fullstack.png"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="view"
                        data-cursor-label="CERT"
                        whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                        whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                        className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg px-4 py-2 text-xs font-semibold text-soft transition-colors hover:border-[#E6C68E] hover:text-[#E6C68E]"
                      >
                        View Internship Certificate
                        <ArrowUpRight
                          size={13}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </motion.a>
                    </div>
                  </div>

                  {/* Right Tasks & Responsibilities */}
                  <div className="flex flex-col justify-between gap-7">
                    <div>
                      <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                        Completed Internship Deliverables
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {entry.tasks.map((task) => (
                          <motion.div
                            key={task}
                            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                            className="rounded-xl border border-border bg-[#080A12] px-3.5 py-3 text-xs font-medium text-soft transition-colors hover:border-[#9D86F7]/45"
                          >
                            {task}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                        Work &amp; Responsibilities
                      </p>

                      <ul className="mt-3 space-y-2.5">
                        {entry.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-secondary"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-1 shrink-0 text-[#9D86F7]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </LuxuryCard>
          ))}
        </div>
      </div>
    </section>
  );
}
