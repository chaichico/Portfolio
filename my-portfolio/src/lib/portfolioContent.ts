// ─────────────────────────────────────────────────────────────
//  PLACEHOLDER CONTENT — swap every "Your …" / "[ … ]" value for
//  your own. Structure/types are fixed; only the copy is a stand-in.
// ─────────────────────────────────────────────────────────────

export interface NavLink {
  href: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FocusItem {
  name: string;
  src: string;
  alt: string;
}


export interface ToolItem {
  /** Tool / tech name — the big editorial row label. */
  name: string;
  /** Short right-aligned bucket: Design / Build / Motion / Systems / 3D … */
  category: string;
  /** One line revealed on hover — what you actually use it for. */
  note: string;
}

export interface WorkItem {
  number: string;
  title: string;
  titleItalic?: string;
  description: string;
  meta: string;
}

export interface ContactLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface CasePin {
  /** Position over the frame, in percent of frame width/height. */
  x: number;
  y: number;
  /** Which side of the dot the short chip label sits on. */
  side: "left" | "right";
  /** Short mono chip shown next to the pin inside the frame. */
  chip: string;
  /** Margin-note heading. */
  label: string;
  /** Plain-language lens for a project decision. */
  category: string;
  /** Margin-note body — the actual thinking. */
  note: string;
  kind: "threat" | "defense";
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  role: string;
  context: string;
  year: string;
  stack: string[];
  summary: string;
  mobileSummary: string;
  /** Which built-in wireframe visual to render inside the frame. */
  visual: "dashboard" | "architecture";
  /** Mono text in the frame's chrome bar. */
  frameLabel: string;
  /** Verdict stamp text at the end of the scan. */
  stamp: string;
  pins: CasePin[];
}

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#focus", label: "Focus" },
  { href: "#work", label: "Work" },
  { href: "#cases", label: "Projects" },
];

export const aboutLines: string[] = [];

export const aboutStats: StatItem[] = [];

export const focusItems: FocusItem[] = [
  { name: "Discovery", src: "/assets/chair.png", alt: "Placeholder image — replace with your own" },
  { name: "Craft", src: "/assets/flower.png", alt: "Placeholder image — replace with your own" },
  { name: "Systems", src: "/assets/moutainandbird.png", alt: "Placeholder image — replace with your own" },
  { name: "Detail", src: "/assets/bird.png", alt: "Placeholder image — replace with your own" },
  { name: "Delivery", src: "/assets/flowerandbird.png", alt: "Placeholder image — replace with your own" },
];

// TOOLKIT — the tools & tech you reach for, as a big editorial index.
// Swap these for your own stack; keep the notes short (they reveal on hover).
export const toolkit: ToolItem[] = [
  { name: ".NET", category: "Backend", note: "Backend services and web APIs" },
  { name: "Elysia.js", category: "Backend", note: "Fast TypeScript services with Bun" },
  { name: "Vue", category: "Frontend", note: "Reactive interfaces and application UI" },
  { name: "React", category: "Frontend", note: "Component-driven application interfaces" },
  { name: "Next.js", category: "Frontend", note: "Full-stack React applications" },
  { name: "PostgreSQL", category: "Data", note: "Relational data and application queries" },
  { name: "MongoDB", category: "Data", note: "Document-based application data" },
  { name: "Docker", category: "Platform", note: "Consistent development and deployment environments" },
  { name: "GitHub / GitLab Actions", category: "DevOps", note: "Automated testing and delivery workflows" },
];

export const workLines = ["Full-stack work", "<em>from idea to release.</em>"];

export const workItems: WorkItem[] = [
  {
    number: "001",
    title: "Full-stack Web Application Developer",
    titleItalic: "Intern",
    description:
      "Built and supported web applications across the frontend, backend, data, and deployment layers during a one-year internship at the Information Technology Service Center, Chiang Mai University.",
    meta: "1 year · Chiang Mai University",
  },
];

export const caseLines = ["Selected projects,", "<em>and the thinking behind them.</em>"];

export const caseIntro =
  "A couple of selected projects, explained through what you built and the decisions behind it. Replace with your own.";

const caseStudyOne: CaseStudy = {
  id: "project-one",
  number: "01",
  title: "Project One",
  role: "Your Role · What You Did",
  context: "A short line of context for the project",
  year: "2025",
  stack: ["Tool A", "Tool B", "Tool C", "Tool D"],
  summary:
    "A short paragraph about this project: the problem, your role, and what you delivered. Replace with real detail once you have it.",
  mobileSummary: "One-line summary of the project for small screens.",
  visual: "dashboard",
  frameLabel: "your-project.app/dashboard",
  stamp: "Shipped",
  pins: [
    { x: 76, y: 14, side: "left", chip: "STEP 01", label: "First key decision", category: "planning", note: "Explain the first important decision you made and why it mattered.", kind: "defense" },
    { x: 12, y: 38, side: "right", chip: "STEP 02", label: "Second key decision", category: "delivery", note: "Describe another decision — a trade-off, an approach, or a constraint you solved.", kind: "defense" },
    { x: 58, y: 62, side: "right", chip: "STEP 03", label: "Third key decision", category: "implementation", note: "What you built and how the pieces fit together.", kind: "defense" },
    { x: 52, y: 82, side: "left", chip: "STEP 04", label: "The outcome", category: "result", note: "The result: what changed, what shipped, what you learned.", kind: "defense" },
  ],
};

const caseStudyTwo: CaseStudy = {
  id: "project-two",
  number: "02",
  title: "Project Two",
  role: "Your Role · What You Did",
  context: "A short line of context for the project",
  year: "2025",
  stack: ["Tool A", "Tool B", "Tool C", "Tool D"],
  summary:
    "A short paragraph about the second project: the goal, your contribution, and the design or technical decisions you're proud of.",
  mobileSummary: "One-line summary of the second project.",
  visual: "architecture",
  frameLabel: "simplified system flow",
  stamp: "System design",
  pins: [
    { x: 89, y: 29, side: "left", chip: "INPUT", label: "How it starts", category: "entry point", note: "Describe the entry point of the system or user flow.", kind: "threat" },
    { x: 45, y: 49, side: "right", chip: "CORE", label: "The core piece", category: "architecture", note: "The central component and why you designed it this way.", kind: "defense" },
    { x: 75, y: 84, side: "right", chip: "PROCESS", label: "The heavy lifting", category: "workflow", note: "Where the real work happens — the processing, the logic, the async job.", kind: "defense" },
    { x: 34, y: 92, side: "right", chip: "OUTPUT", label: "The result", category: "output", note: "What the system produces and how it reaches the user.", kind: "defense" },
  ],
};

export const caseStudies: CaseStudy[] = [caseStudyOne, caseStudyTwo];

export const contactLines = ["Open to", "<em>new work.</em>"];

export const contactLinks: ContactLink[] = [
  { href: "mailto:you@example.com", label: "you@example.com" },
  { href: "https://www.linkedin.com/in/your-handle", label: "linkedin / your-handle", external: true },
  { href: "https://github.com/your-handle", label: "github / your-handle", external: true },
];
