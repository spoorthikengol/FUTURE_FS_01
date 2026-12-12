import { site } from "./site";
import { featuredProject, hackathonProjects } from "./projects";
import {
  education,
  experience,
  skillCategories,
  currentLearningTopics,
  openSourceContributions,
  hackathonParticipations,
} from "./profile";

export interface AssistantTopic {
  id: string;
  keywords: string[];
  answer: string;
}

const safetynet = hackathonProjects.find((p) => p.slug === "safetynet-ai");
const mri = hackathonProjects.find(
  (p) => p.slug === "mri-enhancement-segmentation"
);

export const assistantTopics: AssistantTopic[] = [
  {
    id: "identity",
    keywords: [
      "who is spoorthi",
      "who is spoorthi k p",
      "who are you",
      "about spoorthi",
      "tell me about spoorthi",
    ],
    answer: `${site.name} is an ${education.program} student at ${education.institution}. ${site.positioning}. Her main project is ${featuredProject.name}, alongside collaborative hackathon builds, an internship at Future Interns, and an open-source contribution to Engineering in Kannada.`,
  },
  {
    id: "education",
    keywords: [
      "education",
      "college",
      "university",
      "study",
      "studies",
      "jnnce",
      "ise",
      "information science",
      "where does spoorthi study",
    ],
    answer: `Spoorthi is an ${education.status.toLowerCase()} in ${education.program} at ${education.institution}.`,
  },
  {
    id: "main-project",
    keywords: [
      "main project",
      "featured project",
      "flagship project",
      "primary project",
      "what is spoorthi's main project",
      "what is her main project",
      "projects",
      "project",
      "portfolio projects",
      "what has spoorthi built",
      "what has she built",
    ],
    answer: `Spoorthi's only main / featured project is ${featuredProject.name} (${featuredProject.category}) — "${featuredProject.tagline}" In addition to ${featuredProject.name}, she has collaborated on two team hackathon projects: SafetyNet AI and MRI Enhancement & Segmentation.`,
  },
  {
    id: "medimind",
    keywords: [
      "medimind",
      "medimind ai",
      "medical ai",
      "healthcare project",
      "medical report",
      "what is medimind",
      "tell me about medimind",
    ],
    answer: `${featuredProject.name} is Spoorthi's main full-stack AI/ML project (${featuredProject.tech.join(", ")}). It helps users understand medical reports through PDF report analysis, terminology simplification, health scoring, disease-risk prediction, report history, personalized insights, and an AI health assistant. It is an informational tool and does not diagnose disease or replace a medical professional.`,
  },
  {
    id: "hackathons",
    keywords: [
      "hackathon",
      "hackathons",
      "hackathon projects",
      "hackathon work",
      "which projects are hackathon",
      "safetynet",
      "safety net",
      "neural experts",
      "techfusion",
      "mri",
      "mri project",
      "medical imaging",
      "image segmentation",
      "classofequipments",
      "medhadrishti",
      "yugma",
      "smart india hackathon",
      "sih",
      "role in the hackathon",
      "role in hackathon",
    ],
    answer:
      `Spoorthi collaborated on two team hackathon projects (not solo main projects): ` +
      `(1) ${safetynet?.name} with ${safetynet?.team} at ${safetynet?.event} (${safetynet?.institution}) — where she contributed to human-pose-based activity analysis, anomaly-risk scoring (Normal, Suspicious, Critical), and the privacy-conscious skeletal approach; ` +
      `(2) ${mri?.name} with ${mri?.team} at ${mri?.event} (${mri?.institution}) — where she participated in building the MRI enhancement and segmentation workflow. ` +
      `She also participated in ${hackathonParticipations[0]?.title} at ${hackathonParticipations[0]?.venue}.`,
  },
  {
    id: "open-source",
    keywords: [
      "open source",
      "engineering in kannada",
      "kannada",
      "streak",
      "zustand",
      "heatmap",
      "pull request",
      "contribution",
      "open-source",
    ],
    answer: openSourceContributions
      .map(
        (item) =>
          `For ${item.project}, Spoorthi contributed ${item.contribution}: ${item.features.join(", ")}.`
      )
      .join(" "),
  },
  {
    id: "tech-stack",
    keywords: [
      "tech stack",
      "technology",
      "technologies",
      "skills",
      "programming languages",
      "languages",
      "databases",
      "tools",
      "what technologies does she work with",
      "what technologies does she use",
    ],
    answer: `${skillCategories
      .map((group) => `${group.label}: ${group.items.join(", ")}`)
      .join(" | ")}.`,
  },
  {
    id: "learning",
    keywords: [
      "currently learning",
      "learning",
      "studying now",
      "what is she learning",
      "what is spoorthi learning",
      "what is she currently learning",
      "dsa",
      "machine learning",
    ],
    answer: `Spoorthi is currently learning ${currentLearningTopics
      .map((t) => t.title)
      .join(" and ")}.`,
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "work experience",
      "internship",
      "internships",
      "future interns",
      "veloracrm",
      "salora",
    ],
    answer: experience
      .map(
        (entry) =>
          `${entry.role} at ${entry.org} (${entry.period}). Completed tasks: ${entry.tasks.join(", ")}.`
      )
      .join(" "),
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "reach her",
      "get in touch",
      "hire her",
      "linkedin",
      "github",
      "resume",
    ],
    answer: `You can reach Spoorthi at ${site.email}, explore her GitHub (${site.github}), connect on LinkedIn (${site.linkedin}), or view her resume directly from the portfolio.`,
  },
];

export const fallbackAnswer =
  "I don't have verified information about that in Spoorthi's portfolio. You can ask about MediMind AI (her main project), her hackathon projects (SafetyNet AI and MRI Enhancement & Segmentation), her Future Interns internship, her Engineering in Kannada open-source contribution, her tech stack, or her current learning (DSA and ML).";

export const suggestedQuestions = [
  "What is Spoorthi's main project?",
  "What is MediMind AI?",
  "Which projects are hackathon works?",
  "What was her role in the hackathon projects?",
  "What technologies does she work with?",
  "What is she currently learning?",
  "What internship experience does she have?",
  "What open-source contribution has she made?",
];
