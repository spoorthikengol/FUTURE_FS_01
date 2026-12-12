export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "AI & Hackathons" | "Databases" | "Engineering & Internship";
  asset: string;
  assetType: "image" | "pdf";
  credentialId?: string;
  verificationUrl?: string;
  verificationLabel?: string;
}

export const certifications: Certification[] = [
  {
    id: "future-interns",
    title: "Full Stack Web Development Internship",
    issuer: "Future Interns",
    date: "Aug – Sep 2026",
    category: "Engineering & Internship",
    asset: "/certificates/future-interns-fullstack.png",
    assetType: "image",
    credentialId: "CIN: FIT/AUG26/FS20901",
  },
  {
    id: "nptel-cpp",
    title: "Programming in Modern C++",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jul – Oct 2026",
    category: "Engineering & Internship",
    asset: "/certificates/nptel-programming-modern-cpp.png",
    assetType: "image",
    credentialId: "Elite · Roll No: NPTEL26CS159S1064800202",
  },
  {
    id: "sql-intermediate",
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    date: "21 Nov 2026",
    category: "Databases",
    asset: "/certificates/sql-intermediate.pdf",
    assetType: "pdf",
    credentialId: "ID: B48999180144",
    verificationUrl: "https://www.hackerrank.com/certificates/b48999180144",
    verificationLabel: "Verify on HackerRank",
  },
  {
    id: "mongodb-vector-search",
    title: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    date: "10 Jul 2026",
    category: "Databases",
    asset: "/certificates/mongodb-vector-search.jpg",
    assetType: "image",
    verificationUrl:
      "https://www.credly.com/badges/af93ddf7-f161-467e-9e4c-7f57d0dfd20",
    verificationLabel: "Verify on Credly",
  },
  {
    id: "mongodb-basics",
    title: "MongoDB Basics for Students",
    issuer: "MongoDB",
    date: "09 Jul 2026",
    category: "Databases",
    asset: "/certificates/mongodb-basics.jpg",
    assetType: "image",
    verificationUrl:
      "https://www.credly.com/badges/2c268919-b24e-4879-98aa-ab7c592e2b65",
    verificationLabel: "Verify on Credly",
  },
  {
    id: "safetynet-ai",
    title: "SafetyNet AI — TechFusion 2.0",
    issuer: "Dayananda Sagar Academy of Technology and Management",
    date: "27–29 Apr 2026",
    category: "AI & Hackathons",
    asset: "/certificates/safetynet-ai.jpg",
    assetType: "image",
  },
  {
    id: "mri-enhancement",
    title: "MRI Enhancement & Segmentation — MedhaDrishti 2K26",
    issuer: "JNNCE · Dept. of ISE & IEEE CS",
    date: "24–25 Jul 2026",
    category: "AI & Hackathons",
    asset: "/certificates/mri-enhancement.jpg",
    assetType: "image",
  },
  {
    id: "sih-2026",
    title: "Smart India Hackathon 2026 – Participation",
    issuer: "J N N College of Engineering (JNNCE)",
    date: "17 Sep 2026",
    category: "AI & Hackathons",
    asset: "/certificates/smart-india-hackathon-2026.webp",
    assetType: "image",
  },
];
