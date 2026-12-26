import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import MotionEffects from "@/components/motion-effects";
import Navbar from "@/components/navbar";
import ThreeHero from "@/components/three-hero";
import Avatar from "@/components/avatar";
import ContactForm from "@/components/contact-form";
import {
  faqs,
  marqueeSkills,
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
    title: "Look credible at first glance",
    text: "Customers judge a business in seconds. A clean, professional website makes them confident they're in the right place — before they ever pick up the phone.",
  },
  {
    Icon: PhoneCall,
    tile: "bg-blue-600/10 text-blue-700",
    title: "Turn visits into inquiries",
    text: "Clear services and obvious ways to get in touch mean interested visitors actually become calls, messages, and customers — not just another closed tab.",
  },
  {
    Icon: RefreshCw,
    tile: "bg-amber-600/10 text-amber-700",
    title: "Stay current, without the stress",
    text: "New promotion, changed hours, a page that needs rewording? Send me a message and it's handled — you run your business, I keep your website current.",
  },
];

const serviceColors: Record<string, { tile: string; dot: string }> = {
  globe: { tile: "bg-blue-600/10 text-blue-700 group-hover:bg-blue-600", dot: "bg-blue-600" },
  refresh: { tile: "bg-teal-600/10 text-teal-700 group-hover:bg-teal-600", dot: "bg-teal-600" },
  wrench: { tile: "bg-violet-600/10 text-violet-700 group-hover:bg-violet-600", dot: "bg-violet-600" },
  code: { tile: "bg-amber-600/10 text-amber-700 group-hover:bg-amber-600", dot: "bg-amber-600" },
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

function BrowserMockup({ gradient, accent, title }: { gradient: string; accent: string; title: string }) {
  return (
    <div className="relative h-56 overflow-hidden sm:h-64" style={{ background: gradient }} aria-hidden="true">
      <div className="absolute inset-x-6 top-8 rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur transition duration-500 group-hover:-translate-y-1.5">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-ink/40">{title}</span>
        </div>
        <div className="h-3.5 w-3/5 rounded-full bg-ink/80" />
        <div className="mt-2.5 h-2 w-4/5 rounded-full bg-ink/25" />
        <div className="mt-1.5 h-2 w-2/3 rounded-full bg-ink/25" />
        <div className="mt-4 flex gap-2">
          <span className="h-6 w-20 rounded-full" style={{ background: accent }} />
          <span className="h-6 w-16 rounded-full border border-ink/20 bg-white" />
        </div>
      </div>
      <div className="absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
    </div>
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
              <p
                data-hero
                className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/70 shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {site.availability}
              </p>

              <h1 className="mt-7 text-[2.9rem] font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.2rem]">
                <span className="block" data-hero>Samuel</span>
                <span className="block font-serif-display font-normal italic text-accent" data-hero>Demetrio</span>
              </h1>

              <p data-hero className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-ink/55 sm:text-sm">
                {site.fullName} · {site.degree} · {site.universityShort}
              </p>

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

              <ul data-hero className="mt-7 space-y-2.5" aria-label="What working with me is like">
                {site.heroHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5 text-sm font-medium text-ink/75">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>

              <dl data-hero className="mt-12 grid max-w-xl grid-cols-1 gap-4 border-t border-ink/10 pt-7 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Education</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">BS Information Technology · {site.universityShort} · 2026</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">Career Path</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">OJT → Associate WordPress Developer (present)</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">This site is built with</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">Next.js · GSAP · Three.js</dd>
                </div>
              </dl>
            </div>

            {/* 3D hero card */}
            <div data-hero className="relative mx-auto w-full max-w-[520px]">
              <div className="animate-floaty-slow absolute -left-4 top-10 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex">
                <Globe className="h-3.5 w-3.5 text-accent" /> WordPress
              </div>
              <div className="animate-floaty absolute -right-3 top-1/3 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex">
                <Sparkles className="h-3.5 w-3.5 text-violet-500" /> GSAP Motion
              </div>
              <div className="animate-floaty absolute -left-3 bottom-36 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-lg sm:flex" style={{ animationDelay: "1.2s" }}>
                <Code2 className="h-3.5 w-3.5 text-teal-500" /> Next.js + Tailwind
              </div>

              <div className="relative h-[460px] overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-br from-white via-blue-50/80 to-violet-50 shadow-[0_32px_80px_-24px_rgba(37,69,255,0.35)] sm:h-[540px]">
                <ThreeHero />
                <p className="absolute left-5 top-5 z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
                  Interactive 3D · Three.js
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
            </div>
          </div>
        </section>

        {/* ───────────────────────── Marquee ───────────────────────── */}
        <section className="overflow-hidden bg-ink py-4" aria-label="Skills ticker">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap pr-8">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span key={`${skill}-${i}`} className="flex items-center gap-8 text-sm font-semibold text-white/75">
                {skill}
                <span className={`h-1.5 w-1.5 rounded-full ${["bg-sky-400", "bg-amber-400", "bg-emerald-400", "bg-violet-400"][i % 4]}`} aria-hidden="true" />
              </span>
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
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {whyCards.map(({ Icon, tile, title, text }) => (
                <article
                  key={title}
                  data-reveal
                  className="rounded-[1.5rem] border border-ink/10 bg-paper p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(16,19,24,0.35)]"
                >
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tile}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────────── Work ───────────────────────── */}
        <section id="work" className="scroll-mt-24 bg-[#F1F5FA]">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Selected Work"
                eyebrowClassName="text-blue-700"
                accentClassName="text-blue-700"
                title="Built & updated"
                accent="WordPress sites"
                description="Work built around one goal: helping customers understand your business clearly — and reach you with confidence. (Samples below — replaced with real project links in src/data/site.ts.)"
              />
              <span data-reveal className="rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                Samples — swap in real projects
              </span>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  data-reveal
                  className="group overflow-hidden rounded-[1.75rem] border border-blue-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-20px_rgba(30,64,175,0.35)]"
                >
                  <BrowserMockup gradient={project.gradient} accent={project.accent} title={project.category} />
                  <div className="p-6 sm:p-7">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">{project.category}</p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/65">{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Deliverables">
                      {project.deliverables.map((item) => (
                        <li key={item} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900/70">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={project.link}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:gap-2.5"
                    >
                      View live project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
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
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] ?? Globe;
                const colors = serviceColors[service.icon] ?? serviceColors.globe;
                return (
                  <article
                    key={service.title}
                    data-reveal
                    className="group rounded-[1.5rem] border border-amber-900/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(180,83,9,0.35)]"
                  >
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:text-white ${colors.tile}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold tracking-tight">{service.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65">{service.description}</p>
                    <ul className="mt-5 space-y-2">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-ink/70">
                          <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${colors.dot}`} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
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
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {skillGroups.map((group, i) => (
                <article key={group.title} data-reveal className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-7 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.09]">
                  <h3 className="text-lg font-bold tracking-tight text-white">{group.title}</h3>
                  <p className={`mt-1.5 font-mono text-[11px] uppercase tracking-wider ${["text-sky-300", "text-violet-300", "text-amber-300"][i % 3]}`}>{group.badge}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-sm font-medium text-white/80 transition hover:border-sky-300/60 hover:text-sky-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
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

            <ol className="relative space-y-0 border-l-2 border-emerald-900/15 pl-8">
              {timeline.map((item) => (
                <li key={item.title} data-reveal className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-[3px] border-[#ECF6F0] bg-emerald-600 shadow" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">{item.period}</p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-ink/65">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────────────────── About ───────────────────────── */}
        <section id="about" className="scroll-mt-24 bg-[#F4F1FB]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div data-reveal className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-violet-400/15 to-teal-300/20 blur-xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-4 shadow-xl">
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
              <p className="mt-3 text-center font-mono text-[11px] text-ink/45">
                Placeholder portrait — replace public/avatar.svg with your real photo
              </p>
            </div>

            <div>
              <SectionHeading eyebrow="About Me" eyebrowClassName="text-violet-700" accentClassName="text-violet-700" title="Hi, I&apos;m" accent="Samuel" />
              <div data-reveal className="mt-5 space-y-4 text-lg leading-relaxed text-ink/70">
                <p>
                  I&apos;m <strong className="font-semibold text-ink">Samuel Ruther Ford T. Demetrio</strong>, a{" "}
                  <strong className="font-semibold text-ink">BS Information Technology</strong> graduate of the{" "}
                  <strong className="font-semibold text-ink">University of Science and Technology of Southern Philippines (USTP)</strong>.
                  I completed the 4-year course and graduated on{" "}
                  <strong className="font-semibold text-ink">July 15, 2026</strong>. After my OJT, I stepped into my
                  professional role as an <strong className="font-semibold text-ink">Associate Web WordPress Developer</strong> —
                  the work I still do today.
                </p>
                <p>
                  Most business owners know their website needs attention — but they don&apos;t have time to learn
                  WordPress, and they shouldn&apos;t have to. My path was hands-on from the start: during my OJT I handled
                  real business websites, and after my OJT I continued the same work professionally — building complete
                  sites, refreshing pages, and making the changes owners request. It taught me what clients actually
                  value: <em className="font-serif-display text-xl text-ink">a website they can trust — and never have to worry about.</em>
                </p>
                <p>
                  Alongside WordPress, I&apos;m building with modern frameworks — Next.js, React, TypeScript, Tailwind CSS,
                  GSAP and Three.js — so businesses get a website that not only stays current, but loads fast and feels
                  premium to use. This portfolio is built with exactly that stack.
                </p>
              </div>
              <ul data-reveal className="mt-8 grid gap-3 text-[15px] sm:grid-cols-2">
                {[
                  ["Role", `${site.role} · Post-OJT → Present`],
                  ["Degree", `${site.degree} · ${site.universityShort}`],
                  ["University", site.university],
                  ["Also builds", "Next.js front-end pages"],
                ].map(([label, value]) => (
                  <li key={label} className="rounded-2xl border border-violet-900/10 bg-white px-5 py-4 shadow-sm">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-violet-700/70">{label}</span>
                    <span className="mt-1 block font-semibold">{value}</span>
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
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <article key={step.step} data-reveal className="rounded-[1.5rem] border border-orange-900/10 bg-white p-7 shadow-sm">
                  <p className={`font-serif-display text-5xl italic ${["text-orange-600", "text-teal-600", "text-blue-600", "text-violet-600"][i % 4]}`}>{step.step}</p>
                  <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{step.text}</p>
                </article>
              ))}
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
                      aria-label={`${site.firstName} on ${social.label} (replace placeholder link)`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 font-mono text-xs font-bold tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-ink"
                    >
                      {socialGlyphs[social.icon] ?? social.label.slice(0, 2).toUpperCase()}
                    </a>
                  ))}
                </div>
                <p className="mt-2 text-xs text-white/50">Social links open platform homepages for now — paste your real profile URLs in src/data/site.ts.</p>
              </div>
            </div>

            <div data-reveal className="rounded-[1.75rem] border border-ink/10 bg-white p-6 text-ink shadow-[0_28px_70px_-24px_rgba(0,0,0,0.55)] sm:p-9">
              <h3 className="text-xl font-bold tracking-tight">Start a project</h3>
              <p className="mt-1.5 text-[15px] text-ink/60">Tell me a little about your business — this opens a ready-to-send email to me.</p>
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
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-serif-display text-lg text-ink">{site.initials}</span>
            <div className="leading-tight">
              <p className="font-bold">{site.fullName}</p>
              <p className="text-sm text-white/60">{site.role} · {site.degree} ’26</p>
            </div>
          </div>
          <p className="font-mono text-xs text-white/50">
            Built with Next.js · Tailwind CSS · GSAP · Three.js — deployed on Vercel
          </p>
          <p className="text-sm text-white/50">© 2026 {site.fullName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
