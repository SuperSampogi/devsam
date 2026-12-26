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
  graduationDate: "July 15, 2026",
  availability: "Available for WordPress projects",
  tagline: "Websites businesses can actually rely on.",
  heroIntro:
    "I build and update WordPress websites — clean content, correct contact details, and pages that are easy to find and easy to use. Built with a modern front-end stack, without breaking what already works.",
  // PLACEHOLDER — replace with your real email:
  email: "hello@samueldemetrio.dev",
  // PLACEHOLDER — replace with your city:
  location: "Philippines (add your city)",
  // Drop a real headshot at public/avatar.jpg and change this to "/avatar.jpg",
  // or replace public/avatar.svg with your photo later.
  avatarImage: "/avatar.svg",
  avatarAlt: "Portrait placeholder for Samuel Ruther Ford T. Demetrio",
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
    title: "Business Website — Full WordPress Build",
    category: "WordPress · Whole-site build",
    description:
      "Built a complete website from the ground up — page structure, content layout, and contact sections — so the business has a clean, professional home online.",
    deliverables: ["WordPress setup", "Page layout", "Contact section", "Content publishing"],
    link: "#",
    gradient: "linear-gradient(135deg,#dbeafe 0%,#e0e7ff 45%,#f5d0fe 100%)",
    accent: "#2545ff",
  },
  {
    title: "Website Content & Contact Update",
    category: "WordPress · Content update",
    description:
      "Handled day-to-day site changes: updated contact information, refreshed page content, and kept details accurate so customers always reach the right place.",
    deliverables: ["Contact info updates", "Content editing", "Page fixes"],
    link: "#",
    gradient: "linear-gradient(135deg,#fef3c7 0%,#fde68a 40%,#fbcfe8 100%)",
    accent: "#b45309",
  },
  {
    title: "Existing Site — Page & Content Changes",
    category: "WordPress · Maintenance",
    description:
      "Worked inside a live WordPress site making requested changes to pages and content carefully — keeping the site stable while improving how it reads.",
    deliverables: ["Page edits", "Text updates", "Layout adjustments"],
    link: "#",
    gradient: "linear-gradient(135deg,#ccfbf1 0%,#a5f3fc 45%,#ddd6fe 100%)",
    accent: "#0f766e",
  },
  {
    title: "Modern Front-End Portfolio (This Site)",
    category: "Next.js · Three.js · GSAP",
    description:
      "My own portfolio rebuilt with a modern stack — Next.js, Tailwind CSS, GSAP scroll animation, Lenis smooth scrolling, and an interactive Three.js hero.",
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
      "A complete WordPress website, built from scratch — structured pages, clean layout, and content your visitors can actually find and understand.",
    points: ["New site builds", "Page structure & layout", "Contact & enquiry sections"],
  },
  {
    icon: "refresh",
    title: "Content & Page Updates",
    description:
      "Ongoing changes to an existing site: new text, updated details, and page adjustments handled carefully so nothing breaks.",
    points: ["Contact info updates", "Content refresh", "Page edits & fixes"],
  },
  {
    icon: "wrench",
    title: "Site Maintenance Support",
    description:
      "Reliable day-to-day help keeping a WordPress site accurate and tidy — small changes done promptly, exactly as requested.",
    points: ["Requested changes", "Accuracy checks", "Content consistency"],
  },
  {
    icon: "code",
    title: "Modern Front-End Pages",
    description:
      "Fast, polished pages built with HTML, CSS, JavaScript and modern frameworks like Next.js and Tailwind CSS — like this portfolio.",
    points: ["Landing pages", "Portfolio sites", "Responsive layouts"],
  },
] as const;

export const skillGroups = [
  {
    title: "Core — WordPress & Web Development",
    badge: "Experience from OJT & current work",
    skills: [
      "WordPress website builds",
      "WordPress content & page updates",
      "Contact information updates",
      "Building a website end-to-end",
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
    title: "Foundations — BS Information Technology",
    badge: "4-year degree · Graduated July 15, 2026",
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
    period: "2022 – 2026",
    title: "BS Information Technology",
    text: "Completed a 4-year Information Technology degree. Graduated on July 15, 2026.",
  },
  {
    period: "OJT → Present",
    title: "Associate Web WordPress Developer",
    text: "During my on-the-job training and up to today: handling WordPress sites — changing contact information and content, making page updates, and building whole websites.",
  },
  {
    period: "Today",
    title: "Modern Front-End Upgrade",
    text: "Expanding into Next.js, React, Tailwind CSS, GSAP and Three.js — the stack powering this portfolio — to offer clients faster, more polished websites.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Understand",
    text: "We talk about your pages, content and goals — for an existing site, exactly what needs to change.",
  },
  {
    step: "02",
    title: "Build / Update",
    text: "I build the new site or make the updates carefully inside WordPress, keeping everything stable.",
  },
  {
    step: "03",
    title: "Content Check",
    text: "Contact details, text and layout are reviewed so every page reads correctly before going live.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "The site goes live, and I'm available for the next content change or page update you need.",
  },
] as const;

export const faqs = [
  {
    q: "Can you update my existing WordPress website?",
    a: "Yes — that's core to my experience from my OJT work. I handle content changes, contact information updates, and page adjustments inside live WordPress sites, carefully and accurately.",
  },
  {
    q: "Can you build a brand-new website?",
    a: "Yes. I have built whole websites end-to-end during my training and work so far, and I continue to do so today.",
  },
  {
    q: "Which technologies do you work with?",
    a: "WordPress for client sites, plus HTML, CSS and JavaScript foundations. This portfolio is built with Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis and Three.js — so I can also build fast, modern front-end pages.",
  },
  {
    q: "How do we start?",
    a: "Send a message through the contact form below with what your site needs — a new build or a specific update — and I'll reply with next steps.",
  },
] as const;
