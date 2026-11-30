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
    "Full Stack Developer specialising in the MERN stack and Next.js — from responsive interfaces built from Figma, to secure REST APIs, MongoDB data models and production deployments.",
  location: "Lahore, Pakistan · Remote (US-friendly hours)",
  email: "waqasashraf1688@gmail.com",
  github: "https://github.com/waqasashraf26",
  phone: "+92 317 6862141",
  whatsapp: "https://wa.me/923176862141",
  // Web3Forms access key (free, from https://web3forms.com). Public by design.
  // Leave empty to fall back to opening the visitor's email app.
  // 30-minute meeting booking page (shown in the Contact section)
  // Paste your working Calendly event link here; the "Book a call" tab appears automatically.
  calendly: null,
  contactFormKey: "ed618c14-2a28-41da-930f-a8c59d49fbf6",
  linkedin: "https://www.linkedin.com/in/waqas-ashraf-full-stack-developer/",
  // Lives in /public. Set to null to hide the button.
  resumeUrl: "/Muhammad_Waqas_Ashraf_CV.pdf",
  url: "https://waqas-ashraf.vercel.app",
};

export const highlight = { value: "17+", label: "projects delivered successfully" };

// "Trusted by" panel. Logos live in /public/logos/.
// shape: "square" (icon logos) or "wide" (wordmarks). bg = tile colour behind a wide logo.
export const clients = [
  { name: "Senifone", logo: "/logos/senifone.png", shape: "square" },
  { name: "rootCapture", logo: "/logos/rootcapture.png", shape: "square" },
  { name: "Cybenty", logo: "/logos/cybenty.png", shape: "wide", bg: "#ffffff" },
  { name: "Stallions Digital Solution", logo: "/logos/stallions.png", shape: "square" },
  { name: "Techstersol", logo: "/logos/techstersol.png", shape: "square" },
  { name: "Neuromorphica", logo: "/logos/neuromorphica.png", shape: "wide", bg: "#ffffff" },
  { name: "LAWD", logo: "/logos/lawd.png", shape: "wide", bg: "#ffffff" },
  { name: "Super Solution", logo: "/logos/super-solution.png", shape: "wide", bg: "#000000" },
];

export const projects = [
  {
    name: "Senifone",
    logo: "/logos/senifone.png",
    kind: "E-commerce + companion app",
    summary:
      "Web platform for a smartphone brand built for seniors: an online store for the Senifone S1 and a family Companion App with real-time location, SOS and battery alerts.",
    role: "Full Stack Developer (Feb 2025 – present). Building and maintaining the platform, integrating AI features with the OpenAI API, and owning performance work and production deployments.",
    highlights: [
      "Online store for the Senifone S1",
      "Companion App: real-time location, SOS & battery alerts",
      "AI features integrated with the OpenAI API",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "OpenAI API"],
    live: "https://senifone.nl/",
    code: null,
    accent: "from-amber-300/25 to-emerald-400/10",
  },
  {
    name: "rootCapture",
    logo: "/logos/rootcapture.png",
    kind: "Cybersecurity training platform",
    summary:
      "A live-fire cybersecurity training platform where learners practice on real attack-and-defend scenarios.",
    role: "MERN Stack Developer (Feb 2024 – Feb 2025). Built full-stack features — front-end interfaces, REST APIs and database integrations — and improved stability through refactoring and bug fixes.",
    highlights: [
      "Responsive React interfaces for training content and labs",
      "REST APIs in Node.js / Express connected to MongoDB",
      "Performance & stability improvements via refactoring",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://www.rootcapture.com",
    code: null,
    accent: "from-emerald-400/30 to-cyan-400/10",
  },
  {
    name: "Cybenty",
    logo: "/logos/cybenty-icon.png",
    kind: "Cybersecurity tools platform",
    summary:
      "A suite of free security tools: breach checks, stealer-log scanning, password testing, risk assessment and encrypted one-time secret sharing.",
    role: "Delivered at Stallions Digital Solution — built the platform's interfaces and integrated its tools through REST APIs.",
    highlights: [
      "Breach-check and stealer-log scanning tools",
      "Password strength testing and risk assessment",
      "Encrypted, one-time secret sharing",
    ],
    stack: ["React", "Next.js", "Node.js"],
    live: "https://cybenty.com/",
    code: null,
    accent: "from-cyan-400/30 to-blue-500/10",
  },
  {
    name: "Denka CRM",
    logo: null,
    kind: "Sales & lead management dashboard",
    summary:
      "A CRM dashboard for contacts, leads, sales and activities, with revenue analytics and role-based access.",
    role: "Delivered at Stallions Digital Solution — built the React front-end and dashboard views.",
    highlights: [
      "Revenue analytics and lead-source breakdown",
      "Conversion tracking across the sales pipeline",
      "Role-based access for different team members",
    ],
    stack: ["React", "Vercel"],
    live: "https://denka-crm.vercel.app",
    code: null,
    accent: "from-violet-400/30 to-emerald-400/10",
  },
];

// Smaller client websites shown as compact cards
export const moreWork = [
  { name: "Neuromorphica", logo: "/logos/neuromorphica.png", bg: "#ffffff", kind: "Corporate website", stack: "React · Next.js · Tailwind" },
  { name: "Super Solution", logo: "/logos/super-solution.png", bg: "#000000", kind: "Agency website", stack: "React · Next.js · Tailwind" },
  { name: "LAWD", logo: "/logos/lawd.png", bg: "#ffffff", kind: "Real estate website", stack: "React · Next.js · Tailwind" },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Senifone",
    period: "Feb 2025 – Present",
    type: "Freelance · Remote",
    points: [
      "Develop and maintain scalable web apps with the MERN stack and Next.js",
      "Integrate AI features using the OpenAI API",
      "Own debugging, performance optimisation and production deployments",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "rootCapture",
    period: "Feb 2024 – Feb 2025",
    type: "Freelance · Remote",
    points: [
      "Built full-stack features for a live-fire cybersecurity training platform",
      "Developed front-end interfaces, REST APIs and database integrations",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Stallions Digital Solution",
    period: "Jun 2021 – Dec 2023",
    type: "Contract · Remote",
    points: [
      "Converted Figma designs into pixel-perfect, reusable React components",
      "Delivered projects including Cybenty and Denka CRM",
    ],
  },
  {
    role: "Web Developer",
    company: "Techstersol",
    period: "May 2019 – Jun 2021",
    type: "Full-time · Hybrid",
    points: [
      "Moved client projects from static sites to dynamic React applications",
      "Integrated third-party APIs and booking forms; improved speed and SEO",
    ],
  },
  {
    role: "Associate Web Developer",
    company: "Techstersol",
    period: "Jan 2018 – May 2019",
    type: "Part-time · Hybrid",
    points: ["Built business websites and landing pages with HTML, CSS, Bootstrap and WordPress"],
  },
  {
    role: "Web Development Intern",
    company: "Vgloxx",
    period: "Jul 2017 – Dec 2017",
    type: "Internship · Lahore",
    points: ["Built responsive pages and assisted with updates, testing and bug fixes"],
  },
];

export const services = [
  {
    title: "SaaS & Web Apps",
    text: "Complete products from front-end to database — auth, dashboards, APIs, deployments.",
    icon: "layers",
  },
  {
    title: "Figma → Next.js",
    text: "Pixel-perfect, responsive Next.js + Tailwind sites built from your designs.",
    icon: "pen",
  },
  {
    title: "AI Integration",
    text: "Add AI features to existing products with the OpenAI API — assistants, summaries, smart search.",
    icon: "spark",
  },
  {
    title: "Secure by Default",
    text: "JWT & role-based access checked on the server, input validation, secrets kept out of Git.",
    icon: "shield",
  },
  {
    title: "Fix & Optimize",
    text: "Debugging, refactoring, faster page loads and cross-browser fixes for existing codebases.",
    icon: "bolt",
  },
  {
    title: "Deploy & Maintain",
    text: "Vercel and AWS deployments, environment setup and ongoing maintenance.",
    icon: "cloud",
  },
];

export const stack = {
  Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Bootstrap"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT & RBAC", "PHP"],
  "Data & AI": ["MongoDB", "Data modelling", "OpenAI API"],
  "Tools & Cloud": ["Git & GitHub", "Vercel", "AWS", "Postman", "Figma", "WordPress"],
};

export const securityChecklist = [
  "Secrets in environment variables — never in Git",
  "JWT & role checks on the server, not only in React",
  "Every request validated before it reaches MongoDB",
  "Packages vetted before install",
  "AI-written code reviewed like a teammate's PR",
];

export const education = {
  degree: "BSc Computer Science",
  school: "University of Central Punjab (UCP), Lahore",
  period: "2016 – 2020",
  courses: ["Data Structures & Algorithms", "Database Systems", "OOP", "Artificial Intelligence", "HCI"],
};

export const training = [
  "React.js",
  "Next.js – Full Stack Development",
  "Node.js, Express & MongoDB Bootcamp",
  "Modern JavaScript (ES6+)",
  "AI Integration for Web Apps (OpenAI API)",
];

// Upwork stats — copied from the public profile (update when they change)
export const upwork = {
  url: "https://www.upwork.com/freelancers/~01c61849d1c8b48846",
  title: "Full Stack Developer | MERN, Website Development, ERP, Web App, React",
  badge: "Top Rated",
  rating: 5.0,
  reviews: 5,
  jobSuccess: "100%",
  stats: [
    { value: "100%", label: "Job Success" },
    { value: "12", label: "Total jobs" },
    { value: "3.1K", label: "Total hours" },
  ],
  // Shown in the review slider. Quotes are copied word-for-word from Upwork;
  // "…" marks where Upwork's public profile cuts the text off.
  feedback: [
    {
      quote:
        "He expertly used MERN stack development skills for a scalable e-commerce website development task with custom features. His code was clean, and delivery was on time. Highly recomme…",
      author: "Amtul Quddus T.",
      project: "Full stack · E-commerce website · MERN stack",
      date: "Dec 19, 2025",
      rating: 5.0,
    },
    {
      quote:
        "His expertise in the as a MERN stack developer or mern stack website developer fuels flawless full‑stack website development, while his commitment to best software development prac…",
      author: "Hatim Q.",
      project: "Full stack · React.js, Node.js, JavaScript",
      date: "Dec 1, 2025",
      rating: 5.0,
    },
  ],
};
