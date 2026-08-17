"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects, Project } from "@/data/projects";
import { iconMap } from "@/types/project";
import type { TechIcon, IconMap } from "@/types/project";
import Navbar from "@/components/Navbar";
import LiquidBackground from "@/components/LiquidBackground";
import QuickSwitchWidget from "@/components/QuickSwitchWidget";
import { FaArrowLeft, FaFilter } from "react-icons/fa";

// Extract all unique tech tags from projects
const ALL_TECH_TAGS = Array.from(
  new Set(
    projects.flatMap((p) => p.techStack.map((t) => t.name))
  )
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
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="manga-panel bg-[#EBE9DC] p-4 sm:p-6 md:p-8 relative shadow-[8px_8px_0px_0px_#141412]">
        
        {/* Navigation Back Button */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="
              inline-flex items-center gap-2
              px-4 py-2
              bg-[#141412] text-white
              font-display font-bold text-xs uppercase tracking-wider
              border-2 border-[#141412]
              hover:bg-[#D32F2F] transition-all
              shadow-[3px_3px_0px_0px_#141412]
            "
          >
            <FaArrowLeft size={12} />
            <span>RETURN TO MAIN PORTFOLIO HOME</span>
          </Link>
        </div>

        {/* Top Editorial Header Banner */}
        <div className="bg-[#141412] text-[#F8F7F0] p-6 mb-8 border-4 border-[#141412] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[4px_4px_0px_0px_#D32F2F] relative overflow-hidden">
          <div className="absolute inset-0 screentone-header pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#D32F2F] text-white text-xs font-bold font-display uppercase px-2 py-0.5">
                PROJECT CATALOG
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                FULL CATALOGUE // {projects.length} CASE STUDIES
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-white uppercase leading-none">
              ALL PROJECTS
            </h1>
            <p className="font-display font-bold text-sm sm:text-base md:text-lg text-zinc-300 uppercase tracking-wider mt-2">
              My software engineering projects and applications filtered by technology.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto border-t-2 md:border-t-0 md:border-l-2 border-zinc-800 pt-4 md:pt-0 md:pl-6 relative z-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#D32F2F] text-white flex flex-col items-center justify-center font-display font-black border-2 border-white shadow-[3px_3px_0px_0px_#ffffff]">
              <span className="text-xs">TOTAL</span>
              <span className="text-2xl sm:text-3xl leading-none">{projects.length}</span>
            </div>
          </div>
        </div>

        {/* Interactive Technology Filter Pills */}
        <div className="manga-panel bg-[#F8F7F0] p-6 mb-8 border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412]">
          <div className="flex items-center justify-between border-b-2 border-[#141412] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <FaFilter className="text-[#D32F2F]" size={14} />
              <h2 className="font-display font-black text-sm uppercase tracking-wider text-[#141412]">
                FILTER BY TECH STACK
              </h2>
            </div>
            <span className="font-mono text-xs font-bold text-zinc-600 uppercase">
              SHOWING {filteredProjects.length} OF {projects.length} PROJECTS
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleSelectTech("All")}
              className={`
                px-3 py-1.5 border-2 border-[#141412] font-display font-bold text-xs uppercase transition-all tracking-wider
                ${
                  selectedTech.toLowerCase() === "all"
                    ? "bg-[#141412] text-[#F8F7F0] shadow-[2px_2px_0px_0px_#D32F2F]"
                    : "bg-white text-[#141412] hover:bg-[#D32F2F] hover:text-white shadow-[2px_2px_0px_0px_#141412]"
                }
              `}
            >
              All ({projects.length})
            </button>

            {ALL_TECH_TAGS.map((tech) => {
              const isSelected = selectedTech.toLowerCase() === tech.toLowerCase();
              const count = projects.filter((p) =>
                p.techStack.some((t) => t.name.toLowerCase() === tech.toLowerCase())
              ).length;

              return (
                <button
                  key={tech}
                  onClick={() => handleSelectTech(tech)}
                  className={`
                    px-3 py-1.5 border-2 border-[#141412] font-display font-bold text-xs uppercase transition-all tracking-wider
                    ${
                      isSelected
                        ? "bg-[#141412] text-[#F8F7F0] shadow-[2px_2px_0px_0px_#D32F2F]"
                        : "bg-white text-[#141412] hover:bg-[#D32F2F] hover:text-white shadow-[2px_2px_0px_0px_#141412]"
                    }
                  `}
                >
                  {tech} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project: Project, index: number) => (
              <div
                key={project.title}
                className="
                  manga-panel
                  bg-[#F8F7F0]
                  group
                  flex
                  flex-col
                  justify-between
                  overflow-hidden
                  cursor-pointer
                  hover:-translate-x-1 hover:-translate-y-1
                  hover:shadow-[6px_6px_0px_0px_#D32F2F]
                  transition-all duration-200
                  relative
                "
              >
                {/* Speed Lines Overlay on Hover */}
                <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10" />

                <div>
                  {/* Card Header Bar */}
                  <div className="bg-[#141412] text-[#F8F7F0] px-4 py-2 flex items-center justify-between border-b-3 border-[#141412] relative z-20">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#D32F2F] text-white text-[10px] font-bold font-display px-1.5 py-0.5">
                        PROJECT {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display font-bold text-xs tracking-wider uppercase">
                        CASE STUDY
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">
                      {project.status}
                    </span>
                  </div>

                  {/* Project Image Frame */}
                  <div className="relative h-56 w-full overflow-hidden border-b-3 border-[#141412] bg-white z-20">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 screentone-pattern opacity-15 pointer-events-none" />
                    
                    <div className="absolute bottom-2 right-2 bg-[#141412] text-white text-[10px] font-mono font-bold px-2 py-0.5 border border-white">
                      FULL STACK APP
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-5 relative z-20">
                    <h3 className="text-xl font-black font-display text-[#141412] uppercase tracking-wide group-hover:text-[#D32F2F] transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <span className="text-xs font-mono text-[#D32F2F] opacity-0 group-hover:opacity-100 transition-opacity">
                        ──────►
                      </span>
                    </h3>

                    <p className="text-xs text-[#141412]/80 leading-relaxed font-medium mt-2 line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Bottom Footer Section */}
                <div className="p-5 pt-0 border-t-2 border-dashed border-[#141412]/20 mt-4 flex items-center justify-between gap-4 relative z-20">
                  {/* Tech Stack Icons */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.techStack.map((tech: TechIcon) => {
                      const Icon = iconMap[tech.icon as keyof IconMap];
                      if (!Icon) return null;

                      return (
                        <div
                          key={tech.name}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectTech(tech.name);
                          }}
                          className={`
                            group/icon relative p-1.5 border border-[#141412] shadow-[1px_1px_0px_0px_#141412] cursor-pointer transition-colors
                            ${
                              selectedTech.toLowerCase() === tech.name.toLowerCase()
                                ? "bg-[#D32F2F] text-white"
                                : "bg-white text-[#141412] hover:bg-[#141412] hover:text-white"
                            }
                          `}
                        >
                          <Icon size={14} />
                          <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#141412] text-white px-2 py-0.5 text-[9px] font-mono font-bold opacity-0 group-hover/icon:opacity-100 transition pointer-events-none z-30">
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Link CTA Button */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="
                      inline-flex items-center gap-1.5
                      px-4 py-2
                      bg-[#141412] text-white
                      font-display font-bold text-xs uppercase tracking-wider
                      border-2 border-[#141412]
                      group-hover:bg-[#D32F2F] transition-all
                      shadow-[2px_2px_0px_0px_#141412]
                      flex-shrink-0
                    "
                  >
                    <span>VIEW CASE STUDY</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="manga-panel bg-white p-12 text-center border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412]">
            <h3 className="text-xl font-black font-display uppercase text-[#141412] mb-2">
              NO PROJECTS FOUND MATCHING "{selectedTech}"
            </h3>
            <p className="text-xs text-zinc-600 font-mono mb-6">
              Try selecting a different technology filter or reset to view all projects.
            </p>
            <button
              onClick={() => handleSelectTech("All")}
              className="
                px-6 py-2.5 bg-[#141412] text-white
                font-display font-bold text-xs uppercase tracking-wider
                border-2 border-[#141412] hover:bg-[#D32F2F] transition-all
                shadow-[3px_3px_0px_0px_#141412]
              "
            >
              VIEW ALL PROJECTS ({projects.length})
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default function DedicatedProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#EBE9DC] text-[#141412] relative py-8 px-4 sm:px-6">
        <LiquidBackground />
        <QuickSwitchWidget />
        <Suspense fallback={
          <div className="max-w-7xl mx-auto text-center py-20 font-display font-black text-xl text-[#141412]">
            LOADING PROJECT CATALOG...
          </div>
        }>
          <ProjectsContent />
        </Suspense>
      </main>
    </>
  );
}
