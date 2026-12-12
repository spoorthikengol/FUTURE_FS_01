import { featuredProject } from "@/data/projects";
import { EditorialSectionHeader } from "./motion/MotionPrimitives";
import { MediMindShowcase } from "./projects/MediMindShowcase";

export function ProjectsShowcase() {
  return (
    <section id="projects" className="relative border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialSectionHeader
          index="03"
          eyebrow="Featured Project"
          title="MediMind AI — my primary full-stack AI/ML build."
          highlightWords={["MediMind", "primary"]}
          description="My central engineering project focused on turning complex medical reports into clear, structured insights — distinct from the collaborative hackathon prototypes presented below."
          rightMeta="01 MAIN PROJECT"
        />

        <div className="mt-14">
          <MediMindShowcase project={featuredProject} />
        </div>
      </div>
    </section>
  );
}
