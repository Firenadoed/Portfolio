"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight, Play } from "lucide-react";
import { projects, Project } from "@/data/projects";
import Spotlight from "@/components/Spotlight";
import TechStackIcons from "@/components/TechStackIcons";

const ALL_TECH_TAGS = Array.from(
  new Set(projects.flatMap((p) => p.techStack.map((t) => t.name)))
).sort();

function ProjectsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedTech = searchParams.get("tech") || "All";

  const filteredProjects = useMemo(() => {
    if (!selectedTech || selectedTech.toLowerCase() === "all") {
      return projects;
    }
    return projects.filter((project) =>
      project.techStack.some(
        (t) => t.name.toLowerCase() === selectedTech.toLowerCase()
      )
    );
  }, [selectedTech]);

  const handleSelectTech = (tech: string) => {
    if (tech === "All") {
      router.push("/projects");
    } else {
      router.push(`/projects?tech=${encodeURIComponent(tech)}`);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
      <Link
        href="/"
        className="group inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-neutral-100"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        <span>Rohan Christopher Calape</span>
      </Link>

      <header className="mt-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
          Project Archive
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          All software engineering projects and case studies — filter by technology below.
        </p>
      </header>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => handleSelectTech("All")}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
            selectedTech.toLowerCase() === "all"
              ? "border-neutral-100 bg-neutral-100 text-neutral-950"
              : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-neutral-200"
          }`}
        >
          All ({projects.length})
        </button>

        {ALL_TECH_TAGS.map((tech) => {
          const isSelected = selectedTech.toLowerCase() === tech.toLowerCase();
          return (
            <button
              key={tech}
              type="button"
              onClick={() => handleSelectTech(tech)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                isSelected
                  ? "border-neutral-100 bg-neutral-100 text-neutral-950"
                  : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-neutral-200"
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] transition hover:border-white/20 hover:bg-white/[0.04] pill-inset"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-video w-full overflow-hidden border-b border-white/[0.06] bg-neutral-900"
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

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-base font-medium text-neutral-100 transition hover:text-white"
                    >
                      {project.title}
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="text-neutral-500 transition hover:text-neutral-100"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4">
                    <TechStackIcons
                      items={project.techStack}
                      size="sm"
                      selectedTech={selectedTech}
                      onSelectTech={handleSelectTech}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 text-neutral-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{project.status}</span>
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-neutral-200 transition hover:text-white"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-white/[0.02] p-12 text-center">
          <p className="text-sm text-neutral-300">
            No projects tagged with &ldquo;{selectedTech}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => handleSelectTech("All")}
            className="mt-4 rounded-lg bg-neutral-100 px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-white"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}

export default function DedicatedProjectsPage() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-neutral-400">
      <Spotlight />
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-6 py-24 text-sm text-neutral-500">
            Loading project archive...
          </div>
        }
      >
        <ProjectsContent />
      </Suspense>
    </main>
  );
}
