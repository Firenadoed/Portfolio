"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";
import { iconMap } from "../types/project";
import type { Project, TechIcon, IconMap } from "../types/project";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateYValue = ((x - centerX) / centerX) * 6;
    const rotateXValue = ((centerY - y) / centerY) * 6;

    setRotateY(rotateYValue);
    setRotateX(rotateXValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
        position: "relative",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="p-6 md:p-8">
      {/* Chapter Section Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            CH. 02
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            THE PROJECTS & CASE STUDIES
          </h2>
        </div>
        <Link
          href="/projects"
          className="font-mono text-xs font-bold text-[#D32F2F] hover:text-[#141412] uppercase tracking-wider flex items-center gap-1"
        >
          <span>ALL PROJECTS ({projects.length})</span>
          <span>→</span>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project: Project, index: number) => (
          <TiltCard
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
              <div className="relative h-52 w-full overflow-hidden border-b-3 border-[#141412] bg-white z-20">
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
                    <Link
                      key={tech.name}
                      href={`/projects?tech=${encodeURIComponent(tech.name)}`}
                      className="group/icon relative bg-white p-1.5 border border-[#141412] shadow-[1px_1px_0px_0px_#141412] hover:bg-[#D32F2F] hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Icon size={14} />
                      <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#141412] text-white px-2 py-0.5 text-[9px] font-mono font-bold opacity-0 group-hover/icon:opacity-100 transition pointer-events-none z-30">
                        Filter by {tech.name}
                      </span>
                    </Link>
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
          </TiltCard>
        ))}
      </div>

      {/* View All Projects Button */}
      <div className="mt-8 text-center">
        <Link
          href="/projects"
          className="
            inline-flex items-center gap-2
            px-6 py-3
            bg-[#141412] text-white
            font-display font-bold text-xs uppercase tracking-widest
            border-2 border-[#141412]
            hover:bg-[#D32F2F] transition-all
            shadow-[3px_3px_0px_0px_#141412]
          "
        >
          <span>EXPLORE ALL PROJECTS & TECH FILTERS</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
}