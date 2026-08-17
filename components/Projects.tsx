"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  SiTypescript,
  SiReact,
  SiExpo,
  SiNextdotjs,
  SiNodedotjs,
  SiSupabase,
  SiTailwindcss,
  SiLeaflet,
  SiExpress,
} from "react-icons/si";
import Link from "next/link";
import { projects } from "../data/projects";
import { iconMap } from "../types/project";
import type { Project, TechIcon, IconMap } from "../types/project";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Subtle rotation range ±12 degrees
    const rotateYValue = ((x - centerX) / centerX) * 12;
    const rotateXValue = ((centerY - y) / centerY) * 12;
    
    const glowXValue = (x / rect.width) * 100;
    const glowYValue = (y / rect.height) * 100;
    
    setRotateY(rotateYValue);
    setRotateX(rotateXValue);
    setGlowX(glowXValue);
    setGlowY(glowYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowX(50);
    setGlowY(50);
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
      {/* Subtle glow that follows the mouse */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 80%)`,
          zIndex: 1,
        }}
      />
      
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="pt-24 p-8">
      <h2 className="text-2xl font-bold mb-6">
        Projects
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project: Project) => (
          <TiltCard
            key={project.title}
            className="
              group
              overflow-hidden
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              backdrop-blur-sm
              hover:border-zinc-600
              transition-all
              duration-300
              relative
              cursor-pointer
              flex
              flex-col
            "
          >
            {/* Image */}
            <div className="relative h-48 w-full overflow-hidden flex-shrink-0">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5 relative z-10 flex flex-col flex-1">
              <h3 className="text-lg font-semibold">
                {project.title}
              </h3>

              {/* Fixed height description container */}
              <div className="h-[72px] mt-2">
                <p className="text-sm text-zinc-400 line-clamp-3">
                  {project.shortDescription}
                </p>
              </div>

              {/* Bottom section with tech stack and link */}
              <div className="flex items-center justify-between mt-auto pt-5">
                {/* Tech Stack */}
                <div className="flex gap-3">
                  {project.techStack.map((tech: TechIcon) => {
                    const Icon = iconMap[tech.icon as keyof IconMap];
                    
                    if (!Icon) return null;

                    return (
                      <div
                        key={tech.name}
                        className="group/icon relative"
                      >
                        <Icon
                          size={18}
                          className="text-zinc-400 hover:text-white transition"
                        />

                        <span
                          className="
                            absolute
                            bottom-7
                            left-1/2
                            -translate-x-1/2
                            whitespace-nowrap
                            rounded-md
                            bg-black
                            px-2
                            py-1
                            text-[10px]
                            text-white
                            opacity-0
                            group-hover/icon:opacity-100
                            transition
                            pointer-events-none
                          "
                        >
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm text-zinc-300 hover:text-white transition flex-shrink-0"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}