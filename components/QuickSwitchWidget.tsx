"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaFolderOpen } from "react-icons/fa";

export default function QuickSwitchWidget() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isCatalog = pathname === "/projects";

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex items-center gap-1 sm:gap-1.5 bg-[#141412] text-[#F8F7F0] p-1 sm:p-1.5 border-2 sm:border-3 border-[#141412] shadow-[3px_3px_0px_0px_#D32F2F] sm:shadow-[4px_4px_0px_0px_#D32F2F]">
      <span className="font-mono text-[9px] font-bold uppercase text-zinc-400 px-1 hidden md:inline">
        QUICK NAV:
      </span>

      <Link
        href="/"
        className={`
          flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 border border-white text-[10px] sm:text-xs font-display font-bold uppercase transition-all
          ${
            isHome
              ? "bg-[#D32F2F] text-white"
              : "bg-[#141412] text-zinc-300 hover:bg-white hover:text-[#141412]"
          }
        `}
        title="Go to Main Portfolio Home"
      >
        <FaHome size={9} />
        <span>HOME</span>
      </Link>

      <Link
        href="/projects"
        className={`
          flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 border border-white text-[10px] sm:text-xs font-display font-bold uppercase transition-all
          ${
            isCatalog
              ? "bg-[#D32F2F] text-white"
              : "bg-[#141412] text-zinc-300 hover:bg-white hover:text-[#141412]"
          }
        `}
        title="Go to Full Projects Catalog"
      >
        <FaFolderOpen size={9} />
        <span>CATALOG</span>
      </Link>
    </div>
  );
}
