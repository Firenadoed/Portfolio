"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  ChevronDown,
  Mail,
  Send,
  X,
  Check,
  Award,
  Play,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiSupabase,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiThreedotjs,
  SiExpress,
} from "react-icons/si";
import { projects } from "@/data/projects";
import { workExperiences, certificates, Certificate } from "@/data/experience";
import Spotlight from "./Spotlight";
import CommandPalette from "./CommandPalette";
import GithubActivity from "./GithubActivity";
import TechStackIcons from "./TechStackIcons";

const GITHUB_AVATAR = "https://github.com/Firenadoed.png";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
];

const CORE_STACK = [
  { name: "React", icon: <SiReact className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Next.js", icon: <SiNextdotjs className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "TypeScript", icon: <SiTypescript className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Node.js", icon: <SiNodedotjs className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Express.js", icon: <SiExpress className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Supabase", icon: <SiSupabase className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Laravel", icon: <SiLaravel className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "PHP", icon: <SiPhp className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "MySQL", icon: <SiMysql className="h-3.5 w-3.5 text-neutral-300" /> },
  { name: "Three.js", icon: <SiThreedotjs className="h-3.5 w-3.5 text-neutral-300" /> },
];

export default function PortfolioShell() {
  const [activeSection, setActiveSection] = useState("about");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [expandedExp, setExpandedExp] = useState<string | null>(
    workExperiences[0]?.id ?? null
  );
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [sending, setSending] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setFormFeedback(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormFeedback({ type: "success", text: "Message sent. I'll get back to you soon." });
        form.reset();
      } else {
        setFormFeedback({ type: "error", text: "Could not send message. Please email me directly." });
      }
    } catch {
      setFormFeedback({ type: "error", text: "Network error. Please try emailing directly." });
    } finally {
      setSending(false);
    }
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText("rohancalape@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-neutral-400">
      <Spotlight />
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />

      {/* kroszborg.co-style Floating Glass Top Pill Navbar with Active Section Indicator */}
      <nav
        aria-label="Primary navigation"
        className="fixed left-1/2 top-4 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-full border border-white/10 bg-[#0A0A0A]/80 px-2.5 py-1.5 backdrop-blur-xl pill-inset"
      >
        <div className="flex items-center justify-between gap-2">
          {/* Left: Mini GitHub Avatar + Name */}
          <a
            href="#about"
            className="flex shrink-0 items-center gap-2 rounded-full py-0.5 pl-0.5 pr-2 text-xs font-semibold text-neutral-100 transition hover:text-white"
          >
            <span className="relative h-6 w-6 overflow-hidden rounded-full border border-white/15 bg-neutral-900">
              <Image
                src={GITHUB_AVATAR}
                alt="Rohan Christopher Calape"
                fill
                sizes="24px"
                className="object-cover"
              />
            </span>
            <span className="hidden sm:inline">Rohan</span>
          </a>

          {/* Center: Scroll-spy Section Links */}
          <div className="flex items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    isActive
                      ? "bg-white/12 text-neutral-100 pill-inset"
                      : "text-neutral-400 hover:bg-white/[0.05] hover:text-neutral-200"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right: Ctrl+K Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label="Open search command palette"
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-neutral-400 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-neutral-100"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="hidden font-mono text-[10px] text-neutral-400 md:inline">
              Ctrl K
            </kbd>
          </button>
        </div>
      </nav>

      {/* Main Split-Pane Container */}
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 pb-16 pt-24 md:px-12 lg:pt-28">
        <div className="lg:flex lg:justify-between lg:gap-12">
          {/* LEFT STICKY SIDEBAR */}
          <header className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-8rem)] lg:w-[38%] lg:flex-col lg:justify-between">
            <div>
              {/* Identity Header: GitHub Avatar + Live Status */}
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-white/15 bg-neutral-900">
                  <Image
                    src={GITHUB_AVATAR}
                    alt="Rohan Christopher Calape"
                    fill
                    sizes="64px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-300 pill-inset">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>Available for opportunities</span>
                </div>
              </div>

              <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
                <a href="#about">Rohan Christopher Calape</a>
              </h1>
              <h2 className="mt-2 text-base font-medium tracking-tight text-neutral-300">
                Full Stack Developer · BS Computer Science
              </h2>

              {/* Short Bio with kroszborg-style inline dashed tech pills */}
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
                I build clean, reliable web applications and software systems with{" "}
                <span className="inline-flex items-center rounded border border-dashed border-white/25 bg-white/[0.06] px-1.5 py-0.5 text-xs font-medium text-neutral-200">
                  React
                </span>
                ,{" "}
                <span className="inline-flex items-center rounded border border-dashed border-white/25 bg-white/[0.06] px-1.5 py-0.5 text-xs font-medium text-neutral-200">
                  Next.js
                </span>
                ,{" "}
                <span className="inline-flex items-center rounded border border-dashed border-white/25 bg-white/[0.06] px-1.5 py-0.5 text-xs font-medium text-neutral-200">
                  TypeScript
                </span>
                , and{" "}
                <span className="inline-flex items-center rounded border border-dashed border-white/25 bg-white/[0.06] px-1.5 py-0.5 text-xs font-medium text-neutral-200">
                  Supabase
                </span>
                .
              </p>

              {/* kroszborg-style Compact Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-100 px-3.5 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-white"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.08] pill-inset"
                >
                  <span>Project Archive</span>
                </Link>
              </div>
            </div>

            {/* Social Links Footer in Sticky Sidebar */}
            <ul
              aria-label="Social links"
              className="mt-8 flex items-center gap-4 lg:mt-0"
            >
              <li>
                <a
                  href="https://github.com/Firenadoed"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-neutral-500 transition hover:text-neutral-100"
                >
                  <FaGithub className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rohan-christopher-calape-4008ab180/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-neutral-500 transition hover:text-neutral-100"
                >
                  <FaLinkedin className="h-5 w-5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy rohancalape@gmail.com"
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition hover:text-neutral-100"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="font-mono text-[11px] text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      <span className="font-mono text-[11px]">rohancalape@gmail.com</span>
                    </>
                  )}
                </button>
              </li>
            </ul>
          </header>

          {/* RIGHT SCROLLABLE MAIN COLUMN */}
          <main id="content" className="pt-14 lg:w-[62%] lg:pt-0">
            {/* 01 — ABOUT */}
            <section
              id="about"
              aria-label="About me"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  About
                </h2>
              </div>

              <div className="space-y-4 text-[15px] leading-relaxed text-neutral-400">
                <p>
                  I&apos;m a <span className="font-medium text-neutral-200">Computer Science</span>{" "}
                  student and full-stack software developer based in Dumaguete City, focused on
                  building thoughtful, responsive web applications and practical software systems.
                </p>
                <p>
                  Most recently, I engineered automated financial workflows — including an{" "}
                  <span className="font-medium text-neutral-200">Order of Payment System</span> and{" "}
                  <span className="font-medium text-neutral-200">Graduate Ledger</span> — during my
                  software engineering internship at Negros Oriental State University&apos;s
                  Accounting Office.
                </p>
                <p>
                  Across personal and academic builds, I enjoy working end-to-end across UI
                  engineering, relational database design, real-time APIs, and applied AI tooling.
                </p>
              </div>

              {/* Compact Core Stack Strip */}
              <div className="mt-8">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  Technologies I work with
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map((tech) => (
                    <Link
                      key={tech.name}
                      href={`/projects?tech=${encodeURIComponent(tech.name)}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-neutral-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white pill-inset"
                    >
                      {tech.icon}
                      <span>{tech.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* 02 — EXPERIENCE (Brittany dim-siblings + kroszborg expandable details) */}
            <section
              id="experience"
              aria-label="Work experience"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  Experience
                </h2>
              </div>

              <div className="mb-6 hidden items-center justify-between lg:flex">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
                  Experience
                </h2>
                <span className="font-mono text-[11px] text-neutral-600">
                  Click a role to expand details
                </span>
              </div>

              <ol className="group/list space-y-6">
                {workExperiences.map((exp) => {
                  const isExpanded = expandedExp === exp.id;
                  return (
                    <li key={exp.id}>
                      <div
                        onClick={() => setExpandedExp(isExpanded ? null : exp.id)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isExpanded}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setExpandedExp(isExpanded ? null : exp.id);
                          }
                        }}
                        className="group relative grid cursor-pointer gap-4 rounded-xl border border-transparent p-4 transition-all duration-200 sm:grid-cols-8 sm:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-45 hover:border-white/[0.08] hover:bg-white/[0.03] card-hover-surface"
                      >
                        <header className="mt-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500 sm:col-span-2">
                          {exp.period.replace(" — ", " – ")}
                        </header>

                        <div className="sm:col-span-6">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-[15px] font-medium leading-snug text-neutral-100 transition group-hover:text-white">
                                {exp.role}
                              </h3>
                              <p className="mt-0.5 text-sm text-neutral-400">
                                {exp.company} ·{" "}
                                <span className="text-neutral-500">{exp.location}</span>
                              </p>
                            </div>
                            <ChevronDown
                              className={`mt-1 h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                                isExpanded ? "rotate-180 text-neutral-300" : ""
                              }`}
                            />
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                            {exp.description}
                          </p>

                          {isExpanded && exp.highlights.length > 0 && (
                            <ul className="mt-3 space-y-1.5 border-l border-white/10 pl-3.5 text-xs leading-relaxed text-neutral-400">
                              {exp.highlights.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          )}

                          <ul
                            aria-label="Technologies used"
                            className="mt-3.5 flex flex-wrap gap-1.5"
                          >
                            {exp.techStack.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-neutral-300"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* 03 — PROJECTS (Brittany dim-siblings thumbnail rows + kroszborg status dot) */}
            <section
              id="projects"
              aria-label="Selected projects"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  Projects
                </h2>
              </div>

              <div className="mb-6 hidden items-center justify-between lg:flex">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
                  Selected Projects
                </h2>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] text-neutral-400 transition hover:text-neutral-100"
                >
                  <span>All projects</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <ul className="group/list space-y-6">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <div className="group relative grid gap-4 rounded-xl border border-transparent p-4 transition-all duration-200 sm:grid-cols-8 sm:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-45 hover:border-white/[0.08] hover:bg-white/[0.03] card-hover-surface">
                      {/* Thumbnail */}
                      <div className="sm:col-span-3 sm:mt-1">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative block aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-neutral-900 transition group-hover:border-white/25"
                        >
                          {project.video ? (
                            <>
                              <video
                                src={project.video}
                                poster={project.image}
                                muted
                                loop
                                autoPlay
                                playsInline
                                preload="metadata"
                                aria-label={`${project.title} intro video preview`}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0A0A0A]/80 px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-200 backdrop-blur-md">
                                <Play className="h-2.5 w-2.5 fill-current" />
                                Video
                              </span>
                            </>
                          ) : (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          )}
                        </Link>
                      </div>

                      {/* Details */}
                      <div className="sm:col-span-5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-medium leading-snug text-neutral-100">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="group/link inline-flex items-baseline gap-1 transition hover:text-white"
                            >
                              <span>{project.title}</span>
                              <ArrowUpRight className="inline-block h-3.5 w-3.5 shrink-0 translate-y-0.5 text-neutral-500 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-neutral-100" />
                            </Link>
                          </h3>
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                          {project.shortDescription}
                        </p>

                        <div className="mt-4">
                          <TechStackIcons items={project.techStack.slice(0, 6)} size="sm" />
                        </div>

                        {/* kroszborg-style footer row: emerald status dot + case study / live links */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3 text-xs">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>{project.status}</span>
                          </span>

                          <div className="flex items-center gap-4">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-neutral-400 transition hover:text-neutral-100"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 font-medium text-neutral-200 transition hover:text-white"
                            >
                              <span>Case Study</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pl-4">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-200 transition hover:text-white"
                >
                  <span className="border-b border-transparent pb-0.5 transition group-hover:border-neutral-200">
                    View Full Project Archive
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </div>
            </section>

            {/* 04 — CREDENTIALS */}
            <section
              id="credentials"
              aria-label="Credentials and certifications"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  Credentials
                </h2>
              </div>

              <h2 className="mb-6 hidden font-mono text-xs uppercase tracking-[0.18em] text-neutral-500 lg:block">
                Credentials
              </h2>

              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    onClick={() => cert.image && setSelectedCert(cert)}
                    role={cert.image ? "button" : undefined}
                    tabIndex={cert.image ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (cert.image && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setSelectedCert(cert);
                      }
                    }}
                    className="group grid cursor-pointer gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04] sm:grid-cols-8 sm:gap-6 pill-inset"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                        {cert.issueDate}
                      </span>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-400">
                        <Award className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Verified</span>
                      </div>
                    </div>

                    <div className="sm:col-span-6">
                      <h3 className="text-[15px] font-medium text-neutral-100 transition group-hover:text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-400">{cert.issuer}</p>
                      {cert.description && (
                        <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                          {cert.description}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <ul className="flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-neutral-300"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                        {cert.image && (
                          <span className="font-mono text-[11px] text-neutral-400 transition group-hover:text-neutral-100">
                            View certificate →
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 — LIVE GITHUB ACTIVITY */}
            <section
              id="activity"
              aria-label="GitHub activity"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  Activity
                </h2>
              </div>

              <h2 className="mb-6 hidden font-mono text-xs uppercase tracking-[0.18em] text-neutral-500 lg:block">
                GitHub Activity
              </h2>

              <GithubActivity />
            </section>

            {/* 06 — CONTACT (kroszborg soft CTA banner + minimal inline form) */}
            <section
              id="contact"
              aria-label="Contact"
              className="mb-20 scroll-mt-16 md:mb-24 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0A0A0A]/80 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:sr-only">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200">
                  Contact
                </h2>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8 pill-inset">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-100">
                  You scrolled this far — let&apos;s talk.
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                  Open to software engineering internships, full-stack roles, and collaborative
                  builds. Send a note below or reach out directly at{" "}
                  <a
                    href="mailto:rohancalape@gmail.com"
                    className="text-neutral-200 underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-white"
                  >
                    rohancalape@gmail.com
                  </a>
                  .
                </p>

                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-neutral-500"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-neutral-500"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition focus:border-white/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-neutral-500"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition focus:border-white/30"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-4 py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-white disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{sending ? "Sending..." : "Send message"}</span>
                    </button>

                    {formFeedback && (
                      <p
                        className={`text-xs ${
                          formFeedback.type === "success"
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {formFeedback.text}
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </section>

            {/* FOOTER COLOPHON */}
            <footer className="border-t border-white/[0.06] pt-8 text-xs leading-relaxed text-neutral-500">
              <p>
                Built with{" "}
                <span className="text-neutral-300">Next.js</span>,{" "}
                <span className="text-neutral-300">TypeScript</span>, and{" "}
                <span className="text-neutral-300">Tailwind CSS</span>. Set in{" "}
                <span className="text-neutral-300">Inter</span> &amp;{" "}
                <span className="text-neutral-300">Space Grotesk</span>.
              </p>
              <p className="mt-2 font-mono text-[11px] text-neutral-600">
                © {new Date().getFullYear()} Rohan Christopher Calape. Press Ctrl+K anywhere to
                navigate.
              </p>
            </footer>
          </main>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert?.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-white/15 bg-[#121212] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-medium text-neutral-100">{selectedCert.title}</h3>
                <p className="text-xs text-neutral-400">{selectedCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-black">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
