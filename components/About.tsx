import Image from "next/image";
import Link from "next/link";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiThreedotjs,
  SiSupabase,
} from "react-icons/si";

export default function About() {
  return (
    <section id="about" className="p-6 md:p-8">
      {/* Chapter Tag Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            CH. 01
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            THE DEVELOPER
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline">
          PROFILE & BACKGROUND
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-stretch">
        {/* Left Profile Panel */}
        <div className="manga-panel bg-[#F8F7F0] p-5 flex flex-col justify-between relative">
          {/* Header Bar */}
          <div className="flex items-center justify-between bg-[#141412] text-white px-3 py-1.5 mb-4 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#D32F2F]">
            <span className="font-display font-bold text-xs uppercase tracking-wider">PROFILE</span>
            <span className="font-mono font-bold text-[10px] text-[#D32F2F] uppercase">SOFTWARE ENGINEER</span>
          </div>
          
          {/* Profile Photo Frame */}
          <div className="relative w-full aspect-square border-3 border-[#141412] overflow-hidden bg-white shadow-[4px_4px_0px_0px_#141412]">
            <Image
              src="/profile.png"
              alt="Rohan Christopher Calape"
              fill
              className="object-cover"
              priority
            />
            {/* Screentone filter overlay */}
            <div className="absolute inset-0 screentone-pattern opacity-10 pointer-events-none" />
          </div>

          <div className="mt-4 pt-3 border-t-2 border-[#141412] bg-[#EBE9DC] p-3 text-center sm:text-left">
            <p className="font-display font-bold text-sm text-[#141412] uppercase tracking-wide">
              ROHAN CHRISTOPHER CALAPE
            </p>
            <p className="text-xs font-mono text-[#D32F2F] font-bold">
              BS COMPUTER SCIENCE
            </p>
          </div>
        </div>

        {/* Right Hero Content Panel */}
        <div className="manga-panel bg-[#F8F7F0] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Screentone Dots */}
          <div className="absolute inset-0 screentone-pattern pointer-events-none" />

          <div className="relative z-10">
            {/* Title Header */}
            <div className="mb-6">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D32F2F] block mb-1">
                SOFTWARE ENGINEERING PORTFOLIO
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-[#141412] uppercase leading-none">
                <span className="text-[#D32F2F]">ROHAN CHRISTOPHER</span> CALAPE
              </h1>
              <p className="font-display text-base md:text-lg font-bold text-zinc-700 uppercase tracking-wide mt-2">
                FULL STACK DEVELOPER & COMPUTER SCIENCE
              </p>
            </div>

            {/* Bio Paragraph */}
            <div className="manga-panel bg-white p-5 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412] mb-8">
              <p className="text-[#141412] text-sm md:text-base leading-relaxed font-medium">
                I am a Full Stack Developer specializing in building modern web applications, responsive user interfaces, and interactive software solutions using <strong className="text-[#D32F2F] font-bold">React, Next.js, TypeScript</strong>, and <strong className="text-[#D32F2F] font-bold">Three.js</strong>.
              </p>
              <p className="text-[#141412] text-sm md:text-base leading-relaxed font-medium mt-4">
                Currently pursuing a Bachelor of Science in Computer Science, I focus on core software engineering principles, algorithm design, data structures, RESTful APIs, and scalable web architecture.
              </p>
            </div>

            {/* Tech Stack Grid Header */}
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#141412] pb-2">
              <h3 className="font-display font-bold text-sm tracking-wider uppercase text-[#141412] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#D32F2F]" />
                CORE TECHNICAL STACK
              </h3>
              <span className="font-mono text-[11px] text-zinc-500 font-bold uppercase">CLICK TO FILTER PROJECTS</span>
            </div>

            {/* Tech Icons Grid */}
            <div className="flex flex-wrap gap-3">
              <TechIcon icon={<SiReact className="text-[#61DAFB]" />} name="React" label="UI LIBRARY" />
              <TechIcon icon={<SiNextdotjs className="text-[#141412]" />} name="Next.js" label="FRAMEWORK" />
              <TechIcon icon={<SiTypescript className="text-[#3178C6]" />} name="TypeScript" label="TYPE SYSTEM" />
              <TechIcon icon={<SiNodedotjs className="text-[#339933]" />} name="Node.js" label="RUNTIME" />
              <TechIcon icon={<SiTailwindcss className="text-[#06B6D4]" />} name="Tailwind CSS" label="STYLING" />
              <TechIcon icon={<SiPostgresql className="text-[#4169E1]" />} name="PostgreSQL" label="DATABASE" />
              <TechIcon icon={<SiSupabase className="text-[#3ECF8E]" />} name="Supabase" label="BACKEND" />
              <TechIcon icon={<SiThreedotjs className="text-[#141412]" />} name="Three.js" label="3D CANVAS" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechIcon({
  icon,
  name,
  label,
}: {
  icon: React.ReactNode;
  name: string;
  label: string;
}) {
  return (
    <Link href={`/projects?tech=${encodeURIComponent(name)}`} className="group relative">
      <div className="manga-panel bg-white p-3 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412] hover:bg-[#D32F2F] hover:text-white transition-all cursor-pointer flex items-center gap-2.5">
        <div className="text-xl">{icon}</div>
        <div className="flex flex-col text-left">
          <span className="font-display font-bold text-xs leading-none uppercase text-[#141412] group-hover:text-white">
            {name}
          </span>
          <span className="font-mono text-[9px] font-bold text-zinc-500 group-hover:text-white/80">
            {label}
          </span>
        </div>
      </div>
    </Link>
  );
}