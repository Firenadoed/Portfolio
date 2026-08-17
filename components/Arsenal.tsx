"use client";

import Link from "next/link";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiSupabase,
  SiThreedotjs,
  SiWordpress,
  SiShopify,
  SiExpress,
  SiLaravel,
  SiPhp,
  SiMysql,
} from "react-icons/si";

const skillCategories = [
  {
    title: "FRONTEND ARCHITECTURE & UI",
    subtitle: "CLIENT SIDE",
    skills: [
      { name: "React", level: "EXPERT", icon: <SiReact className="text-[#61DAFB]" />, desc: "UI Library & Dynamic Apps" },
      { name: "Next.js", level: "EXPERT", icon: <SiNextdotjs className="text-[#141412]" />, desc: "App Router, SSR, Turbopack" },
      { name: "TypeScript", level: "ADVANCED", icon: <SiTypescript className="text-[#3178C6]" />, desc: "Strict Typing & Architecture" },
      { name: "Tailwind CSS", level: "EXPERT", icon: <SiTailwindcss className="text-[#06B6D4]" />, desc: "Neo-Brutalist & Modern Styles" },
      { name: "Three.js", level: "INTERMEDIATE", icon: <SiThreedotjs className="text-[#141412]" />, desc: "3D Canvas & WebGL Shaders" },
    ],
  },
  {
    title: "BACKEND & INFRASTRUCTURE",
    subtitle: "SERVER SIDE & DATABASES",
    skills: [
      { name: "Laravel", level: "ADVANCED", icon: <SiLaravel className="text-[#FF2D20]" />, desc: "MVC Architecture & Systems Automation" },
      { name: "PHP", level: "ADVANCED", icon: <SiPhp className="text-[#777BB4]" />, desc: "Server Logic & Form Processing" },
      { name: "MySQL", level: "ADVANCED", icon: <SiMysql className="text-[#4479A1]" />, desc: "Relational Schemas & Queries" },
      { name: "Node.js", level: "ADVANCED", icon: <SiNodedotjs className="text-[#339933]" />, desc: "Event-driven Runtime & Services" },
      { name: "Express.js", level: "ADVANCED", icon: <SiExpress className="text-[#141412]" />, desc: "RESTful API Endpoints" },
      { name: "PostgreSQL", level: "ADVANCED", icon: <SiPostgresql className="text-[#4169E1]" />, desc: "Relational Schemas & Queries" },
      { name: "Supabase", level: "ADVANCED", icon: <SiSupabase className="text-[#3ECF8E]" />, desc: "Auth, Realtime & Database" },
    ],
  },
  {
    title: "CMS & E-COMMERCE PLATFORMS",
    subtitle: "CONTENT & STORES",
    skills: [
      { name: "WordPress", level: "PROFICIENT", icon: <SiWordpress className="text-[#21759B]" />, desc: "Custom Themes & CMS Integration" },
      { name: "Shopify", level: "PROFICIENT", icon: <SiShopify className="text-[#96BF48]" />, desc: "Store Setup & Theme Customization" },
    ],
  },
];

export default function Arsenal() {
  return (
    <section id="arsenal" className="p-6 md:p-8">
      {/* Chapter Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            CH. 03
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            THE ARSENAL & TECH STACK
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline">
          CLICK A SKILL TO FILTER PROJECTS
        </span>
      </div>

      {/* Main Container Panel with Screentone Background */}
      <div className="manga-panel bg-[#F8F7F0] p-6 md:p-8 relative overflow-hidden">
        {/* Subtle 15% Halftone Dot Overlay */}
        <div className="absolute inset-0 screentone-pattern pointer-events-none" />

        <div className="relative z-10 space-y-10">
          {skillCategories.map((category) => (
            <div key={category.title}>
              {/* Category Header */}
              <div className="flex items-center justify-between border-b-2 border-[#141412] pb-2 mb-4 bg-white/80 p-3 border-l-4 border-l-[#D32F2F] shadow-[2px_2px_0px_0px_#141412]">
                <h3 className="font-display font-black text-sm md:text-base text-[#141412] tracking-wider uppercase flex items-center gap-2">
                  <span>{category.title}</span>
                </h3>
                <span className="font-mono text-[10px] font-bold text-[#D32F2F] uppercase bg-[#141412] text-white px-2 py-0.5">
                  {category.subtitle}
                </span>
              </div>

              {/* Skills Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill) => (
                  <Link
                    key={skill.name}
                    href={`/projects?tech=${encodeURIComponent(skill.name)}`}
                    className="
                      group relative
                      manga-panel bg-white p-4
                      border-2 border-[#141412]
                      shadow-[3px_3px_0px_0px_#141412]
                      hover:-translate-x-1 hover:-translate-y-1
                      hover:shadow-[5px_5px_0px_0px_#D32F2F]
                      transition-all duration-200
                      cursor-pointer
                      overflow-hidden
                      block
                    "
                  >
                    {/* Subtle Speed Lines on Hover */}
                    <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl p-2 bg-[#EBE9DC] border border-[#141412] shadow-[1px_1px_0px_0px_#141412] group-hover:scale-110 transition-transform">
                          {skill.icon}
                        </div>
                        <div>
                          <h4 className="font-display font-black text-base text-[#141412] uppercase leading-tight group-hover:text-[#D32F2F] transition-colors flex items-center gap-1.5">
                            <span>{skill.name}</span>
                            <span className="text-[10px] text-[#D32F2F] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                          </h4>
                          <p className="text-[11px] font-medium text-zinc-600 line-clamp-1 mt-0.5">
                            {skill.desc}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-[9px] font-bold bg-[#141412] text-white px-1.5 py-0.5 uppercase flex-shrink-0">
                        {skill.level}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
