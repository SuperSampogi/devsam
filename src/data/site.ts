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
  tagline: "A website that helps your business get found, look credible, and turn visits into inquiries.",
  heroLead:
    "I help businesses turn website visitors into real customers.",
  heroIntro:
    "I build WordPress websites from the ground up — then maintain and update them so your pages stay current, clear, and easy for customers to navigate. You run your business; I'll handle the website.",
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

export type Project = {
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  link: string;
  domain: string;
  image: string;
  imageAlt: string;
  group: "built" | "maintained";
  gradient: string;
  accent: string;
};

/**
 * REAL projects — websites Samuel built with WordPress, and
 * established websites he regularly updates and checks.
 * Card visuals are actual screenshots of the live sites
 * (public/projects/*.jpg); links open the live websites.
 */
export const projects: Project[] = [
  // ── Built with WordPress ──
  {
    title: "NewLife Thrift Shop — Brisbane",
    category: "WordPress Build · Retail Shop",
    description:
      "Complete WordPress website for a Brisbane thrift shop — categories, weekly specials, store visit details, and FAQs, so shoppers can plan a visit and discover what's new.",
    deliverables: ["Full WordPress build", "Category & specials pages", "Visit & contact details"],
    link: "https://newlifethriftshop.com.au/",
    domain: "newlifethriftshop.com.au",
    image: "/projects/newlife-thrift-shop.jpg",
    imageAlt: "Screenshot of the NewLife Thrift Shop Brisbane homepage",
    group: "built",
    gradient: "linear-gradient(135deg,#dbeafe 0%,#e0e7ff 45%,#f5d0fe 100%)",
    accent: "#2545ff",
  },
  {
    title: "ITDevWork — Digital Services Company",
    category: "WordPress Build · IT Services",
    description:
      "Company website presenting website/software development, automation, helpdesk, and staffing services — with clear service pages and an enquiry path that turns visitors into leads.",
    deliverables: ["Full WordPress build", "Service pages", "Contact enquiry form"],
    link: "https://itdevwork.com/",
    domain: "itdevwork.com",
    image: "/projects/itdevwork.jpg",
    imageAlt: "Screenshot of the ITDevWork homepage — Enabling Digital Transformations",
    group: "built",
    gradient: "linear-gradient(135deg,#ccfbf1 0%,#a5f3fc 45%,#ddd6fe 100%)",
    accent: "#0f766e",
  },
  // ── Maintain & update regularly ──
  {
    title: "beep™ — Transport Payments (PH)",
    category: "WordPress Updates · Payments & Transport",
    description:
      "Regular updates and checks on the beep™ website — promos, news, FAQs, and guides on where to buy, load, and use beep™ cards — kept current for millions of cardholders.",
    deliverables: ["Content updates", "Promos & news", "Regular site checks"],
    link: "https://beep.com.ph/",
    domain: "beep.com.ph",
    image: "/projects/beep.jpg",
    imageAlt: "Screenshot of the beep card website homepage",
    group: "maintained",
    gradient: "linear-gradient(135deg,#fef3c7 0%,#fde68a 40%,#fbcfe8 100%)",
    accent: "#b45309",
  },
  {
    title: "MotorTrade — Motorcycle Dealer (PH)",
    category: "WordPress Updates · Motorcycle Retail",
    description:
      "Ongoing updates and checks on a leading Philippine motorcycle dealer site — featured bikes, brands, prices, and promotions kept accurate for buyers comparing their next ride.",
    deliverables: ["Content updates", "Listing & promo checks", "Page upkeep"],
    link: "https://motortrade.com.ph/",
    domain: "motortrade.com.ph",
    image: "/projects/motortrade.jpg",
    imageAlt: "Screenshot of the MotorTrade Philippines homepage",
    group: "maintained",
    gradient: "linear-gradient(135deg,#fee2e2 0%,#fecaca 45%,#fde68a 100%)",
    accent: "#b91c1c",
  },
  {
    title: "Tapik — NFC Cards & Membership Tech (PH)",
    category: "WordPress Updates · NFC Technology",
    description:
      "Updates and checks on Tapik's site for NFC-powered membership and event technology — features, projects, and FAQs refreshed as the platform grows with organizations and universities.",
    deliverables: ["Content updates", "Project posts", "Regular site checks"],
    link: "https://tapik.ph/",
    domain: "tapik.ph",
    image: "/projects/tapik.jpg",
    imageAlt: "Screenshot of the Tapik PH homepage — Advanced NFC Technology ID",
    group: "maintained",
    gradient: "linear-gradient(135deg,#e0e7ff 0%,#c7d2fe 45%,#a5f3fc 100%)",
    accent: "#3730a3",
  },
  {
    title: "AIPVend — Smart Vending (Australia)",
    category: "WordPress Updates · Smart Retail",
    description:
      "Regular updates and checks on an Australian smart-vending company's website — machine platforms, product ranges, and deployment information kept current for business enquiries.",
    deliverables: ["Content updates", "Product page checks", "Regular site checks"],
    link: "https://aipvend.com/",
    domain: "aipvend.com",
    image: "/projects/aipvend.jpg",
    imageAlt: "Screenshot of the AIPVend homepage — AI Powered Vending",
    group: "maintained",
    gradient: "linear-gradient(135deg,#ffedd5 0%,#fed7aa 45%,#fbcfe8 100%)",
    accent: "#c2410c",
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
      "Elementor",
      "Duplicator Pro — backup & migration",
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
