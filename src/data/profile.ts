export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  org: string;
  role: string;
  period: string;
  credentialId?: string;
  tasks: string[];
  responsibilities: string[];
}

export interface OpenSourceContribution {
  project: string;
  contribution: string;
  summary: string;
  features: string[];
  tech: string[];
  githubUrl: string;
}

export interface HackathonParticipation {
  id: string;
  title: string;
  team: string;
  event: string;
  venue: string;
  date: string;
  focus: string;
  contribution: string;
  learning: string;
}

export interface LearningTopic {
  index: string;
  title: string;
  focus: string;
  description: string;
}

export const education = {
  institution: "JNN College of Engineering (JNNCE)",
  shortInstitution: "JNNCE, Shivamogga",
  program: "Information Science and Engineering",
  status: "Undergraduate Student",
  location: "Shivamogga, Karnataka, India",
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    code: "01 · LANG",
    summary:
      "Core languages for algorithmic problem-solving, backend logic, and typed interfaces.",
    items: ["C", "C++", "Python", "JavaScript / TypeScript"],
  },
  {
    id: "development",
    label: "Development",
    code: "02 · DEV",
    summary:
      "Building responsive client interfaces and structured RESTful backend services.",
    items: ["React", "FastAPI", "REST APIs"],
  },
  {
    id: "databases",
    label: "Databases",
    code: "03 · DATA",
    summary:
      "Relational schema design, querying, and document-oriented storage.",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    code: "04 · INTEL",
    summary:
      "Applied machine learning, pose-based vision systems, and medical imaging workflows.",
    items: ["Machine Learning", "Computer Vision", "Medical AI"],
  },
  {
    id: "tools",
    label: "Tools",
    code: "05 · ENV",
    summary:
      "Version control, collaborative pull requests, and daily development workflow.",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    org: "Future Interns",
    role: "Full Stack Web Development Intern",
    period: "August 2026 – September 2026",
    credentialId: "FIT/AUG26/FS20901",
    tasks: [
      "Task 1 — Professional Portfolio",
      "Task 2 — VeloraCRM",
      "Task 3 — SALORA",
    ],
    responsibilities: [
      "Built and refined a production-style personal developer portfolio using React, TypeScript, Vite, and Tailwind CSS, reviewing and iterating on implementation details.",
      "Implemented responsive layouts across mobile, tablet, and desktop breakpoints alongside structured project case-study views.",
      "Integrated server-side contact form handling with Vercel serverless functions and Resend, added SEO metadata, and managed deployment workflows.",
      "Completed Task 2 (VeloraCRM) and Task 3 (SALORA) as part of the internship deliverables.",
    ],
  },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: "Engineering in Kannada",
    contribution: "Learning Streak Tracking",
    summary:
      "Implemented a client-side learning streak and progress tracking module to help learners stay consistent through daily completions, persistent course state, and visual activity feedback.",
    features: [
      "Daily learning completion tracking",
      "Course progress persistence",
      "Zustand state management",
      "Streak visualization",
      "28-day activity heatmap",
      "Milestone tracking",
    ],
    tech: ["React", "TypeScript", "Zustand"],
    githubUrl: "https://github.com/spoorthikengol",
  },
];

export const hackathonParticipations: HackathonParticipation[] = [
  {
    id: "sih-2026",
    title: "Smart India Hackathon 2026",
    team: "JNNCE Institutional Participation",
    event: "Smart India Hackathon 2026",
    venue: "JNN College of Engineering (JNNCE), Shivamogga",
    date: "September 17, 2026",
    focus: "Problem Framing & Solution Architecture",
    contribution:
      "Participated in the Smart India Hackathon 2026 round hosted at JNNCE, collaborating on problem analysis and technical solution design.",
    learning:
      "Practiced decomposing real-world problem statements into feasible software architectures and communicating technical tradeoffs clearly.",
  },
];

export const currentLearningTopics: LearningTopic[] = [
  {
    index: "01",
    title: "Data Structures and Algorithms (DSA)",
    focus: "Core Foundations · C++",
    description:
      "Actively practicing algorithmic problem solving, complexity analysis, and foundational data structures through consistent implementation in C++.",
  },
  {
    index: "02",
    title: "Machine Learning (ML)",
    focus: "Applied Foundations",
    description:
      "Studying core machine learning concepts, supervised modeling workflows, feature representation, and model evaluation.",
  },
];

export const aboutHighlights = [
  "Information Science & Engineering student at JNNCE",
  "Focused on practical full-stack software & applied AI/ML",
  "Continuous growth through projects, DSA, ML, and open source",
];
