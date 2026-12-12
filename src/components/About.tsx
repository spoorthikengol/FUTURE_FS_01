import { motion, useReducedMotion } from "framer-motion";
import { aboutHighlights, education } from "@/data/profile";
import {
  VIEWPORT_ONCE,
  createFadeUpVariant,
  createStaggerContainer,
} from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
  RevealBlock,
} from "./motion/MotionPrimitives";

const engineeringTraits = [
  {
    index: "01",
    title: "Problem-First Thinking",
    body: "Start by isolating what makes a problem genuinely hard — whether it is unreadable clinical terminology or privacy risks in raw video streams — before choosing tools.",
  },
  {
    index: "02",
    title: "End-to-End Ownership",
    body: "Connect data storage, backend APIs, ML workflows, and frontend interfaces into cohesive software that runs reliably in the browser.",
  },
  {
    index: "03",
    title: "Consistent Fundamentals",
    body: "Pair hands-on project execution with Data Structures & Algorithms practice in C++ and open-source collaboration.",
  },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const chipContainer = createStaggerContainer(0.06, 0.05);
  const chipItem = createFadeUpVariant(12, 0.45);

  return (
    <section id="about" className="relative border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="01"
          eyebrow="Engineering Identity"
          title="Building systems that bridge theory and practical software."
          highlightWords={["theory", "practical"]}
          rightMeta={`${education.shortInstitution} · B.E. ISE`}
        />

        {/* Asymmetric Editorial Composition */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Pull-Quote & Academic Identity Ledger */}
          <LuxuryCard>
            <div className="rounded-2xl border border-border bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:shadow-[0_18px_44px_rgba(157,134,247,0.08)] sm:p-9">
              <p className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#B6A4FF]">
                Academic &amp; Engineering Profile
              </p>

              <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-soft sm:text-3xl">
                I learn fastest when{" "}
                <span className="text-[#E6C68E]">
                  ideas become running code.
                </span>
              </blockquote>

              <dl className="mt-8 divide-y divide-border border-t border-border">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                    Institution
                  </dt>
                  <dd className="text-right text-sm font-medium text-secondary">
                    {education.institution}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                    Program
                  </dt>
                  <dd className="text-right text-sm font-medium text-secondary">
                    {education.program}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                    Status
                  </dt>
                  <dd className="text-right font-tag text-sm font-medium text-[#E6C68E]">
                    {education.status}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#B6A4FF]">
                    Focus Areas
                  </dt>
                  <dd className="text-right text-sm font-medium text-secondary">
                    Full Stack · AI/ML · Computer Vision
                  </dd>
                </div>
              </dl>
            </div>
          </LuxuryCard>

          {/* Right Narrative */}
          <div className="flex flex-col justify-between gap-8">
            <RevealBlock delay={0.08} className="space-y-5">
              <p className="text-base font-medium leading-relaxed text-secondary sm:text-[1.0625rem]">
                I am an Information Science and Engineering student at{" "}
                <span className="font-semibold text-soft">
                  JNN College of Engineering (JNNCE)
                </span>
                , focused on building practical software applications that sit at the
                intersection of full-stack development and applied artificial intelligence.
              </p>

              <p className="text-[15px] font-normal leading-relaxed text-secondary">
                My interest in AI, machine learning, and web engineering comes from
                solving concrete problems rather than treating concepts in isolation.
                Whether structuring FastAPI endpoints and PostgreSQL schemas for
                medical report simplification, engineering skeletal-pose features under
                a hackathon clock, or contributing state-driven streak tracking to an
                open-source learning platform, I enjoy debugging the messy gaps where
                systems meet real users.
              </p>

              <p className="text-[15px] font-normal leading-relaxed text-secondary">
                Alongside project work, I steadily sharpen my problem-solving foundations
                through Data Structures and Algorithms in C++ and hands-on iteration
                across backend, database, and interface layers.
              </p>
            </RevealBlock>

            <motion.ul
              variants={shouldReduceMotion ? undefined : chipContainer}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={VIEWPORT_ONCE}
              className="flex flex-wrap gap-2.5"
            >
              {aboutHighlights.map((item) => (
                <motion.li
                  key={item}
                  variants={shouldReduceMotion ? undefined : chipItem}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  className="rounded-full border border-border bg-surface px-4 py-2 font-tag text-xs font-medium text-secondary transition-[border-color,color,box-shadow] duration-200 hover:border-[#9D86F7]/50 hover:text-ink hover:shadow-[0_6px_18px_rgba(157,134,247,0.12)]"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* 3-Column Editorial Principles Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {engineeringTraits.map((trait, index) => (
            <LuxuryCard key={trait.index} delay={index * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/75 p-7 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#9D86F7]/45 hover:bg-surface-2/85 hover:shadow-[0_16px_38px_rgba(8,10,18,0.5)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#9D86F7] to-[#E6C68E] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div>
                  <span className="inline-flex items-center gap-2 font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                    <span className="text-[#E6C68E]">{trait.index}</span>
                    <span aria-hidden="true" className="text-muted">·</span>
                    <span>PRINCIPLE</span>
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-soft transition-colors group-hover:text-[#E6C68E]">
                    {trait.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-muted">
                    {trait.body}
                  </p>
                </div>
              </div>
            </LuxuryCard>
          ))}
        </div>
      </div>
    </section>
  );
}
