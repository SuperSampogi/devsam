/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING ABOUT YOU HERE — this is the only file
 *  you need to touch to update contacts, socials & projects.
 *  Items marked PLACEHOLDER must be replaced with real details.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  fullName: "Samuel Ruther Ford T. Demetrio",
  firstName: "Samuel",
  lastName: "Demetrio",
  initials: "SD",
  role: "Associate WordPress Developer",
  secondaryRole: "Front-End Developer",
  degree: "BS Information Technology",
  degreeShort: "BSIT",
  university: "University of Science and Technology of Southern Philippines",
  universityShort: "USTP",
  graduationDate: "July 15, 2026",
  availability: "Available for WordPress projects",
  tagline: "A website that helps your business get found, look credible, and turn visits into inquiries.",
  heroLead:
    "I help businesses turn website visitors into real customers.",
  heroIntro:
    "I'm Samuel, an Associate WordPress Developer. I trained through my OJT, then stepped into the professional role after it — and I'm still doing the work today: building complete websites and keeping business pages fresh, clear, and easy to navigate. You focus on running your business — I handle the website, carefully and without the tech jargon.",
  heroHighlights: [
    "Clear communication — no confusing tech talk",
    "Careful updates on live sites, nothing broken",
    "Clean, mobile-friendly pages customers enjoy using",
  ],
  // PLACEHOLDER — replace with your real email:
  email: "hello@samueldemetrio.dev",
  // PLACEHOLDER — replace with your city:
  location: "Philippines (add your city)",
  // Real graduation portrait (public/avatar.jpg). To change it later,
  // replace that file — the About section and hero avatar update automatically.
  avatarImage: "/avatar.jpg",
  avatarAlt: "Samuel Ruther Ford T. Demetrio wearing a cream barong against a blue backdrop",
};

export const socials = [
  // PLACEHOLDER links — paste your real profile URLs:
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
] as const;

export const marqueeSkills = [
  "WordPress",
  "HTML5",
  "CSS3",
  "JavaScript",
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Three.js",
  "Lenis Smooth Scroll",
  "Git & GitHub",
  "Vercel",
];

export type Project = {
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  // PLACEHOLDER — replace "#" with the real live/Behance link.
  link: string;
  gradient: string;
  accent: string;
};

/**
 * SAMPLE projects written from your real OJT work description.
 * Replace each one with a real project: title, screenshots are
 * styled mockups (add image paths later), and the live link.
 */
export const projects: Project[] = [
  {
    title: "Complete Business Website — WordPress Build",
    category: "WordPress · Whole-site build",
    description:
      "Built from the ground up and structured around how customers actually browse — clear services, easy ways to enquire, and a professional look that builds trust from the first click.",
    deliverables: ["WordPress setup", "Service pages", "Easy enquiry paths", "Content publishing"],
    link: "#",
    gradient: "linear-gradient(135deg,#dbeafe 0%,#e0e7ff 45%,#f5d0fe 100%)",
    accent: "#2545ff",
  },
  {
    title: "Keeping a Business Website Fresh & Current",
    category: "WordPress · Content refresh",
    description:
      "Regular updates that stop a website from going stale — refreshed services, current business information, and tidy pages, because customers quickly notice when a site has been left behind.",
    deliverables: ["Business info updates", "Fresh page content", "Requested fixes"],
    link: "#",
    gradient: "linear-gradient(135deg,#fef3c7 0%,#fde68a 40%,#fbcfe8 100%)",
    accent: "#b45309",
  },
  {
    title: "Live Website Improvements — Done Safely",
    category: "WordPress · Ongoing support",
    description:
      "Requested page and content changes made carefully inside a working website — improving how it reads and sells, without disrupting what customers already rely on.",
    deliverables: ["Page improvements", "Clearer text", "Layout tidy-ups"],
    link: "#",
    gradient: "linear-gradient(135deg,#ccfbf1 0%,#a5f3fc 45%,#ddd6fe 100%)",
    accent: "#0f766e",
  },
  {
    title: "Modern Front-End Portfolio (This Site)",
    category: "Next.js · Three.js · GSAP",
    description:
      "A fast, premium portfolio built with Next.js, Tailwind CSS, GSAP animation, Lenis smooth scrolling, and an interactive Three.js hero — proof of the modern experience behind every project.",
    deliverables: ["Next.js + React", "Tailwind CSS", "GSAP + Lenis", "Three.js hero", "Vercel-ready"],
    link: "#",
    gradient: "linear-gradient(135deg,#e2e8f0 0%,#bfdbfe 50%,#c7d2fe 100%)",
    accent: "#3730a3",
  },
];

export const services = [
  {
    icon: "globe",
    title: "WordPress Website Build",
    description:
      "Your online storefront, built properly from day one — pages organised around your services, so visitors understand what you offer in seconds and know exactly how to reach you.",
    points: ["Pages structured around your services", "Clear ways for customers to enquire", "A professional first impression"],
  },
  {
    icon: "refresh",
    title: "Website Updates, Without the Headache",
    description:
      "New offer, changed hours, a page that needs rewording — send me the request and consider it handled. Small updates done carefully, so your live site never breaks.",
    points: ["Up-to-date business information", "Fresh, clearer page content", "Small fixes handled promptly"],
  },
  {
    icon: "wrench",
    title: "Ongoing Website Support",
    description:
      "Think of me as your on-call website person: keeping pages current, tidy, and trustworthy — so your business always looks active and professional online.",
    points: ["Requests handled as promised", "Pages kept current & consistent", "A website that stays trustworthy"],
  },
  {
    icon: "code",
    title: "Modern Front-End Pages",
    description:
      "Fast, polished pages that load beautifully on any device — built with HTML, CSS, JavaScript and modern frameworks like Next.js and Tailwind CSS, just like this portfolio.",
    points: ["Landing pages that convert attention into action", "Portfolio sites that impress", "Smooth, mobile-friendly layouts"],
  },
] as const;

export const skillGroups = [
  {
    title: "Core — WordPress & Web Development",
    badge: "OJT → Professional role after OJT → Present",
    skills: [
      "WordPress website builds",
      "Keeping business websites up to date",
      "Fresh, clear page content",
      "Building a complete website end-to-end",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
  },
  {
    title: "Modern Stack — Used to Build This Site",
    badge: "Next.js · React · TypeScript · Tailwind · GSAP · Three.js",
    skills: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP + ScrollTrigger",
      "Lenis smooth scrolling",
      "Three.js (3D hero)",
      "Vercel deployment",
    ],
  },
  {
    title: "Foundations — BS Information Technology, USTP",
    badge: "4-year degree · USTP · Graduated July 15, 2026",
    skills: [
      "Web fundamentals",
      "Responsive design",
      "Git & GitHub",
      "Problem-solving & debugging",
      "Detail-focused content work",
    ],
  },
] as const;

export const timeline = [
  {
    period: "Class of 2026",
    title: "BS Information Technology — USTP",
    text: "Completed the 4-year Information Technology course at the University of Science and Technology of Southern Philippines (USTP). Graduated on July 15, 2026.",
  },
  {
    period: "OJT",
    title: "On-the-Job Training — WordPress Development",
    text: "Handled real WordPress websites during my OJT: building complete websites, updating business information and page content, and making the changes businesses requested.",
  },
  {
    period: "After OJT → Present",
    title: "Associate Web WordPress Developer — Professional Role",
    text: "After my OJT, I stepped into the professional Associate WordPress Developer role — and I still do this work today: building whole websites and keeping business pages current, the day-to-day updates businesses rely on to stay credible online.",
  },
  {
    period: "Today",
    title: "Modern Front-End, Alongside WordPress",
    text: "While working professionally in WordPress, I'm expanding into Next.js, React, Tailwind CSS, GSAP and Three.js — the stack behind this portfolio — so clients get WordPress reliability plus a faster, more polished web experience.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Understand Your Goal",
    text: "A short conversation about what your website needs to do for your business — and for an existing site, exactly what should change.",
  },
  {
    step: "02",
    title: "Build or Update — Carefully",
    text: "I build your new site or make the requested updates inside WordPress — carefully, so your live website keeps running smoothly throughout.",
  },
  {
    step: "03",
    title: "Review Together",
    text: "Before anything goes live, we review the pages together — wording, layout, and business information — so you're proud to share the link.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Support",
    text: "Your site goes live — and stays supported. New offer or page change next month? Just send a message.",
  },
] as const;

export const faqs = [
  {
    q: "Can you update my existing WordPress website?",
    a: "Absolutely — that's the work I do most, from my OJT and in my professional role since then. Send me what needs to change (new content, updated business information, a page that needs fixing) and I'll handle it carefully inside your live site, without breaking anything.",
  },
  {
    q: "Can you build a brand-new website for my business?",
    a: "Yes. I've built complete websites end-to-end during my OJT and continue to do so in my professional role today — a clean starting point that presents your business professionally and makes it easy for customers to reach you.",
  },
  {
    q: "Which technologies do you work with?",
    a: "WordPress for client sites, plus HTML, CSS and JavaScript foundations. This portfolio is built with Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis and Three.js — so I can also build fast, modern front-end pages.",
  },
  {
    q: "How do we start?",
    a: "Send a message through the contact form below telling me what your business needs — a new website or a specific update. No pressure and no jargon: I'll reply with clear next steps.",
  },
] as const;
