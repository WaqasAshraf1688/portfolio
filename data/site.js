// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your portfolio. Everything on the
//  site is driven from here — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Muhammad Waqas Ashraf",
  shortName: "Waqas",
  role: "Full Stack Developer",
  tagline: "I build fast, secure SaaS with Next.js & Node.js.",
  intro:
    "MERN & Next.js developer who takes products from the first Figma screen to production — responsive front-ends, secure APIs, and well-structured databases.",
  location: "Lahore, Pakistan · Remote (US-friendly hours)",
  email: "waqasashraf1688@gmail.com",
  github: "https://github.com/WaqasAshraf1688",
  linkedin: "https://www.linkedin.com/in/waqas-ashraf-full-stack-developer/",
  // Put your resume at /public/resume.pdf and set this to "/resume.pdf".
  // Leave as null to hide the button.
  resumeUrl: null,
  // Used for SEO / link previews. Update after you deploy.
  url: "https://waqas-portfolio.vercel.app",
};

export const projects = [
  {
    name: "rootCapture",
    kind: "Cybersecurity training platform",
    summary:
      "A live-fire cybersecurity training platform where learners practice on real attack-and-defend scenarios.",
    role: "Built front-end interfaces, REST APIs, and database integrations across the MERN stack.",
    highlights: [
      "Responsive React interfaces for training content and labs",
      "REST APIs in Node.js / Express connected to MongoDB",
      "Feature work on a live product used by real customers",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    live: "https://www.rootcapture.com",
    code: null,
    accent: "from-emerald-400/30 to-cyan-400/10",
  },
  {
    name: "Cybenty",
    kind: "Cybersecurity tools platform",
    summary:
      "A suite of free security tools: breach checks, stealer-log scanning, password testing, risk assessment, and encrypted secret sharing.",
    role: "Full-stack development of security tools with a focus on safe handling of sensitive user data.",
    highlights: [
      "Breach-check and stealer-log scanning tools",
      "Password strength testing and risk assessment flows",
      "Encrypted, self-destructing secret sharing",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    // TODO: add the Cybenty URL
    live: null,
    code: null,
    accent: "from-cyan-400/30 to-blue-500/10",
  },
  {
    name: "Denka CRM",
    kind: "Sales & lead management dashboard",
    summary:
      "A CRM dashboard for contacts, leads, sales, and activities, with revenue analytics and role-based access.",
    role: "Designed and built the full app — UI, API, data model, and access control.",
    highlights: [
      "Revenue analytics, lead-source breakdown, and conversion tracking",
      "Role-based access enforced on the server, not just the UI",
      "Deployed on Vercel",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    live: "https://denka-crm.vercel.app",
    code: null,
    accent: "from-violet-400/30 to-emerald-400/10",
  },
];

export const services = [
  {
    title: "SaaS & Web Apps",
    text: "Complete products from front-end to database — auth, dashboards, APIs, payments.",
    icon: "layers",
  },
  {
    title: "Figma → Next.js",
    text: "Pixel-perfect, responsive Next.js + Tailwind sites that score high on Lighthouse.",
    icon: "pen",
  },
  {
    title: "AI Integration",
    text: "Add AI features to existing products — assistants, summaries, smart search.",
    icon: "spark",
  },
  {
    title: "Secure by Default",
    text: "Server-side auth & role checks, input validation, secrets kept out of Git.",
    icon: "shield",
  },
  {
    title: "Fix & Optimize",
    text: "Critical bug fixes, faster page loads, and cleanup of existing codebases.",
    icon: "bolt",
  },
  {
    title: "Deploy & Maintain",
    text: "Vercel and cloud deployments, environment setup, and ongoing maintenance.",
    icon: "cloud",
  },
];

export const stack = {
  Frontend: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "HTML / CSS"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "PHP"],
  Database: ["MongoDB", "Mongoose"],
  "Tools & Cloud": ["Git", "GitHub", "Vercel", "Figma", "Postman"],
};

export const securityChecklist = [
  "Secrets in environment variables — never in Git",
  "JWT & role checks on the server, not only in React",
  "Every request validated before it reaches MongoDB",
  "Packages vetted before install",
  "AI-written code reviewed like a teammate's PR",
];
