/** All personal content lives here. null means not provided, never a fake link. */
export const profile = {
  name: "Lorena Elena Mohanu",
  fullName: null as string | null,
  role: "Data Science & AI Engineering",
  introduction:
    "I’m a recent Data Science and Engineering graduate, drawn to the space where analytical thinking meets creative exploration.",
  about:
    "Mathematics helps me understand the why. Technology gives me the tools to build. And creativity helps me ask a different question. I’m looking for my first opportunity to bring these perspectives to real-world problems.",
  seeking: "Open to my first opportunity",
  email: "lorenamohanuflorea@gmail.com",
  linkedin: null as string | null,
  github: null as string | null,
  cv: null as string | null,
  portrait: null as string | null,
  education: {
    degree: "Data Science and Engineering",
    institution: null as string | null,
    graduationYear: null as number | null,
  },
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  status: string;
  visual: "visionops" | "geometry";
  technologies: string[];
  implemented: string[];
  planned: string[];
  github: string | null;
  demoUrl: string | null;
  video: string | null;
  videoPoster: string | null;
  problem: string;
  objectives: string[];
  architecture: { label: string; title: string }[];
  architectureSummary: string;
  architectureNote: string;
  implementationSummary: string;
  implementationNote: string;
  technologyNote: string;
  evidenceSummary: string;
  learningSummary: string;
  scopeNote: string;
  approach: { title: string; description: string }[];
  evidence: { label: string; value: string | null }[];
  learnings: { title: string; value: string | null }[];
};

export const projects: Project[] = [
  {
    slug: "visionops",
    title: "VisionOps",
    category: "Computer vision · Personal project",
    summary: "Making industrial video easier to understand.",
    description:
      "A personal computer vision project for industrial and logistics environments. The current pipeline detects people, processes video, and generates annotated output with an adjustable confidence threshold.",
    status: "In development",
    visual: "visionops",
    technologies: ["Python", "YOLO", "OpenCV"],
    implemented: [
      "Functional person-detection pipeline",
      "Video processing",
      "Annotated video generation",
      "Adjustable confidence threshold",
    ],
    planned: ["Multi-object tracking", "Event analysis"],
    github: null,
    demoUrl: null,
    video: null,
    videoPoster: null,
    problem:
      "Industrial and logistics environments generate video that can be difficult to review manually. VisionOps explores how computer vision can make people and, in future iterations, activities within that footage easier to identify and inspect.",
    objectives: [
      "Detect people in video footage.",
      "Make detections visible in an annotated output video.",
      "Support adjustments to the detection confidence threshold.",
      "Build toward tracking and event analysis in future iterations.",
    ],
    architecture: [
      { label: "INPUT", title: "Video footage" },
      { label: "PROCESS", title: "YOLO person detection" },
      { label: "OUTPUT", title: "Annotated video" },
    ],
    architectureSummary:
      "A high-level view of the confirmed pipeline: video goes in, people are detected, and an annotated video comes out.",
    architectureNote:
      "Conceptual pipeline based on confirmed functionality. Module structure, runtime environment and model version are awaiting documentation.",
    implementationSummary:
      "The current scope focuses on a functional video-to-detection pipeline.",
    implementationNote:
      "Code excerpts, reproducibility instructions and implementation trade-offs will be added with the repository evidence.",
    technologyNote:
      "Exact versions and individual library responsibilities are awaiting confirmation.",
    evidenceSummary:
      "The functional capabilities above are confirmed. No quantitative performance, accuracy or benchmark claims are made. Supporting materials will be added here.",
    learningSummary:
      "This section is reserved for first-hand engineering notes. Decisions and lessons will be documented from the actual implementation.",
    scopeNote:
      "Tracking and event analysis are planned. This case study reflects the current confirmed scope.",
    approach: [
      {
        title: "Process video",
        description:
          "The functional pipeline accepts video and processes its visual content.",
      },
      {
        title: "Detect people",
        description:
          "YOLO is used for person detection. The confidence threshold can be adjusted.",
      },
      {
        title: "Generate annotated output",
        description:
          "The pipeline produces an annotated video for visual inspection of detections.",
      },
    ],
    evidence: [
      { label: "Real detection video", value: null },
      { label: "Evaluation dataset & metrics", value: null },
      { label: "Reproducible run instructions", value: null },
    ],
    learnings: [
      { title: "Model & threshold decisions", value: null },
      { title: "Challenges & learnings", value: null },
      { title: "Implementation details & model version", value: null },
    ],
  },
];

export const skillGroups = [
  {
    name: "Programming languages",
    number: "01",
    tools: [
      { name: "Python", detail: "The language behind VisionOps", symbol: "Py" },
    ],
  },
  {
    name: "Data Science & Machine Learning",
    number: "02",
    tools: [{ name: "YOLO", detail: "Person detection in video", symbol: "Y" }],
  },
  { name: "Data Engineering", number: "03", tools: [] },
  {
    name: "Frameworks & tools",
    number: "04",
    tools: [
      {
        name: "OpenCV",
        detail: "Computer vision & video processing",
        symbol: "cv",
      },
    ],
  },
];

/** Explicit editorial checklist; none of these placeholders becomes a fake CTA. */
export const pendingContent = [
  "LinkedIn and GitHub URLs",
  "CV PDF and optional personal portrait",
  "University and graduation year",
  "VisionOps repository, real video and evaluation evidence",
  "VisionOps technical decisions, challenges and learnings",
  "Additional real projects and confirmed skills",
];
