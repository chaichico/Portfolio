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

export interface BookNote {
  title: string;
  shortTitle: string;
  subtitle: string;
  tag: string;
  note: string;
  palette: "ink" | "leak" | "cream" | "soft" | "rose";
  spineWidth: "sm" | "md" | "lg";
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

export const booksRead: BookNote[] = [
  {
    title: "Reference One — replace with a book, tool, or influence",
    shortTitle: "Reference One",
    subtitle: "A short line about why it matters to you",
    tag: "category · note",
    note: "Replace this with a sentence on what you took from this reference and how it shows up in your work.",
    palette: "leak",
    spineWidth: "md",
  },
  {
    title: "Reference Two — a formative book or resource",
    shortTitle: "Reference Two",
    subtitle: "One-line description goes here",
    tag: "category · note",
    note: "A couple of sentences describing this reference in your own voice. Keep it specific and personal.",
    palette: "cream",
    spineWidth: "lg",
  },
  {
    title: "Reference Three — something you return to",
    shortTitle: "Reference Three",
    subtitle: "Subtitle placeholder",
    tag: "category · note",
    note: "Explain the idea you keep coming back to and where it changed how you work.",
    palette: "soft",
    spineWidth: "sm",
  },
  {
    title: "Reference Four — currently exploring",
    shortTitle: "Reference Four",
    subtitle: "In progress",
    tag: "category · in progress",
    note: "Something you're learning right now. It's fine to note that it's unfinished.",
    palette: "rose",
    spineWidth: "md",
  },
  {
    title: "Reference Five — a methodology or framework",
    shortTitle: "Reference Five",
    subtitle: "How you approach the work",
    tag: "method · process",
    note: "Describe a process or framework that shapes how you plan, build, and ship.",
    palette: "leak",
    spineWidth: "lg",
  },
  {
    title: "Reference Six — a field manual or favourite",
    shortTitle: "Reference Six",
    subtitle: "The practical one",
    tag: "reference · field manual",
    note: "The hands-on resource you actually keep open while working.",
    palette: "ink",
    spineWidth: "lg",
  },
];

export const workLines = ["Experience across", "<em>building real things.</em>"];

export const workItems: WorkItem[] = [
  {
    number: "001",
    title: "Your Most Recent Role",
    titleItalic: "Company / Studio",
    description:
      "One or two sentences describing what you did here — the scope, the tools, and the impact. Keep it concrete and results-oriented.",
    meta: "2026 · Company",
  },
  {
    number: "002",
    title: "An Earlier Role or Project",
    titleItalic: "Company / Client",
    description:
      "Describe another piece of experience: what you built, who it was for, and what you learned or shipped.",
    meta: "2025 · Company",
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
