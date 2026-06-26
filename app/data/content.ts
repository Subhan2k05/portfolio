// ============================================================================
//  PORTFOLIO CONTENT — single source of truth
//  Edit everything here. Anything marked  // TODO  is a placeholder for you
//  (Muhammad Subhan) to replace with your own data.
// ============================================================================

export const profile = {
  // The hero name is shown on two lines.
  firstName: "MUHAMMAD",
  lastName: "SUBHAN",
  fullName: "Muhammad Subhan",
  // Small eyebrow above the name.
  title: "Full Stack Software Engineer",
  // The line on the right of the hero.
  tagline:
    "I build resilient, scalable systems that solve complex problems. From messy realities to reliable systems that stay up.",
  email: "subhan.dev.pk@gmail.com", // TODO: confirm this is the address you want public
  socials: {
    linkedin: "https://www.linkedin.com/in/muhammad-subhan-055a352b3/", // TODO
    github: "https://github.com/Subhan2k05", // TODO
  },
  // Three quick-stat blocks under the hero.
  stats: [
    { label: "Experience", value: "6+ month" }, // TODO: your real experience
    { label: "Expertise", value: "Full Stack • DevOps" }, // TODO
    { label: "Location", value: "Pakistan" }, // TODO: confirm
  ],
};

// ── Hero headline typewriter ────────────────────────────────────────────────
// These phrases are typed out one-by-one and loop forever (type → hold →
// delete → next). Use TWO words each: word 1 shows on line 1 (bright),
// word 2 on line 2 (dimmed). Keep words short so they fit the big font.
export const heroPhrases = [
  "MUHAMMAD SUBHAN NAEEM",
  "ASSOICATE SOFTWARE ENGINEER",
  // "SYSTEM ARCHITECT", // TODO: tweak / add your own titles
];

// ── Philosophy ──────────────────────────────────────────────────────────────
export const philosophy =
  "Software engineering is more than writing code; it's about creating maintainable, efficient, and robust structures. I approach every project with a focus on long-term viability and performance optimization."; // TODO: make this yours

// ── Skills (4 columns) ──────────────────────────────────────────────────────
export type SkillGroup = { label: string; skills: string[] };

export const skills: SkillGroup[] = [
  { label: "Core", skills: ["Java", "Spring Boot", "JavaScript", "TypeScript"] },
  { label: "Frontend", skills: ["Next.js", "React.js", "Tailwind", "ShadCN UI"] },
  { label: "Infra", skills: ["Docker","Git","GitHub"] }, // TODO: adjust
  { label: "Data", skills: ["PostgreSQL", "MySQL", "MongoDB", "REST APIs", "JWT"] },
];

// ── Projects (alternating rows; counter is auto) ────────────────────────────
export type Project = {
  name: string;
  subtitle: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  image?: string;
  // The image's real pixel size (open it → Properties → Details). Lets the card
  // show the screenshot at its true shape with no letterbox bars or cropping.
  imageW?: number;
  imageH?: number;
  liveUrl?: string;
  codeUrl?: string;
};

export const projects: Project[] = [
  {
    name: "LETRATE",
    subtitle: "IELTS Testing System",
    year: "2025",
    role: "Full Stack Engineer",
    description:
      "End-to-end IELTS online testing system with a Java Spring Boot backend and Next.js frontend. Handles multi-part listening, reading, writing & speaking modules with banded scoring and an admin dashboard.",
    tech: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Docker", "MongoDB"],
    image: "/CoordinateImage.png", // file lives in /public/CoordinateImage.png
    imageW: 1891,
    imageH: 892,
    liveUrl: "https://www.letrate.com/", // TODO
    codeUrl: "", // TODO
  },
  // TODO: replace the two placeholders below with your real projects.
  {
    name: "AI Expense Tracker",
    subtitle: "Short tagline",
    year: "2025",
    role: "Full Stack Engineer",
    description:
      "TODO: One or two sentences on what it does and the impact (add a metric if you have one).",
    tech: ["Java", "Spring Boot", "Next.js","Docker", "Ollama 3.2", "postgreSQL"],
    codeUrl: "https://github.com/Subhan2k05"
  },
  {
    name: "Customer Support Analytics",
    subtitle: "Short tagline",
    year: "2024",
    role: "Full Stack Engineer",
    description: "TODO: Short description of the project and your role in it.",
    tech: ["Python", "PowerBI","MySQL"],
    codeUrl: "https://github.com/Subhan2k05"
  },
];

// ── Experience ──────────────────────────────────────────────────────────────
export type Job = {
  role: string;
  period: string; // shown as the orange date badge on the right, e.g. "Jan 2026 — Present"
  company: string;
  description: string;
};

export const experience: Job[] = [
  {
    role: "Associate Software Engineer",
    period: "January 2026 — Present", // TODO: set your real start date
    company: "Diversive Technologies",
    description: "I am an Associate Software Engineer at Diversive Technologies with over 6 months of professional experience in designing and developing RESTful APIs using Spring Boot. I have hands-on experience building scalable backend applications, integrating databases, and collaborating closely with frontend teams to deliver high-quality software solutions.",
  },
  {
    role: "InternShip", // TODO: your previous role / internship
    period: "Nov 2025 — Dec 2025", // TODO: real dates, e.g. "Jun 2024 — Dec 2024"
    company: "Diversive Technologies", // TODO
    description: "Built an AI-powered expense automation system using n8n and OpenAI that collects expenses via WhatsApp (text and receipt images). Implemented OCR with Google Cloud Vision to extract and structure receipt data, auto-saving files to Google Drive and records to Google Sheets. Enabled real-time WhatsApp notifications confirming successful expense processing and storage.",
  },
  // TODO: add more past roles by copying a block above.
];

// ── Contact ─────────────────────────────────────────────────────────────────
export const contact = {
  // The big headline. The word matching `accentWord` is highlighted.
  lines: ["LET'S BUILD", "SOMETHING", "VISCERAL."],
  accentWord: "BUILD",
  blurb:
    "Open to new opportunities and interesting projects. Let's discuss how we can work together.",
  // ── Make the form actually send ──────────────────────────────────────────
  // 1. Go to https://web3forms.com  →  enter your email  →  "Create Access Key"
  // 2. They email you a key like "a1b2c3d4-....."  →  paste it below.
  // Messages then arrive in that inbox. This key is safe to expose publicly.
  web3formsKey: "3893bee1-30ae-4441-a986-d16a68920678", // TODO: paste your key here
};
