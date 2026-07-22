export interface Phase {
  number: number;
  label: string;
  title: string;
  duration: string;
  color: string;
  dotColor: string;
  borderColor: string;
  bgCard: string;
  learn: string[];
  practice: string[];
  outcome: string;
  outcomeIcon: string;
  iconBg: string;
}

export const phases: Phase[] = [
  {
    number: 1,
    label: "Phase 1",
    title: "Foundations",
    duration: "1–2 months",
    color: "#a78bfa",
    dotColor: "bg-violet-400",
    borderColor: "border-violet-500",
    bgCard: "bg-[#1a1a3e]",
    learn: [
      "What is UX/UI (real examples)",
      "Design thinking basics",
      "UI design fundamentals",
      "Typography, color, spacing",
      "Figma fundamentals",
    ],
    practice: [
      "Recreate 3–5 simple UI screens",
      "Redesign an existing app screen",
      "Build a small style guide",
    ],
    outcome:
      "You'll understand the basics and be able to design clean, modern interfaces.",
    outcomeIcon: "trophy",
    iconBg: "bg-violet-900/60",
  },
  {
    number: 2,
    label: "Phase 2",
    title: "Core UI Skills",
    duration: "2–4 months",
    color: "#60a5fa",
    dotColor: "bg-blue-400",
    borderColor: "border-blue-500",
    bgCard: "bg-[#0f2044]",
    learn: [
      "Layout systems (Grid, Flex)",
      "Visual hierarchy",
      "Components & Auto Layout",
      "Icons & illustration basics",
      "Design systems",
    ],
    practice: [
      "Create a full landing page",
      "Build a reusable UI component library",
      "Redesign a popular website (e.g. Apple, Notion, Telegram)",
    ],
    outcome:
      "You'll be able to design beautiful, consistent, responsive interfaces.",
    outcomeIcon: "monitor",
    iconBg: "bg-blue-900/60",
  },
  {
    number: 3,
    label: "Phase 3",
    title: "UX Fundamentals",
    duration: "3–5 months",
    color: "#2dd4bf",
    dotColor: "bg-teal-400",
    borderColor: "border-teal-500",
    bgCard: "bg-[#0a2a2a]",
    learn: [
      "User research methods",
      "Personas & empathy maps",
      "User journey mapping",
      "Information architecture",
      "Wireframing & user flows",
      "Usability principles",
    ],
    practice: [
      "Conduct mini user research (surveys or interviews)",
      "Create persona + user journey",
      "Design low-fi → high-fi for a real problem",
    ],
    outcome: "You'll think like a UX designer, not just a visual designer.",
    outcomeIcon: "users",
    iconBg: "bg-teal-900/60",
  },
  {
    number: 4,
    label: "Phase 4",
    title: "Advanced UI & Interaction",
    duration: "5–8 months",
    color: "#f59e0b",
    dotColor: "bg-amber-400",
    borderColor: "border-amber-500",
    bgCard: "bg-[#2a1a00]",
    learn: [
      "Interaction design basics",
      "Microinteractions",
      "Animation (Figma Smart Animate)",
      "Mobile app design (iOS & Android)",
      "Accessibility (WCAG basics)",
    ],
    practice: [
      "Design a mobile app (3–8 key screens)",
      "Add microinteractions / prototype",
      "Improve accessibility of your design",
    ],
    outcome:
      "You'll create modern, interactive and user-friendly products.",
    outcomeIcon: "rocket",
    iconBg: "bg-amber-900/60",
  },
  {
    number: 5,
    label: "Phase 5",
    title: "Real Projects & Portfolio",
    duration: "8–15 months",
    color: "#f43f5e",
    dotColor: "bg-rose-400",
    borderColor: "border-rose-500",
    bgCard: "bg-[#2a0a14]",
    learn: [
      "End-to-end product design",
      "Design systems at scale",
      "Dashboard & data-heavy interfaces",
      "Design critique & iteration",
    ],
    practice: [
      "Complete 2–3 full case studies (real or personal projects)",
      "Build a full design system",
      "Publish on Behance / Dribbble / personal site",
    ],
    outcome:
      "You'll have a strong portfolio that shows real skills and problem solving.",
    outcomeIcon: "briefcase",
    iconBg: "bg-rose-900/60",
  },
  {
    number: 6,
    label: "Phase 6",
    title: "Professional Level",
    duration: "15–24 months",
    color: "#c084fc",
    dotColor: "bg-purple-400",
    borderColor: "border-purple-500",
    bgCard: "bg-[#1a0a2e]",
    learn: [
      "Advanced UX strategy",
      "Service & product design",
      "Design leadership basics",
      "Data-driven design (analytics, A/B)",
      "Presentation & storytelling",
    ],
    practice: [
      "Redesign a complex product (e.g. marketplace, fintech, SaaS)",
      "Write deep case studies",
      "Share your work, get feedback, collaborate",
    ],
    outcome:
      "You'll work and think like a senior/professional UX/UI designer.",
    outcomeIcon: "crown",
    iconBg: "bg-purple-900/60",
  },
];

export const tools = [
  { name: "Figma", subtitle: "(main tool)", color: "#f24e1e", icon: "figma" },
  { name: "FigJam", subtitle: "(research)", color: "#ff7262", icon: "figjam" },
  { name: "Notion", subtitle: "(notes)", color: "#ffffff", icon: "notion" },
  { name: "Unsplash", subtitle: "(images)", color: "#111111", icon: "unsplash" },
  { name: "Iconify", subtitle: "(icons)", color: "#1769aa", icon: "iconify" },
  { name: "Coolors", subtitle: "(colors)", color: "#3ecfcf", icon: "coolors" },
];

export const principles = [
  "Practice more than you study (70% practice, 30% theory)",
  "Complete real projects, not just tutorials",
  "Get feedback (communities, teachers, colleagues)",
  "Document your progress (before → after)",
  "Keep improving your portfolio every 3–4 months",
];
