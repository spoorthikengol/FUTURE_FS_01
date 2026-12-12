import { useRef, type MouseEvent as ReactMouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { education, currentLearningTopics } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { EDITORIAL_EASE, BUTTON_HOVER, BUTTON_TAP } from "@/lib/motion";
import { AmbientBackdrop, Magnetic, WordReveal } from "./motion/MotionPrimitives";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(157, 134, 247, 0.11), transparent 68%)`;

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-border bg-tech-grid pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pt-28"
    >
      {/* Subtle ambient Midnight Luxury gradient drift */}
      <AmbientBackdrop />

      {/* Interactive lavender spotlight */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      {/* Subtle architectural diagonal hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top editorial telemetry bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C68E]/35 bg-[#E6C68E]/10 px-3.5 py-1 font-tag text-xs font-medium uppercase tracking-[0.1em] text-[#E6C68E]">
              <span className="relative flex h-1.5 w-1.5">
                {!shouldReduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C68E] opacity-75" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E6C68E]" />
              </span>
              {site.status}
            </span>

            <span className="font-tag text-xs font-normal uppercase tracking-[0.1em] text-muted">
              {education.shortInstitution} · {education.program}
            </span>
          </div>

          <span className="hidden items-center gap-2 font-tag text-xs font-normal uppercase tracking-[0.12em] text-muted md:inline-flex">
            <span>PORTFOLIO</span>
            <span aria-hidden="true" className="text-[#9D86F7]">·</span>
            <span>EDITION 2026</span>
          </span>
        </motion.div>

        {/* Split-screen Asymmetric Hero */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:mt-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* LEFT: Editorial Typography & CTAs */}
          <div>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#B6A4FF] sm:text-[13px]"
            >
              {site.name} — {site.positioning}
            </motion.p>

            {/* Primary Display Headline */}
            <h1 className="editorial-heading mt-5 font-display text-[clamp(1.85rem,5vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
              <WordReveal
                text="Software engineered for clarity, intelligence & real-world utility."
                highlightWords={["clarity", "intelligence"]}
                delay={0.12}
                stagger={0.04}
                immediate
              />
            </h1>

            {/* Introduction */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-2xl text-base font-normal leading-relaxed text-secondary sm:text-[1.125rem]"
            >
              I'm <span className="font-medium text-soft">{site.name}</span>, an{" "}
              <span className="font-medium text-soft">Information Science and Engineering</span>{" "}
              student at <span className="font-medium text-soft">JNN College of Engineering (JNNCE)</span>.
              I build practical full-stack web products and applied AI/ML
              applications — led by <span className="font-medium text-soft">MediMind AI</span>,
              alongside collaborative hackathon work and open-source contributions.
            </motion.p>

            {/* CTA Cluster */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <motion.a
                  href="#projects"
                  data-cursor="project"
                  data-cursor-label="WORK"
                  whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                  whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#9D86F7] px-6 py-3.5 text-sm font-semibold text-[#080A12] shadow-[0_8px_28px_rgba(157,134,247,0.28)] transition-[background-color,box-shadow] duration-200 hover:bg-[#B5A3FA] hover:shadow-[0_12px_36px_rgba(157,134,247,0.42)]"
                >
                  Explore Projects
                  <ArrowDownRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </motion.a>
              </Magnetic>

              <Magnetic>
                <motion.a
                  href={site.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="view"
                  data-cursor-label="RESUME"
                  whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                  whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                  className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-[border-color,color,box-shadow] duration-200 hover:border-[#E6C68E] hover:text-[#E6C68E] hover:shadow-[0_8px_24px_rgba(230,198,142,0.12)]"
                >
                  <Download size={15} />
                  Resume
                  <ArrowUpRight
                    size={14}
                    className="opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </motion.a>
              </Magnetic>

              <div className="flex items-center gap-2.5 sm:ml-2">
                <motion.a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Spoorthi K P on GitHub"
                  title="GitHub"
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.05 }}
                  whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-muted transition-[border-color,color,box-shadow] duration-200 hover:border-[#9D86F7] hover:text-ink hover:shadow-[0_6px_18px_rgba(157,134,247,0.2)]"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                </motion.a>

                <motion.a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Spoorthi K P on LinkedIn"
                  title="LinkedIn"
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.05 }}
                  whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-muted transition-[border-color,color,box-shadow] duration-200 hover:border-[#9D86F7] hover:text-ink hover:shadow-[0_6px_18px_rgba(157,134,247,0.2)]"
                >
                  <LinkedinIcon className="h-[18px] w-[18px]" />
                </motion.a>
              </div>
            </motion.div>

            {/* Current Learning Focus Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.52, ease: EDITORIAL_EASE }}
              className="mt-11 border-t border-border pt-6"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="font-tag text-xs font-medium uppercase tracking-[0.12em] text-[#B6A4FF]">
                  Currently Learning
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {currentLearningTopics.map((topic) => (
                    <a
                      key={topic.index}
                      href="#learning"
                      className="rounded-md border border-border bg-surface/80 px-3 py-1 font-tag text-xs font-normal text-secondary transition-colors hover:border-[#9D86F7]/50 hover:text-ink"
                    >
                      {topic.title}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Concept 03 — Geometric Arch Portrait with Offset Lavender Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
            className="relative mx-auto w-full max-w-[288px] pt-6 sm:max-w-[312px] lg:mx-0 lg:ml-auto xl:max-w-[348px]"
          >
            {/* Subtle Champagne Telemetry Marker (Cleanly Above Portrait) */}
            <div className="mb-2.5 flex items-center justify-end pr-3">
              <div className="inline-flex items-center gap-2 font-tag text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C68E]">
                <span className="relative flex h-1.5 w-1.5">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C68E] opacity-75" />
                  )}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E6C68E]" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span>SKP</span>
                  <span aria-hidden="true" className="text-[#9D86F7]">·</span>
                  <span>01</span>
                </span>
              </div>
            </div>

            {/* Arch Frame Stage (No Overlaid Info Strip on Photo) */}
            <div className="group/arch relative pr-3">
              <div className="relative">
                {/* Offset Lavender Architectural Arch Backplate with Subtle Motion */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-3 -translate-y-3 transition-transform duration-500 ease-out group-hover/arch:translate-x-3.5 group-hover/arch:-translate-y-3.5"
                >
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, 3, 0], x: [0, 2, 0] }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="h-full w-full [border-radius:50%_50%_1.25rem_1.25rem/46%_46%_1.25rem_1.25rem] border border-[#9D86F7]/45 bg-[#101424]/55 will-change-transform"
                  />
                </div>

                {/* Main Geometric Arch Portrait */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="relative isolate aspect-[11/12] overflow-hidden [border-radius:50%_50%_1.25rem_1.25rem/46%_46%_1.25rem_1.25rem] border border-white/15 bg-surface shadow-[0_24px_75px_rgba(0,0,0,0.65)] will-change-transform"
                >
                  <img
                    src="/spoorthi.jpg"
                    alt="Spoorthi K P — Software Developer and AI/ML Enthusiast"
                    loading="eager"
                    className="block h-full w-full object-cover object-[80%_top] transition-transform duration-700 ease-out group-hover/arch:scale-[1.03]"
                  />
                </motion.div>
              </div>
            </div>

            {/* Information Strip Placed Completely Below the Photograph */}
            <div className="mt-4 mr-3 flex items-center justify-between gap-3 rounded-2xl border border-border-strong bg-surface/90 px-4 py-3 backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-tag text-xs font-normal uppercase tracking-[0.1em] text-muted">
                  JNNCE · B.E. ISE
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-semibold text-soft">
                  {site.name}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[#9D86F7]/40 bg-[#9D86F7]/15 px-3 py-1 font-tag text-xs font-medium text-[#B6A4FF]">
                MediMind AI
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
