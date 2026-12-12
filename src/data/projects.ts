export interface CaseStudyStep {
  number: string;
  heading: string;
  body: string[];
}

export interface ArchitectureLayer {
  layer: string;
  component: string;
  detail: string;
}

export interface FeaturedProject {
  slug: string;
  number: string;
  name: string;
  category: string;
  contextLabel: string;
  tagline: string;
  summary: string;
  tech: string[];
  features: string[];
  architecture: ArchitectureLayer[];
  caseStudy: CaseStudyStep[];
  links: { label: string; href: string }[];
  liveDemoNote?: string;
  boundaryNote?: string;
}

export interface HackathonProject {
  slug: string;
  number: string;
  name: string;
  category: string;
  team: string;
  event: string;
  institution: string;
  date: string;
  contextLabel: string;
  tagline: string;
  summary: string;
  verifiedContribution: string;
  tech: string[];
  pipeline: string[];
  caseStudy: CaseStudyStep[];
  links: { label: string; href: string }[];
  boundaryNote?: string;
}

export const featuredProject: FeaturedProject = {
  slug: "medimind-ai",
  number: "01",
  name: "MediMind AI",
  category: "AI / Healthcare / Full Stack",
  contextLabel: "Main Project · Full-Stack AI Healthcare Application",
  tagline: "Making complex medical information easier to understand.",
  summary:
    "My primary full-stack AI/ML project — an AI-powered healthcare assistant and web dashboard that helps people understand their medical reports by combining PDF report analysis, health scoring, disease-risk prediction, report history, and an AI health assistant.",
  tech: ["Python", "FastAPI", "React", "PostgreSQL", "AI/ML"],
  features: [
    "Medical PDF report analysis",
    "Health scoring",
    "Disease-risk prediction",
    "AI health assistant",
    "Report history",
    "Personalized insights",
    "Medical information simplification",
  ],
  architecture: [
    {
      layer: "01 · Client Interface",
      component: "React Web Dashboard",
      detail:
        "Handles PDF report upload, displays simplified report breakdowns, health score visualization, risk indicators, report history, and interactive Q&A with the AI health assistant.",
    },
    {
      layer: "02 · API & Orchestration",
      component: "FastAPI Backend (Python)",
      detail:
        "Exposes REST endpoints for document ingestion, medical terminology simplification, health score computation, risk estimation, and assistant query routing.",
    },
    {
      layer: "03 · Intelligence Layer",
      component: "PDF Analysis & AI/ML Modules",
      detail:
        "Parses uploaded medical PDFs, extracts key parameters, evaluates risk signals, computes an interpretable health score, and generates personalized plain-language insights.",
    },
    {
      layer: "04 · Persistence",
      component: "PostgreSQL Database",
      detail:
        "Stores user report history, extracted analysis summaries, health scores, and longitudinal insights for quick review across sessions.",
    },
  ],
  caseStudy: [
    {
      number: "01",
      heading: "Problem",
      body: [
        "Medical reports are written in clinical shorthand for specialists, leaving patients confronting dense terminology, lab values, and reference ranges that are difficult to interpret on their own.",
      ],
    },
    {
      number: "02",
      heading: "Motivation",
      body: [
        "I wanted to build a practical application where AI directly improves everyday comprehension — bridging the gap between raw diagnostic documents and clear, accessible explanations without replacing medical professionals.",
      ],
    },
    {
      number: "03",
      heading: "Solution",
      body: [
        "MediMind AI unifies medical PDF report parsing, terminology simplification, health scoring, disease-risk prediction, report history tracking, and an AI health assistant inside one cohesive web dashboard.",
      ],
    },
    {
      number: "04",
      heading: "Architecture",
      body: [
        "Designed with a decoupled React frontend communicating over REST APIs with a Python FastAPI backend, backed by PostgreSQL for structured report history and AI/ML analysis pipelines for report interpretation.",
      ],
    },
    {
      number: "05",
      heading: "Technology Choices",
      body: [
        "Python and FastAPI provide a clean foundation for PDF processing and ML integration; React powers the interactive dashboard; PostgreSQL handles relational persistence for historical reports and health scores.",
      ],
    },
    {
      number: "06",
      heading: "Important Features",
      body: [
        "Supports medical PDF upload and analysis, plain-language terminology simplification, health score generation, disease-risk prediction flags, report history management, personalized insights, and follow-up Q&A via the AI health assistant.",
      ],
    },
    {
      number: "07",
      heading: "Implementation",
      body: [
        "Built and integrated the frontend dashboard, FastAPI endpoints, database schemas, and AI-powered report analysis workflows, then deployed the web application on Render for live access.",
      ],
    },
    {
      number: "08",
      heading: "Challenges",
      body: [
        "Translating unstructured medical PDF layouts into consistent, readable insights while maintaining clear informational boundaries so users understand the tool supports comprehension rather than clinical diagnosis.",
      ],
    },
    {
      number: "09",
      heading: "My Contribution",
      body: [
        "Built and integrated the full-stack application end-to-end — combining AI-assisted coding workflows with manual review and refinement across FastAPI endpoints, PostgreSQL persistence, the React dashboard, and Render deployment.",
      ],
    },
    {
      number: "10",
      heading: "Future Improvements",
      body: [
        "Expanding longitudinal trend comparisons across multiple historical reports, adding richer visual parameter explanations, and refining structured extraction accuracy for diverse lab report formats.",
      ],
    },
  ],
  links: [
    {
      label: "Repository",
      href: "https://github.com/spoorthikengol/MediMind-AI",
    },
    {
      label: "Live Demo",
      href: "https://medimind-ai-frontend-web.onrender.com",
    },
  ],
  liveDemoNote: "Hosted on Render · First cold-start load may take a moment",
  boundaryNote:
    "Informational boundary: MediMind AI is designed to make existing medical reports easier to understand. It does not diagnose disease or replace a qualified medical professional.",
};

export const hackathonProjects: HackathonProject[] = [
  {
    slug: "safetynet-ai",
    number: "01",
    name: "SafetyNet AI",
    category: "Computer Vision / Edge AI / Physical Security",
    team: "Team Neural Experts",
    event: "TechFusion 2.0",
    institution: "DSATM, Bengaluru",
    date: "April 27–29, 2026",
    contextLabel: "Collaborative Hackathon Project · Team Neural Experts · TechFusion 2.0 (DSATM, Bengaluru)",
    tagline: "Reading movement, not faces — anomaly detection without raw pixels.",
    summary:
      "A collaborative hackathon prototype built with Team Neural Experts during TechFusion 2.0 at DSATM, Bengaluru. Rather than analyzing raw facial pixels, the system evaluates human skeletal movement over time to flag unusual activity in school and retail environments.",
    verifiedContribution:
      "Worked with teammates on human-pose-based activity analysis, anomaly-risk tiering (Normal, Suspicious, Critical), and supporting the privacy-conscious skeletal design rather than identifiable video pixels.",
    tech: ["Python", "PyTorch", "MediaPipe", "OpenCV", "Gradio"],
    pipeline: [
      "Video Stream",
      "MediaPipe Pose Extraction",
      "Kinematic Feature Engineering",
      "BiLSTM + Attention (30-Frame Window)",
      "Optical-Flow Fallback",
      "Risk Tier + SHA-256 Archive",
    ],
    caseStudy: [
      {
        number: "01",
        heading: "Problem & Privacy Gap",
        body: [
          "Conventional CCTV monitoring is reactive and pixel-heavy — storing identifiable faces and memorizing static backgrounds while requiring review after an incident occurs.",
        ],
      },
      {
        number: "02",
        heading: "Solution & Skeletal Pipeline",
        body: [
          "The team pipeline extracts human skeletal landmarks with MediaPipe Pose and engineers movement features (joint velocities, body geometry, and motion dynamics) instead of passing raw pixels to the classifier.",
        ],
      },
      {
        number: "03",
        heading: "Temporal Modeling & Fallback",
        body: [
          "A rolling 30-frame sequence of movement features is scored by a PyTorch bidirectional LSTM with attention, paired with an optical-flow fallback when occluded frames disrupt pose tracking.",
        ],
      },
      {
        number: "04",
        heading: "My Verified Contribution",
        body: [
          "Contributed collaboratively as part of Team Neural Experts on human-pose activity analysis, risk-level scoring (Normal, Suspicious, Critical), and the privacy-conscious skeletal approach (team repository hosted on a teammate's GitHub account).",
        ],
      },
    ],
    links: [
      {
        label: "Team Repository",
        href: "https://github.com/shsumukha381-ui/NEURALNETWROKS",
      },
    ],
    boundaryNote:
      "Collaborative hackathon prototype built with Team Neural Experts (repository hosted on a teammate's GitHub account), not an independent solo project or production deployment.",
  },

  {
    slug: "mri-enhancement-segmentation",
    number: "02",
    name: "MRI Enhancement & Segmentation",
    category: "Computer Vision / Medical AI",
    team: "Team ClassOfEquipments",
    event: "MedhaDrishti 2K26 / Yugma TechFest 2.0",
    institution: "JNNCE, Shivamogga",
    date: "July 24–25, 2026",
    contextLabel: "Collaborative Hackathon Project · Team ClassOfEquipments · MedhaDrishti 2K26 (JNNCE)",
    tagline: "Sharper scans, clearer boundaries.",
    summary:
      "A collaborative 24-hour hackathon medical-imaging project built with Team ClassOfEquipments during MedhaDrishti 2K26 (Yugma TechFest 2.0) at JNNCE, applying image enhancement and computer vision segmentation techniques to MRI scans.",
    verifiedContribution:
      "Participated as part of Team ClassOfEquipments to develop the MRI enhancement and segmentation workflow, applying image-processing and computer-vision techniques to improve scan clarity and isolate structures of interest.",
    tech: ["Python", "Computer Vision", "Image Processing"],
    pipeline: [
      "Raw MRI Scan",
      "Contrast & Clarity Enhancement",
      "Structural Segmentation",
      "Boundary Output",
    ],
    caseStudy: [
      {
        number: "01",
        heading: "Problem",
        body: [
          "Raw medical scans can suffer from low local contrast or noise that obscures fine tissue boundaries needed during visual inspection.",
        ],
      },
      {
        number: "02",
        heading: "Team Approach",
        body: [
          "Built a two-stage medical-imaging workflow that first enhances scan clarity and contrast, then applies segmentation techniques to isolate target structures cleanly.",
        ],
      },
      {
        number: "03",
        heading: "Technologies & Implementation",
        body: [
          "Applied Python image preprocessing, contrast enhancement filtering, and segmentation steps within the 24-hour hackathon sprint.",
        ],
      },
      {
        number: "04",
        heading: "My Contribution & Learning",
        body: [
          "Collaborated with Team ClassOfEquipments on the scan enhancement and segmentation workflow, learning firsthand how preprocessing quality governs downstream segmentation boundaries.",
        ],
      },
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/spoorthikengol/AI-Medical-imaging",
      },
    ],
  },
];
