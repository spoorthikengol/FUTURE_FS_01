import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  BUTTON_HOVER,
  BUTTON_TAP,
  EDITORIAL_EASE,
  LUXURY_SPRING,
} from "@/lib/motion";
import { Magnetic } from "./motion/MotionPrimitives";

const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "expertise", label: "Expertise", href: "#expertise" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "open-source", label: "Open Source", href: "#open-source" },
  { id: "certifications", label: "Certificates", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "top",
      "about",
      "expertise",
      "projects",
      "experience",
      "open-source",
      "hackathons",
      "certifications",
      "learning",
      "contact",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const sectionFallbackMap: Record<string, string> = {
      hackathons: "open-source",
      learning: "certifications",
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          const id = visible[0].target.id;
          setActiveId(sectionFallbackMap[id] ?? id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6",
          scrolled
            ? "border-border-strong bg-[#080A12]/88 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "border-border/70 bg-[#101424]/60 backdrop-blur-md"
        )}
      >
        {/* Monogram / Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#9D86F7]/40 bg-[#9D86F7]/15 font-tag text-xs font-semibold text-[#E6C68E] transition-transform duration-200 group-hover:scale-105">
            SK
          </span>
          <span className="tracking-[0.03em]">{site.shortName}</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 font-body text-[13px] font-medium tracking-[0.01em] transition-colors duration-200",
                    isActive
                      ? "text-ink"
                      : "text-secondary hover:text-ink after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#E6C68E]/80 after:transition-transform after:duration-200 hover:after:scale-x-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        shouldReduceMotion ? { duration: 0 } : LUXURY_SPRING
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-[#9D86F7]/45 bg-[#9D86F7]/15 shadow-[0_0_16px_rgba(157,134,247,0.16)]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Magnetic strength={0.2}>
            <motion.a
              href={site.resumePath}
              target="_blank"
              rel="noreferrer"
              data-cursor="view"
              data-cursor-label="PDF"
              whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
              whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#E6C68E]/45 bg-[#E6C68E]/10 px-4 py-1.5 font-tag text-xs font-semibold uppercase tracking-[0.08em] text-[#E6C68E] transition-colors duration-200 hover:border-[#E6C68E] hover:bg-[#E6C68E] hover:text-[#080A12]"
            >
              Resume
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
          </Magnetic>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setOpen((curr) => !curr)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation-drawer"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-ink transition-colors hover:border-border-strong lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="mt-2 overflow-hidden rounded-2xl border border-border-strong bg-[#080A12]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, index) => {
                const isActive = activeId === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.2 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors",
                        isActive
                          ? "bg-[#9D86F7]/15 text-ink"
                          : "text-muted hover:bg-surface hover:text-ink"
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="font-tag text-xs font-semibold text-[#B5A3FA]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-border pt-4">
              <a
                href={site.resumePath}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#9D86F7] px-4 py-3 font-tag text-xs font-semibold uppercase tracking-[0.12em] text-[#080A12]"
              >
                View Resume (PDF)
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
