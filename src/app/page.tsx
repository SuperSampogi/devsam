import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Briefcase,
  ClipboardList,
  Code2,
  Copy,
  DatabaseBackup,
  Eye,
  FileCode2,
  Globe,
  GraduationCap,
  Hammer,
  Landmark,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PenLine,
  PhoneCall,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import MotionEffects from "@/components/motion-effects";
import Navbar from "@/components/navbar";
import DeveloperDesk from "@/components/developer-desk";
import Avatar from "@/components/avatar";
import ContactForm from "@/components/contact-form";
import TiltCard from "@/components/tilt-card";
import {
  faqs,
  processSteps,
  projects,
  services,
  site,
  skillGroups,
  socials,
  timeline,
} from "@/data/site";

const serviceIcons: Record<string, typeof Globe> = {
  globe: Globe,
  refresh: RefreshCw,
  wrench: Wrench,
  code: Code2,
};

/* Brand icons were removed from Lucide — use clean typographic glyphs instead. */
const socialGlyphs: Record<string, string> = {
  github: "GH",
  linkedin: "in",
  facebook: "f",
  instagram: "IG",
};

const whyCards = [
  {
    Icon: ShieldCheck,
    tile: "bg-emerald-600/10 text-emerald-700",
    bar: "from-emerald-400 to-teal-500",
    shadow: "hover:shadow-[0_28px_55px_-22px_rgba(5,150,105,0.5)]",
    title: "Look credible at first glance",
    text: "Customers judge a business in seconds. A clean, professional website makes them confident they're in the right place — before they ever pick up the phone.",
  },
  {
    Icon: PhoneCall,
    tile: "bg-blue-600/10 text-blue-700",
    bar: "from-blue-400 to-indigo-500",
    shadow: "hover:shadow-[0_28px_55px_-22px_rgba(37,99,235,0.5)]",
    title: "Turn visits into inquiries",
    text: "Clear services and obvious ways to get in touch mean interested visitors actually become calls, messages, and customers — not just another closed tab.",
  },
  {
    Icon: RefreshCw,
    tile: "bg-amber-600/10 text-amber-700",
    bar: "from-amber-400 to-orange-500",
    shadow: "hover:shadow-[0_28px_55px_-22px_rgba(217,119,6,0.5)]",
    title: "Stay current, without the stress",
    text: "New promotion, changed hours, a page that needs rewording? Send me a message and it's handled — you run your business, I keep your website current.",
  },
];

/* WordPress toolkit marquee — each tool gets a brand-colored icon chip.
   Colors: WordPress #21759b · Elementor #d30c5c · HTML5 #e34f26 ·
   CSS3 #1572b6 · JavaScript #f7df1e · Duplicator Pro violet. */
const marqueeTools = [
  { label: "WordPress", Icon: Globe, chip: "bg-[#21759b] text-white" },
  { label: "Elementor", Icon: LayoutTemplate, chip: "bg-[#d30c5c] text-white" },
  { label: "HTML5", Icon: FileCode2, chip: "bg-[#e34f26] text-white" },
  { label: "CSS3", Icon: Palette, chip: "bg-[#1572b6] text-white" },
  { label: "JavaScript", Icon: Braces, chip: "bg-[#f7df1e] text-[#111111]" },
  { label: "Duplicator Pro", Icon: Copy, chip: "bg-violet-600 text-white" },
  { label: "Backups & Migration", Icon: DatabaseBackup, chip: "bg-teal-600 text-white" },
  { label: "Content Updates", Icon: PenLine, chip: "bg-emerald-600 text-white" },
];

const serviceColors: Record<string, { tile: string; dot: string; bar: string }> = {
  globe: { tile: "bg-blue-600/10 text-blue-700 group-hover:bg-blue-600", dot: "bg-blue-600", bar: "from-blue-400 to-indigo-500" },
  refresh: { tile: "bg-teal-600/10 text-teal-700 group-hover:bg-teal-600", dot: "bg-teal-600", bar: "from-teal-400 to-emerald-500" },
  wrench: { tile: "bg-violet-600/10 text-violet-700 group-hover:bg-violet-600", dot: "bg-violet-600", bar: "from-violet-400 to-purple-500" },
  code: { tile: "bg-amber-600/10 text-amber-700 group-hover:bg-amber-600", dot: "bg-amber-600", bar: "from-amber-400 to-orange-500" },
};

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  dark = false,
  eyebrowClassName,
  accentClassName = "text-accent",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  dark?: boolean;
  eyebrowClassName?: string;
  accentClassName?: string;
}) {
  return (
    <div className="max-w-3xl" data-reveal>
      <p className={`font-mono text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowClassName ?? (dark ? "text-sky-300" : "text-accent")}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl ${dark ? "text-white" : ""}`}>
        {title}{" "}
        {accent && <span className={`font-serif-display font-normal italic ${dark ? "text-sky-300" : accentClassName}`}>{accent}</span>}
      </h2>
      {description && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink/65"}`}>{description}</p>}
    </div>
  );
}

function ProjectVisual({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="relative h-56 overflow-hidden sm:h-64" style={{ background: project.gradient }}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/35 to-transparent" aria-hidden="true" />
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70 shadow-sm backdrop-blur">
        {project.group === "built" ? "Built by me" : "Updated by me"}
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-ink/50 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur">
        {project.domain}
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article
      data-reveal
      className="group overflow-hidden rounded-[1.75rem] border border-blue-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-20px_rgba(30,64,175,0.35)]"
    >
      <ProjectVisual project={project} />
      <div className="p-6 sm:p-7">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-ink/65">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Work involved">
          {project.deliverables.map((item) => (
            <li key={item} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900/70">
              {item}
            </li>
          ))}
        </ul>
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${project.title} website (opens in a new tab)`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:gap-2.5"
        >
          Visit live website <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div id="top" className="relative">
      <MotionEffects />
      <Navbar />

      <main>
        {/* ───────────────────────── Hero ───────────────────────── */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFEF8_0%,#F5F6FF_55%,#EDF6F4_100%)] pt-[72px]">
          <div className="bg-dots absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
          <div className="absolute bottom-0 left-[-8%] h-[380px] w-[380px] rounded-full bg-violet-400/20 blur-3xl" aria-hidden="true" />
          <div className="absolute right-[28%] top-[42%] h-[300px] w-[300px] rounded-full bg-teal-300/20 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
            <div>
              <p data-hero className="flex items-center gap-3 text-[15px] font-semibold text-ink/75">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                Hello, I&apos;m a <span className="text-accent">WordPress Developer</span>
              </p>

              <h1 className="mt-4 whitespace-nowrap text-[2.5rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-6xl xl:text-[5rem]">
                <span className="inline-block" data-hero>Samuel</span>{" "}
                <span className="inline-block font-serif-display font-normal italic text-accent" data-hero>Demetrio</span>
              </h1>

              <p data-hero className="mt-7 max-w-xl text-2xl font-bold leading-snug tracking-tight sm:text-[1.75rem]">
                {site.heroLead}
              </p>

              <p data-hero className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">
                {site.heroIntro}
              </p>

              <div data-hero className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent"
                >
                  View my work <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/80 px-7 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Mail className="h-4 w-4" /> Start a project
                </a>
              </div>

            </div>

            {/* Animated developer-desk hero card */}
            <div data-hero className="relative mx-auto w-full max-w-[520px]">
              <div className="animate-floaty-slow absolute -left-4 top-10 z-20 hidden items-center gap-2 rounded-full border border-sky-900/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex">
                <Globe className="h-3.5 w-3.5 text-[#21759b]" /> WordPress Builds
              </div>
              <div className="animate-floaty absolute -right-3 top-1/3 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex">
                <RefreshCw className="h-3.5 w-3.5 text-teal-600" /> Content Updates
              </div>
              <div className="animate-floaty absolute -left-3 bottom-36 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex" style={{ animationDelay: "1.2s" }}>
                <Wrench className="h-3.5 w-3.5 text-amber-600" /> Site Support &amp; Fixes
              </div>

              <TiltCard maxTilt={3} className="h-[460px] rounded-[2rem] shadow-[0_32px_80px_-24px_rgba(33,117,155,0.45)] sm:h-[540px]">
                <div className="relative h-full overflow-hidden rounded-[2rem] border border-sky-900/10 bg-gradient-to-br from-white via-sky-50 to-blue-100/70">
                <DeveloperDesk />
                <p className="absolute left-5 top-5 z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#21759b]">
                  Live Workspace · WordPress Development
                </p>
                <div className="absolute inset-x-5 bottom-5 z-10 flex items-center gap-4 rounded-2xl border border-white/60 bg-white/75 p-4 shadow-lg backdrop-blur-xl">
                  <Avatar className="h-14 w-14 shrink-0 shadow-md" />
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold">{site.fullName}</p>
                    <p className="text-sm text-ink/60">{site.role}</p>
                  </div>
                  <span className="ml-auto hidden shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-600 sm:block">
                    Available
                  </span>
                </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ───────────────────────── Marquee ───────────────────────── */}
        <section className="overflow-hidden bg-ink py-4" aria-label="WordPress tools ticker">
          <div className="animate-marquee flex w-max items-center whitespace-nowrap">
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} aria-hidden={copy > 0} className="flex items-center">
                {marqueeTools.map(({ label, Icon, chip }) => (
                  <span key={label} className="mx-5 flex items-center gap-3 text-sm font-semibold text-white/85">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg shadow-sm ${chip}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────── Why hire me / outcomes ─────────────────── */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading
              eyebrow="Why Work With Me"
              eyebrowClassName="text-violet-700"
              accentClassName="text-violet-700"
              title="Your website should bring you customers,"
              accent="not extra work"
              description="Most business owners don't have time to wrestle with WordPress — and shouldn't have to. Here's what working with me actually gets you:"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3 [perspective:1200px]">
              {whyCards.map(({ Icon, tile, bar, shadow, title, text }) => (
                <TiltCard key={title} maxTilt={5} className="h-full rounded-[1.5rem]">
                  <article
                    data-reveal
                    className={`group relative h-full overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper p-7 pt-8 shadow-sm transition-shadow duration-300 ${shadow}`}
                  >
                    <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${bar}`} aria-hidden="true" />
                    <Icon
                      className="absolute -bottom-7 -right-7 h-32 w-32 rotate-12 opacity-[0.07] transition duration-500 group-hover:rotate-0 group-hover:opacity-[0.12]"
                      aria-hidden="true"
                    />
                    <span className={`relative inline-flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${tile}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="relative mt-5 text-lg font-bold tracking-tight">{title}</h3>
                    <p className="relative mt-2.5 text-[15px] leading-relaxed text-ink/65">{text}</p>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────────── Work ───────────────────────── */}
        <section id="work" className="scroll-mt-24 bg-[#F1F5FA]">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <SectionHeading
              eyebrow="Selected Work"
              eyebrowClassName="text-blue-700"
              accentClassName="text-blue-700"
              title="Built & updated"
              accent="WordPress sites"
              description="Real websites from my actual WordPress work — sites I built from the ground up, and established sites I update and check regularly so they stay current for customers. Click any project to visit it live."
            />

            <div className="mt-14 space-y-16">
              {[
                {
                  key: "built" as const,
                  Icon: Hammer,
                  tile: "bg-blue-600/10 text-blue-700",
                  title: "Built with WordPress",
                  blurb: "Complete websites built from the ground up.",
                },
                {
                  key: "maintained" as const,
                  Icon: RefreshCw,
                  tile: "bg-emerald-600/10 text-emerald-700",
                  title: "Maintain & Update Regularly",
                  blurb: "Established websites I keep current — updates and regular checks.",
                },
              ].map((group) => (
                <div key={group.key}>
                  <div data-reveal className="flex flex-wrap items-center gap-4">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${group.tile}`}>
                      <group.Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">{group.title}</h3>
                      <p className="text-sm text-ink/60">{group.blurb}</p>
                    </div>
                    <span className="ml-auto hidden h-px flex-1 bg-blue-900/10 sm:block" aria-hidden="true" />
                  </div>
                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {projects
                      .filter((project) => project.group === group.key)
                      .map((project) => (
                        <ProjectCard key={project.domain} project={project} />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────────── Services ───────────────────────── */}
        <section id="services" className="scroll-mt-24 border-y border-amber-900/10 bg-[#FFF8ED]">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <SectionHeading
              eyebrow="Services"
              eyebrowClassName="text-amber-700"
              accentClassName="text-amber-700"
              title="What I can do"
              accent="for your website"
              description="New website or a quick update — straightforward WordPress help, handled carefully and explained clearly, with zero tech jargon."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [perspective:1200px]">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] ?? Globe;
                const colors = serviceColors[service.icon] ?? serviceColors.globe;
                return (
                  <TiltCard key={service.title} maxTilt={6} className="h-full rounded-[1.5rem]">
                    <article
                      data-reveal
                      className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-amber-900/10 bg-white p-7 pt-8 shadow-sm transition-shadow duration-300 hover:shadow-[0_28px_55px_-22px_rgba(180,83,9,0.45)]"
                    >
                      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${colors.bar}`} aria-hidden="true" />
                      <Icon
                        className="absolute -bottom-7 -right-7 h-32 w-32 rotate-12 opacity-[0.06] transition duration-500 group-hover:rotate-0 group-hover:opacity-[0.11]"
                        aria-hidden="true"
                      />
                      <span className={`relative inline-flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-white ${colors.tile}`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="relative mt-5 text-lg font-bold tracking-tight">{service.title}</h3>
                      <p className="relative mt-2.5 text-[15px] leading-relaxed text-ink/65">{service.description}</p>
                      <ul className="relative mt-5 space-y-2">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm text-ink/70 transition duration-300 group-hover:translate-x-1">
                            <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${colors.dot}`} aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#contact"
                        className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-amber-700 transition hover:gap-2.5"
                        aria-label={`Request ${service.title} — go to contact form`}
                      >
                        Request this service <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </article>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────────────────────── Skills ───────────────────────── */}
        <section id="skills" className="relative scroll-mt-24 overflow-hidden bg-[#0B1220]">
          <div className="absolute -top-40 left-[8%] h-[380px] w-[380px] rounded-full bg-blue-600/25 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-48 right-[4%] h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <SectionHeading
              dark
              eyebrow="Skills & Stack"
              title="WordPress depth,"
              accent="modern breadth"
              description="My hands-on experience is WordPress — builds, content and contact updates. This portfolio itself is proof of the modern frameworks I now work with."
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-3 [perspective:1200px]">
              {skillGroups.map((group, i) => {
                const GroupIcon = [Hammer, Code2, GraduationCap][i % 3];
                return (
                  <TiltCard key={group.title} maxTilt={5} className="h-full rounded-[1.5rem]">
                    <article
                      data-reveal
                      className={`group relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-7 shadow-lg backdrop-blur transition duration-300 hover:bg-white/[0.09] ${["hover:border-sky-300/40 hover:shadow-[0_28px_55px_-22px_rgba(56,189,248,0.55)]", "hover:border-violet-300/40 hover:shadow-[0_28px_55px_-22px_rgba(167,139,250,0.55)]", "hover:border-amber-300/40 hover:shadow-[0_28px_55px_-22px_rgba(251,191,36,0.5)]"][i % 3]}`}
                    >
                      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${["from-sky-400 to-blue-600", "from-violet-400 to-purple-600", "from-amber-300 to-orange-500"][i % 3]}`} aria-hidden="true" />
                      <GroupIcon className="absolute -bottom-8 -right-8 h-36 w-36 rotate-12 opacity-[0.05] transition duration-500 group-hover:rotate-0 group-hover:opacity-[0.09]" aria-hidden="true" />
                      <div className="relative flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-white">{group.title}</h3>
                          <p className={`mt-1.5 font-mono text-[11px] uppercase tracking-wider ${["text-sky-300", "text-violet-300", "text-amber-300"][i % 3]}`}>{group.badge}</p>
                        </div>
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${["bg-sky-400/15 text-sky-300", "bg-violet-400/15 text-violet-300", "bg-amber-400/15 text-amber-300"][i % 3]}`}>
                          <GroupIcon className="h-5 w-5" />
                        </span>
                      </div>
                      <ul className="relative mt-6 flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-sm font-medium text-white/80 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/15 hover:text-sky-200"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────────────────────── Experience ───────────────────────── */}
        <section className="border-y border-emerald-900/10 bg-[#ECF6F0]">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Journey"
                eyebrowClassName="text-emerald-700"
                accentClassName="text-emerald-700"
                title="Fresh graduate,"
                accent="real site experience"
                description="I completed the 4-year BS Information Technology course at the University of Science and Technology of Southern Philippines (USTP) and graduated on July 15, 2026. During my OJT I handled real WordPress work — and after my OJT, I stepped into the professional Associate WordPress Developer role, which I still do today."
              />
              <div data-reveal className="mt-9 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  <GraduationCap className="h-4 w-4 shrink-0" /> {site.degreeShort} · {site.universityShort} · Class of 2026
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/20 bg-white/70 px-4 py-2 text-sm font-semibold">
                  <Briefcase className="h-4 w-4 shrink-0 text-emerald-700" /> {site.role} · Post-OJT → Present
                </span>
              </div>
            </div>

            <ol className="relative space-y-5 pl-8">
              <span className="absolute bottom-1 left-[-1px] top-1 w-[3px] rounded-full bg-gradient-to-b from-emerald-500 via-teal-500 to-violet-500" aria-hidden="true" />
              {timeline.map((item, i) => {
                const NodeIcon = [GraduationCap, ClipboardList, Briefcase, Sparkles][i % 4];
                return (
                  <li key={item.title} data-reveal className="group relative">
                    <span
                      className={`absolute -left-[50px] top-4 flex h-9 w-9 items-center justify-center rounded-full text-white shadow-md ring-4 ring-[#ECF6F0] transition duration-300 group-hover:scale-110 ${["bg-emerald-600", "bg-teal-600", "bg-blue-600", "bg-violet-600"][i % 4]}`}
                      aria-hidden="true"
                    >
                      <NodeIcon className="h-4 w-4" />
                    </span>
                    <div className="rounded-2xl border border-emerald-900/10 bg-white/70 p-5 shadow-sm backdrop-blur transition duration-300 group-hover:border-emerald-500/30 group-hover:bg-white group-hover:shadow-[0_20px_45px_-20px_rgba(5,150,105,0.5)]">
                      <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${["text-emerald-700", "text-teal-700", "text-blue-700", "text-violet-700"][i % 4]}`}>{item.period}</p>
                      <h3 className="mt-1.5 text-xl font-bold tracking-tight">{item.title}</h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-ink/65">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ───────────────────────── About ───────────────────────── */}
        <section id="about" className="relative scroll-mt-24 overflow-hidden bg-[#F4F1FB]">
          <div className="absolute -top-24 right-[10%] h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" aria-hidden="true" />
          <div className="absolute bottom-0 left-[-6%] h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div data-reveal className="relative mx-auto w-full max-w-[420px] [perspective:1200px]">
              <div className="absolute -right-9 -top-9 h-32 w-32 rounded-full border-2 border-dashed border-violet-400/40 motion-safe:animate-[spin_22s_linear_infinite]" aria-hidden="true">
                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500" />
              </div>
              <TiltCard className="rounded-[2rem]">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-violet-400/20 to-teal-300/25 blur-xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-4 shadow-[0_32px_70px_-24px_rgba(109,40,217,0.45)]">
                  <Avatar className="aspect-square w-full !rounded-[1.5rem]" />
                  <div className="flex items-center justify-between px-2 pb-2 pt-4">
                    <div>
                      <p className="font-bold">{site.firstName} {site.lastName}</p>
                      <p className="text-sm text-ink/55">{site.role}</p>
                    </div>
                    <span className="rounded-full bg-violet-600/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-700">
                      Class of 2026
                    </span>
                  </div>
                </div>
                <div className="absolute -right-3 top-10 hidden [transform:translateZ(48px)] sm:block" aria-hidden="true">
                  <div className="animate-floaty-slow flex items-center gap-2 rounded-full border border-sky-900/10 bg-white px-4 py-2 text-xs font-bold shadow-lg">
                    <Globe className="h-3.5 w-3.5 text-[#21759b]" /> WordPress Builds
                  </div>
                </div>
                <div className="absolute -left-3 bottom-28 hidden [transform:translateZ(36px)] sm:block" aria-hidden="true">
                  <div className="animate-floaty flex items-center gap-2 rounded-full border border-violet-900/10 bg-white px-4 py-2 text-xs font-bold shadow-lg" style={{ animationDelay: "1.1s" }}>
                    <GraduationCap className="h-3.5 w-3.5 text-violet-600" /> BSIT · USTP
                  </div>
                </div>
              </TiltCard>
            </div>

            <div>
              <SectionHeading eyebrow="About Me" eyebrowClassName="text-violet-700" accentClassName="text-violet-700" title="Hi, I&apos;m" accent="Samuel" />
              <div data-reveal className="mt-5 space-y-4 text-lg leading-relaxed text-ink/70">
                <p>
                  I&apos;m <strong className="font-semibold text-ink">Samuel Ruther Ford T. Demetrio</strong>, a{" "}
                  <strong className="font-semibold text-ink">BS Information Technology</strong> graduate of the{" "}
                  <strong className="font-semibold text-ink">University of Science and Technology of Southern Philippines (USTP)</strong>.
                  After my OJT, I stepped into a professional role as an{" "}
                  <strong className="font-semibold text-ink">Associate Web WordPress Developer</strong> — the work I still
                  do today.
                </p>
                <p>
                  Business owners shouldn&apos;t have to wrestle with WordPress. That&apos;s my job: building complete
                  websites, refreshing pages, and handling updates carefully — so your site stays current and{" "}
                  <em className="font-serif-display text-xl text-ink">trustworthy</em>. You run your business; I&apos;ll
                  handle the website.
                </p>
              </div>
              <ul data-reveal className="mt-8 grid gap-3 text-[15px] sm:grid-cols-2">
                {[
                  { label: "Role", value: `${site.role} · Post-OJT → Present`, Icon: Briefcase, tile: "bg-blue-600/10 text-blue-700" },
                  { label: "Degree", value: `${site.degree} · ${site.universityShort}`, Icon: GraduationCap, tile: "bg-violet-600/10 text-violet-700" },
                  { label: "University", value: site.university, Icon: Landmark, tile: "bg-teal-600/10 text-teal-700" },
                  { label: "Focus", value: "WordPress builds & updates", Icon: Target, tile: "bg-amber-600/10 text-amber-700" },
                ].map(({ label, value, Icon, tile }) => (
                  <li
                    key={label}
                    className="group flex items-start gap-3.5 rounded-2xl border border-violet-900/10 bg-white px-5 py-4 shadow-sm transition duration-300 hover:border-violet-400/40 hover:shadow-[0_18px_40px_-18px_rgba(109,40,217,0.45)]"
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 ${tile}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-violet-700/70">{label}</span>
                      <span className="mt-1 block font-semibold leading-snug">{value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────────────────── Process ───────────────────────── */}
        <section className="border-y border-orange-900/10 bg-[#FFF4EC]">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <SectionHeading eyebrow="Process" eyebrowClassName="text-orange-700" accentClassName="text-orange-600" title="Simple, clear," accent="no surprises" />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [perspective:1200px]">
              {processSteps.map((step, i) => {
                const StepIcon = [MessageCircle, Hammer, Eye, Rocket][i % 4];
                const textColor = ["text-orange-600", "text-teal-600", "text-blue-600", "text-violet-600"][i % 4];
                return (
                  <TiltCard key={step.step} maxTilt={6} className="h-full rounded-[1.5rem]">
                    <article
                      data-reveal
                      className={`group relative h-full overflow-hidden rounded-[1.5rem] border border-orange-900/10 bg-white p-7 pt-8 shadow-sm transition-shadow duration-300 ${["hover:shadow-[0_28px_55px_-22px_rgba(234,88,12,0.5)]", "hover:shadow-[0_28px_55px_-22px_rgba(13,148,136,0.5)]", "hover:shadow-[0_28px_55px_-22px_rgba(37,99,235,0.5)]", "hover:shadow-[0_28px_55px_-22px_rgba(124,58,237,0.5)]"][i % 4]}`}
                    >
                      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${["from-orange-400 to-amber-500", "from-teal-400 to-emerald-500", "from-blue-400 to-indigo-500", "from-violet-400 to-purple-500"][i % 4]}`} aria-hidden="true" />
                      <span className={`pointer-events-none absolute -bottom-9 -right-2 select-none font-serif-display text-[8rem] italic leading-none opacity-[0.07] transition duration-500 group-hover:opacity-[0.13] ${textColor}`} aria-hidden="true">
                        {step.step}
                      </span>
                      <div className="relative flex items-start justify-between">
                        <p className={`font-serif-display text-5xl italic ${textColor}`}>{step.step}</p>
                        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${["bg-orange-600/10 text-orange-700", "bg-teal-600/10 text-teal-700", "bg-blue-600/10 text-blue-700", "bg-violet-600/10 text-violet-700"][i % 4]}`}>
                          <StepIcon className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="relative mt-4 text-lg font-bold">{step.title}</h3>
                      <p className="relative mt-2 text-[15px] leading-relaxed text-ink/65">{step.text}</p>
                    </article>
                    {i < processSteps.length - 1 && (
                      <span
                        className={`absolute -right-4 top-12 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-orange-900/10 bg-white shadow-md lg:flex ${textColor}`}
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────────────────────── FAQ ───────────────────────── */}
        <section className="bg-[#F6F6F2]">
          <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
          <SectionHeading eyebrow="FAQ" eyebrowClassName="text-slate-600" accentClassName="text-slate-700" title="Questions," accent="answered" />
          <div className="mt-12 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                data-reveal
                className="group rounded-2xl border border-slate-900/10 bg-white px-6 py-5 open:border-slate-500/40 open:shadow-[0_16px_40px_-18px_rgba(51,65,85,0.4)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-600/10 text-xl font-light text-slate-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink/65">{faq.a}</p>
              </details>
            ))}
          </div>
          </div>
        </section>

        {/* ───────────────────────── Contact ───────────────────────── */}
        <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(135deg,#0B1220_0%,#14245C_48%,#2545FF_135%)]">
          <div className="absolute -top-32 right-[10%] h-[340px] w-[340px] rounded-full bg-sky-400/20 blur-3xl" aria-hidden="true" />
          <div className="absolute bottom-0 left-[4%] h-[300px] w-[300px] rounded-full bg-violet-500/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                dark
                eyebrow="Contact"
                title="Let&apos;s build or update"
                accent="your website"
                description="Tell me what your business needs — a new website, or a page that finally needs updating. No pressure, no jargon: just a clear reply with the next steps."
              />

              <div data-reveal className="mt-10 space-y-4">
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-white backdrop-blur transition hover:border-sky-300/60 hover:bg-white/[0.14]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-sky-300"><Mail className="h-5 w-5" /></span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Email me at</span>
                    <span className="block font-semibold text-white">{site.email}</span>
                  </span>
                </a>
                <p className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-sky-300"><MapPin className="h-5 w-5" /></span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Based in</span>
                    <span className="block font-semibold text-white">{site.location}</span>
                  </span>
                </p>
              </div>

              <div data-reveal className="mt-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Find me online</p>
                <div className="mt-3 flex gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${site.firstName} on ${social.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-xs font-bold tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-ink"
                    >
                      {socialGlyphs[social.icon] ?? social.label.slice(0, 2).toUpperCase()}
                    </a>
                  ))}
                </div>
                <p className="mt-2 text-xs text-white/50">Follow my work and updates on Facebook and Instagram.</p>
              </div>
            </div>

            <div data-reveal className="rounded-[1.75rem] border border-ink/10 bg-white p-6 text-ink shadow-[0_28px_70px_-24px_rgba(0,0,0,0.55)] sm:p-9">
              <h3 className="text-xl font-bold tracking-tight">Start a project</h3>
              <p className="mt-1.5 text-[15px] text-ink/60">Tell me a little about your business — your message lands straight in my Gmail inbox.</p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="border-t border-white/10 bg-[#070B14] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-mono text-[15px] font-bold shadow-sm" aria-hidden="true">
              <span className="text-[#21759b]">{"</>"}</span>
            </span>
            <div className="leading-tight">
              <p className="text-[19px] font-extrabold tracking-tight text-white">
                Dev<span className="font-mono font-bold text-sky-400">{"</>"}</span>Sam<span className="text-sky-400">.</span>
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                Samuel Demetrio · WordPress Developer
              </p>
            </div>
          </div>
          <p className="text-sm text-white/50">© 2026 {site.fullName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
