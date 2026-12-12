import {
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  CARD_HOVER,
  CARD_TRANSITION,
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function RevealBlock({
  children,
  delay = 0,
  className,
  y = 20,
}: RevealBlockProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LuxuryCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  hover?: boolean;
}

export function LuxuryCard({
  children,
  className,
  delay = 0,
  y = 20,
  hover = true,
}: LuxuryCardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={hover ? CARD_HOVER : undefined}
      viewport={VIEWPORT_ONCE}
      transition={{
        opacity: { duration: 0.6, delay, ease: EDITORIAL_EASE },
        y: { duration: 0.6, delay, ease: EDITORIAL_EASE },
        scale: CARD_TRANSITION,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

export function AmbientBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        animate={{
          x: ["-3%", "3%", "-3%"],
          y: ["-2%", "2.5%", "-2%"],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full opacity-55 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(157, 134, 247, 0.14) 0%, rgba(157, 134, 247, 0.04) 45%, transparent 72%)",
        }}
      />
      <motion.div
        animate={{
          x: ["2%", "-3%", "2%"],
          y: ["2%", "-2%", "2%"],
          scale: [1.03, 0.98, 1.03],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-36 right-[-8rem] h-[28rem] w-[28rem] rounded-full opacity-45 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(230, 198, 142, 0.08) 0%, rgba(157, 134, 247, 0.05) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  immediate?: boolean;
}

export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  highlightWords = [],
  highlightClassName = "text-[#E6C68E]",
  immediate = false,
}: WordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,—]/g, "");
          const isHighlight = highlightWords.includes(clean);
          return (
            <span
              key={`${word}-${idx}`}
              className={isHighlight ? highlightClassName : undefined}
            >
              {word}
              {idx < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => {
        const clean = word.replace(/[.,—]/g, "");
        const isHighlight = highlightWords.includes(clean);

        return (
          <span key={`${word}-${index}`} className="inline">
            <span className="inline-block overflow-hidden align-bottom px-[0.04em] -mx-[0.04em] pb-[0.08em]">
              <motion.span
                className={cn(
                  "inline-block will-change-transform",
                  isHighlight && highlightClassName
                )}
                initial={{ y: "105%", opacity: 0 }}
                {...(immediate
                  ? { animate: { y: "0%", opacity: 1 } }
                  : {
                      whileInView: { y: "0%", opacity: 1 },
                      viewport: { once: true, amount: 0.35 },
                    })}
                transition={{
                  duration: 0.62,
                  delay: delay + index * stagger,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(true);

  const x = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      if (canHover) setCanHover(false);
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (shouldReduceMotion || !canHover) {
    return <div className={cn("inline-block", className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn("inline-block will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

interface EditorialSectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlightWords?: string[];
  description?: string;
  rightMeta?: string;
}

export function EditorialSectionHeader({
  index,
  eyebrow,
  title,
  highlightWords = [],
  description,
  rightMeta,
}: EditorialSectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 min-w-[2.1rem] items-center justify-center rounded-md border border-[#9D86F7]/45 bg-[#9D86F7]/15 px-2.5 font-tag text-xs font-medium text-[#B6A4FF]">
            {index}
          </span>
          <span className="font-tag text-xs font-medium uppercase tracking-[0.14em] text-[#B6A4FF]">
            {eyebrow}
          </span>
        </div>

        {rightMeta && (
          <span className="font-tag text-xs font-normal uppercase tracking-[0.1em] text-muted">
            {rightMeta}
          </span>
        )}
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: "left" }}
        className="h-px w-24 bg-[#E6C68E]"
      />

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <h2 className="editorial-heading font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[2.85rem]">
          <WordReveal text={title} highlightWords={highlightWords} />
        </h2>

        {description && (
          <RevealBlock delay={0.12} y={14}>
            <p className="max-w-md text-sm font-normal leading-relaxed text-muted sm:text-[15px]">
              {description}
            </p>
          </RevealBlock>
        )}
      </div>
    </div>
  );
}
