/**
 * Single source of truth for the page content.
 * Everything here comes from facts supplied by Vishal. Fields set to
 * `null` / `[]` render a clearly-marked placeholder on the page.
 */

export const profile = {
  name: "Vishal Kumar Upadhyay",
  headline:
    "Data Science & AI Student | Python, SQL, MS Excel, Machine Learning, Data Analysis",
  /** One-line pitch under the name. Every claim maps to a fact below. */
  hook: "Leads teams, wins competitions, and has built machine learning for real-time fraud detection.",
  /** Proof points shown as hero tiles. Each comes from Experience / Achievements. */
  proof: [
    { value: "1st", label: "Prize at Synergy 2024, among 504 participants" },
    { value: "7", label: "team members led for 2 years as freelance team lead" },
    {
      value: "ML",
      label: "Engineer on real-time fraud detection, Samsung Innovation Campus",
    },
  ],
  skillsLine: [
    "Python",
    "SQL",
    "MS Excel",
    "Machine Learning",
    "Data Analysis",
  ],
  batch: "B.Tech CSE (Data Science), 2027 batch",

  links: {
    linkedin: "https://www.linkedin.com/in/vishal-kumar-upadhyay-868945225",
    linkedinLabel: "linkedin.com/in/vishal-kumar-upadhyay-868945225",
    github: "https://github.com/Vishal-star24",
    githubLabel: "github.com/Vishal-star24",
    email: "vishalkumarupadhyay93@gmail.com",
  },

  githubUser: "Vishal-star24",

  /**
   * Resume buttons are hidden until the PDF exists.
   * To turn them on: put the file at /public/resume.pdf and set showResume to true.
   */
  showResume: false,
  resume: "/resume.pdf",

  /** PLACEHOLDER: put a photo at /public/photo.jpg, then set this to "/photo.jpg". */
  photo: null as string | null,

  /** PLACEHOLDER: one string per paragraph. */
  about: null as string[] | null,

  /** PLACEHOLDER: add { title, outlet?, href? } entries. */
  writingSamples: [] as { title: string; outlet?: string; href?: string }[],
};

export const experience = [
  {
    role: "Industrial Training",
    org: "AccioJob",
    points: ["AI and Full-Stack Development"],
    period: "Aug 2026 – Present",
    current: true,
  },
  {
    role: "Freelance Content Writer and Team Lead",
    org: null as string | null,
    points: [
      "Led a 7-member team for 2 years",
      "Handled client requirements and quality checks",
    ],
    period: "2022 – Present",
    current: true,
  },
  {
    role: "Machine Learning Engineer, Project Sentinel",
    org: "Samsung Innovation Campus",
    points: ["Real-time fraud detection"],
    period: "Nov 2025 – Apr 2026",
    current: false,
  },
];

/** Featured projects. Add `description` and `href` when available. */
export const featuredProjects: {
  title: string;
  stack: string[];
  description?: string;
  href?: string;
}[] = [
  { title: "Sales Data Analysis and MIS Report", stack: ["MS Excel"] },
  {
    title: "Medical Image Analysis for Disease Detection",
    stack: ["Python", "OpenCV"],
  },
];

export const skills: { name: string; note?: string }[] = [
  { name: "MS Excel" },
  { name: "MIS reporting" },
  { name: "SQL" },
  { name: "Python", note: "Pandas, NumPy, Matplotlib" },
  { name: "Data management" },
  { name: "Task coordination" },
  { name: "Power BI", note: "Learning" },
];

export const achievements = [
  {
    year: "2024",
    title: "1st Prize, Synergy 2024",
    detail: "Wireless EV charging station, among 504 participants",
  },
  {
    year: "2025",
    title: "1st Position, Ideathon PRADARSHAN 4.0",
    detail: "",
  },
  {
    year: "2025",
    title: "Honoured by the International Solar Alliance",
    detail: "",
  },
];

export const education = [
  {
    degree: "B.Tech CSE (Data Science)",
    school: "Shree Guru Gobind Singh University",
    period: "2023 – 2027",
  },
  {
    degree: "B.A. (Hons.) English",
    school: "DU SOL",
    period: "2021 – 2024",
  },
];

export const tabs = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];
