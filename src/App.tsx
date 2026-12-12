import { Helmet } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { site } from "@/data/site";

import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TechnicalExpertise } from "@/components/TechnicalExpertise";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { Experience } from "@/components/Experience";
import { OpenSource } from "@/components/OpenSource";
import { Hackathons } from "@/components/Hackathons";
import { Certifications } from "@/components/Certifications";
import { CurrentLearning } from "@/components/CurrentLearning";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AskSpoorthiAI } from "@/components/AskSpoorthiAI";

const pageTitle = `${site.name} — Software Developer, AI/ML & Full Stack`;

const pageDescription =
  "Portfolio of Spoorthi K P — Information Science & Engineering student at JNNCE building full-stack applications and applied AI/ML projects, featuring MediMind AI alongside collaborative hackathon work and open-source contributions.";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="author" content={site.name} />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#080A12" />
        <link rel="canonical" href={site.siteUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={site.siteUrl} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:image" content={`${site.siteUrl}/og_image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Spoorthi K P — Software Developer, AI/ML Enthusiast & Full Stack Developer"
        />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${site.siteUrl}/og_image.png`} />
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#E6C68E] focus:px-4 focus:py-2 focus:font-tag focus:text-xs focus:font-semibold focus:text-[#080A12]"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Nav />

      <main id="main-content">
        <Hero />
        <About />
        <TechnicalExpertise />
        <ProjectsShowcase />
        <Experience />
        <OpenSource />
        <Hackathons />
        <Certifications />
        <CurrentLearning />
        <Contact />
      </main>

      <Footer />
      <AskSpoorthiAI />
    </MotionConfig>
  );
}

export default App;
