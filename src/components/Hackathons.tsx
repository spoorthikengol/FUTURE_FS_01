import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Calendar, Users } from "lucide-react";
import { hackathonProjects } from "@/data/projects";
import { hackathonParticipations } from "@/data/profile";
import { BUTTON_HOVER, BUTTON_TAP } from "@/lib/motion";
import {
  EditorialSectionHeader,
  LuxuryCard,
} from "./motion/MotionPrimitives";

interface HackathonCardItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  team: string;
  event: string;
  date: string;
  description: string;
  tags: string[];
  accent: "lavender" | "champagne";
  primaryLink?: {
    label: string;
    href: string;
  };
  certificateHref: string;
}

export function Hackathons() {
  const shouldReduceMotion = useReducedMotion();
  const safetynet = hackathonProjects[0];
  const mri = hackathonProjects[1];
  const sih = hackathonParticipations[0];

  const cards: HackathonCardItem[] = [
    {
      id: safetynet?.slug ?? "safetynet-ai",
      index: "01",
      badge: "Team Prototype",
      title: safetynet?.name ?? "SafetyNet AI",
      team: "Neural Experts",
      event: "TechFusion 2.0, DSATM",
      date: "Apr 2026",
      description:
        "AI-powered safety monitoring using Computer Vision and Edge AI — evaluating skeletal movement rather than raw pixels.",
      tags: ["Python", "PyTorch", "MediaPipe", "OpenCV"],
      accent: "lavender",
      primaryLink: safetynet?.links[0]
        ? { label: safetynet.links[0].label, href: safetynet.links[0].href }
        : undefined,
      certificateHref: "/certificates/safetynet-ai.jpg",
    },
    {
      id: mri?.slug ?? "mri-enhancement-segmentation",
      index: "02",
      badge: "Medical AI",
      title: mri?.name ?? "MRI Enhancement & Segmentation",
      team: "ClassOfEquipments",
      event: "MedhaDrishti 2K26 / Yugma TechFest 2.0, JNNCE",
      date: "Jul 2026",
      description:
        "Medical image enhancement and segmentation using AI to improve MRI scan clarity and isolate boundaries.",
      tags: ["Python", "Computer Vision", "Image Processing"],
      accent: "lavender",
      primaryLink: mri?.links[0]
        ? { label: mri.links[0].label, href: mri.links[0].href }
        : undefined,
      certificateHref: "/certificates/mri-enhancement.jpg",
    },
    {
      id: sih?.id ?? "sih-2026",
      index: "03",
      badge: "Participation",
      title: sih?.title ?? "Smart India Hackathon 2026",
      team: "JNNCE Institutional Round",
      event: "JNN College of Engineering, Shivamogga",
      date: "Sep 2026",
      description:
        "Institutional hackathon participation at JNNCE, collaborating on problem framing and solution architecture.",
      tags: ["Institutional Round", "Participation"],
      accent: "champagne",
      certificateHref: "/certificates/smart-india-hackathon-2026.webp",
    },
  ];

  return (
    <section
      id="hackathons"
      className="relative border-b border-border bg-surface/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="06"
          eyebrow="Hackathons"
          title="Collaborative builds & timed hackathon sprints."
          highlightWords={["Collaborative", "sprints"]}
          description="Team prototypes and institutional hackathon participation — separate from my primary solo full-stack project."
          rightMeta="03 HACKATHON RECORDS"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => {
            const isChampagne = card.accent === "champagne";

            return (
              <LuxuryCard key={card.id} delay={idx * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border-strong bg-surface p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#9D86F7]/55 hover:bg-surface-2/80 hover:shadow-[0_18px_42px_rgba(157,134,247,0.12)] sm:p-7">
                  {/* Subtle Top Accent Hairline */}
                  <div
                    aria-hidden="true"
                    className={
                      isChampagne
                        ? "absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E6C68E]/80 via-[#9D86F7]/60 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                        : "absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#9D86F7]/80 via-[#B5A3FA]/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    }
                  />

                  <div>
                    {/* Top Row: Index + Badge + Date */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            isChampagne
                              ? "inline-flex h-6 min-w-[1.75rem] items-center justify-center rounded-md border border-[#E6C68E]/40 bg-[#E6C68E]/12 px-2 font-tag text-xs font-medium text-[#E6C68E]"
                              : "inline-flex h-6 min-w-[1.75rem] items-center justify-center rounded-md border border-[#9D86F7]/40 bg-[#9D86F7]/12 px-2 font-tag text-xs font-medium text-[#B6A4FF]"
                          }
                        >
                          {card.index}
                        </span>
                        <span
                          className={
                            isChampagne
                              ? "font-tag text-xs font-medium uppercase tracking-[0.08em] text-[#E6C68E]"
                              : "font-tag text-xs font-medium uppercase tracking-[0.08em] text-[#B6A4FF]"
                          }
                        >
                          {card.badge}
                        </span>
                      </div>

                      <span className="font-tag text-xs font-normal text-muted">
                        {card.date}
                      </span>
                    </div>

                    {/* Title & Event Info */}
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-soft transition-colors duration-200 group-hover:text-[#E6C68E] sm:text-[1.35rem]">
                      {card.title}
                    </h3>

                    <div className="mt-3 space-y-1.5 text-xs font-medium text-muted">
                      <p className="flex items-center gap-2 text-secondary">
                        <Users size={13} className="shrink-0 text-[#B6A4FF]" />
                        <span>Team: {card.team}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Calendar size={13} className="mt-0.5 shrink-0 text-[#E6C68E]" />
                        <span>{card.event}</span>
                      </p>
                    </div>

                    {/* Concise Focus Description */}
                    <p className="mt-4 text-sm font-normal leading-relaxed text-secondary">
                      {card.description}
                    </p>
                  </div>

                  {/* Verified Tags & Links */}
                  <div className="mt-6 space-y-4 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-[#080A12] px-2.5 py-1 font-tag text-[11px] font-medium text-secondary transition-colors group-hover:border-[#9D86F7]/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {card.primaryLink && (
                        <motion.a
                          href={card.primaryLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="view"
                          data-cursor-label="REPO"
                          whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                          whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#9D86F7]/45 bg-[#9D86F7]/12 px-3.5 py-1.5 text-xs font-semibold text-[#B6A4FF] transition-colors hover:bg-[#9D86F7] hover:text-[#080A12]"
                        >
                          {card.primaryLink.label}
                          <ArrowUpRight size={13} />
                        </motion.a>
                      )}

                      <motion.a
                        href={card.certificateHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="view"
                        data-cursor-label="CERT"
                        whileHover={shouldReduceMotion ? undefined : BUTTON_HOVER}
                        whileTap={shouldReduceMotion ? undefined : BUTTON_TAP}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-bg px-3.5 py-1.5 text-xs font-semibold text-soft transition-colors hover:border-[#E6C68E] hover:text-[#E6C68E]"
                      >
                        <Award size={12} className="text-[#E6C68E]" />
                        Certificate
                        <ArrowUpRight size={12} />
                      </motion.a>
                    </div>
                  </div>
                </article>
              </LuxuryCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
