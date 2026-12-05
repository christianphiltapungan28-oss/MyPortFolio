export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  /** Path under public/, e.g. "/images/projects/smartroom.webp" */
  screenshot?: string;
  screenshotAlt: string;
  /** Leave empty ("") to hide the Live Demo link */
  liveUrl?: string;
  /** Leave empty ("") to hide the GitHub link */
  githubUrl?: string;
}

export interface ContactLinks {
  /** Plain email address, e.g. "christian@example.com" (rendered as mailto:) */
  email: string;
  /** Full GitHub profile URL, e.g. "https://github.com/username" */
  github: string;
  /** Full LinkedIn profile URL, e.g. "https://linkedin.com/in/username" */
  linkedin: string;
}

export const personalInfo = {
  brandName: "Christian Tapungan",
  fullName: "Christian Phil Tapungan",
  roleTitle: "Full-Stack Developer",
  heroHeadlineLines: ["WHERE IDEAS", "TAKE SHAPE"] as const,
  heroIntro:
    "I’m a BSIT student and full-stack developer building responsive websites and practical applications.",
  portraitPath: "/images/christian-portrait.webp",
  portraitAlt: "Grayscale portrait of Christian Phil Tapungan, Full-Stack Developer",
  resumePath: "/resume.pdf",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  eyebrow: "About Me",
  heading: "Building clear interfaces and dependable full-stack workflows.",
  paragraphs: [
    "I’m Christian Phil Tapungan, a BSIT student and full-stack developer focused on creating responsive web applications and practical mobile tools.",
    "My experience spans front-end interface design, connecting applications to relational and real-time databases, and implementing user authentication and end-to-end CRUD features.",
  ],
  resumeLabel: "Download Résumé",
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend and Database",
    items: [
      "Supabase",
      "Firebase Authentication",
      "Firebase Realtime Database",
      "CRUD",
    ],
  },
  {
    title: "Mobile Development",
    items: ["Java", "Android Studio", "XML layouts"],
  },
  {
    title: "Design and Development Tools",
    items: ["Figma", "Git", "GitHub", "VS Code", "Vercel"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "smartroom",
    title: "SmartRoom",
    description:
      "An Android app for classroom occupancy and scheduling that helps students find their assigned rooms.",
    technologies: [
      "Java",
      "Android Studio",
      "Firebase Authentication",
      "Firebase Realtime Database",
    ],
    screenshot: "/images/projects/smartroom.webp",
    screenshotAlt: "SmartRoom Android classroom occupancy and scheduling interface",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "flow-smart",
    title: "Flow Smart",
    description:
      "A company and support website with a contact form and tools for managing inquiries.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Resend"],
    screenshot: "/images/projects/flow-smart.webp",
    screenshotAlt: "Flow Smart company and customer support website preview",
    liveUrl: "https://www.flow-smart.com.au/",
    githubUrl: "",
  },
  {
    id: "z1p-pro",
    title: "Z1P.pro",
    description:
      "Website work for an AI assistant product, including landing-page updates and international pricing display.",
    technologies: ["Landing Page", "International Pricing", "Responsive UI"],
    screenshot: "/images/projects/z1p-pro.webp",
    screenshotAlt: "Z1P.pro AI assistant website and international pricing preview",
    liveUrl: "https://z1p.pro",
    githubUrl: "",
  },
];

export const contactContent = {
  eyebrow: "Contact",
  heading: "Open to internships, freelance work, and collaborations.",
  description:
    "Whether you have a project in mind, an internship opportunity, or a technical collaboration, feel free to get in touch.",
  links: {
    // Add your email address below (e.g. "christian@example.com")
    email: "",
    // Add your GitHub URL below (e.g. "https://github.com/your-handle")
    github: "",
    // Add your LinkedIn URL below (e.g. "https://linkedin.com/in/your-handle")
    linkedin: "",
  } satisfies ContactLinks,
};
