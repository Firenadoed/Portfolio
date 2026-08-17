import Image from "next/image";
import Link from "next/link";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiSupabase,
  SiWordpress,
  SiShopify,
} from "react-icons/si";

export default function Sidebar() {
  return (
    <aside className="manga-panel bg-[#F8F7F0] p-6 relative overflow-hidden">
      {/* Decorative Screentone Background */}
      <div className="absolute inset-0 screentone-pattern pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center sm:text-left sm:items-start">
        {/* Profile Image with Ink Border */}
        <div className="relative mb-5 group">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 border-4 border-[#141412] shadow-[4px_4px_0px_0px_#D32F2F] overflow-hidden bg-white">
            <Image
              src="/profile.png"
              alt="Rohan Christopher Calape"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="absolute -bottom-2 -right-2 bg-[#D32F2F] text-white text-[10px] font-bold font-display uppercase px-2 py-0.5 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            COMP SCI
          </span>
        </div>

        {/* Name */}
        <h1 className="text-2xl font-black font-display tracking-tight text-[#141412] uppercase leading-tight">
          ROHAN CHRISTOPHER CALAPE
        </h1>

        {/* Title */}
        <p className="text-xs font-mono font-bold text-[#D32F2F] mt-1 tracking-widest uppercase">
          COMPUTER SCIENCE // FULL STACK DEV
        </p>

        {/* Status Tag */}
        <div className="mt-4 w-full bg-[#141412] text-[#F8F7F0] px-3 py-1.5 border-2 border-[#141412] text-xs font-mono flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            AVAILABILITY
          </span>
          <span className="font-bold text-[#D32F2F] uppercase">OPEN FOR ROLES</span>
        </div>

        {/* Brief Tech Badges */}
        <div className="mt-5 w-full pt-4 border-t-2 border-dashed border-[#141412]/30">
          <p className="text-[11px] font-bold font-display uppercase text-zinc-600 mb-3 tracking-wider flex items-center justify-between">
            <span>PRIMARY TECH STACK</span>
            <span className="text-[9px] text-[#D32F2F]">FILTER →</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            <Link
              href="/projects?tech=React"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold bg-[#EBE9DC] text-[#141412] border-2 border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412]"
            >
              <SiReact size={12} className="text-[#61DAFB]" />
              <span>React</span>
            </Link>
            <Link
              href="/projects?tech=Next.js"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold bg-[#EBE9DC] text-[#141412] border-2 border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412]"
            >
              <SiNextdotjs size={12} />
              <span>Next.js</span>
            </Link>
            <Link
              href="/projects?tech=TypeScript"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold bg-[#EBE9DC] text-[#141412] border-2 border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412]"
            >
              <SiTypescript size={12} className="text-[#3178C6]" />
              <span>TypeScript</span>
            </Link>
            <Link
              href="/projects?tech=Node.js"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold bg-[#EBE9DC] text-[#141412] border-2 border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412]"
            >
              <SiNodedotjs size={12} className="text-[#339933]" />
              <span>Node.js</span>
            </Link>
            <Link
              href="/projects?tech=Supabase"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold bg-[#EBE9DC] text-[#141412] border-2 border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412]"
            >
              <SiSupabase size={12} className="text-[#3ECF8E]" />
              <span>Supabase</span>
            </Link>
          </div>
        </div>

        {/* Additional CMS platforms */}
        <div className="mt-4 w-full">
          <p className="text-[11px] font-bold font-display uppercase text-zinc-600 mb-2 tracking-wider">
            CMS & E-COMMERCE
          </p>
          <div className="flex gap-2">
            <Link
              href="/projects?tech=WordPress"
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold bg-white text-[#141412] border border-[#141412] hover:bg-[#141412] hover:text-white transition"
            >
              <SiWordpress size={10} />
              <span>WordPress</span>
            </Link>
            <Link
              href="/projects?tech=Shopify"
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold bg-white text-[#141412] border border-[#141412] hover:bg-[#141412] hover:text-white transition"
            >
              <SiShopify size={10} />
              <span>Shopify</span>
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}