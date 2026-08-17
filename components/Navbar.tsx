"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaFolderOpen, FaArrowLeft } from "react-icons/fa";

const homeNavItems = [
  { chapter: "01", name: "DEVELOPER", href: "#about" },
  { chapter: "01.5", name: "EXPERIENCE", href: "#experience" },
  { chapter: "02", name: "PROJECTS", href: "#projects" },
  { chapter: "03", name: "ARSENAL", href: "#arsenal" },
  { chapter: "04", name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("#about");

  const isHome = pathname === "/";
  const isProjectsCatalog = pathname === "/projects";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      // Near top of the page, default to DEVELOPER (#about)
      if (window.scrollY < 400) {
        setActiveTab("#about");
        return;
      }

      // Check sections from bottom to top for accurate thresholding
      const sections = ["contact", "arsenal", "projects", "experience", "about"];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveTab(`#${section}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return (
    <header className="sticky top-0 z-50 bg-[#EBE9DC] border-b-4 border-[#141412] shadow-md">
      {/* Top Editorial Banner Bar with Quick Redirect Badge */}
      <div className="bg-[#141412] text-[#F8F7F0] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 border-b-2 border-[#141412]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="bg-[#D32F2F] text-white px-2 py-0.5 text-[10px] sm:text-xs font-bold font-display uppercase tracking-wider hover:bg-white hover:text-[#141412] transition-colors flex-shrink-0"
          >
            VOL. 01
          </Link>
          <span className="font-display font-bold tracking-widest text-xs sm:text-base uppercase truncate">
            ROHAN CALAPE // FULL STACK DEVELOPER
          </span>
        </div>

        {/* Quick Top Redirect Pill */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {isHome ? (
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 bg-[#D32F2F] text-white font-mono text-[10px] sm:text-xs font-bold uppercase hover:bg-white hover:text-[#141412] transition-colors border border-white"
            >
              <FaFolderOpen size={10} />
              <span className="hidden xs:inline">CATALOGUE</span>
              <span>→</span>
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 bg-[#D32F2F] text-[#F8F7F0] font-mono text-[10px] sm:text-xs font-bold uppercase hover:bg-white hover:text-[#141412] transition-colors border border-white"
            >
              <FaHome size={10} />
              <span className="hidden xs:inline">HOME</span>
              <span>↑</span>
            </Link>
          )}
        </div>
      </div>

      {/* Main Navbar Grid */}
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4">
        {/* DEV PORTFOLIO Logo */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-xl sm:text-2xl font-black tracking-tighter text-[#141412] flex items-center gap-2 hover:text-[#D32F2F] transition-colors uppercase group"
            title="Return to Main Portfolio Home"
          >
            <span className="bg-[#141412] text-[#F8F7F0] px-2 py-0.5 text-base sm:text-lg font-bold group-hover:bg-[#D32F2F] transition-colors">
              DEV
            </span>
            <span>PORTFOLIO</span>
          </Link>
        </div>

        {/* Tab Buttons Navigation - Touch Scrollable on Mobile */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 pt-1 sm:pt-0 max-w-full no-scrollbar">
          {isHome ? (
            <>
              {homeNavItems.map((item) => {
                const isActive = activeTab === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`
                      relative font-display font-bold text-xs px-2.5 sm:px-3 py-1.5 border-2 border-[#141412]
                      flex items-center gap-1.5 transition-all duration-150 uppercase tracking-wider flex-shrink-0 whitespace-nowrap
                      ${
                        isActive
                          ? "bg-[#141412] text-[#F8F7F0] shadow-[3px_3px_0px_0px_#D32F2F]"
                          : "bg-[#F8F7F0] text-[#141412] hover:bg-[#D32F2F] hover:text-white hover:border-[#141412] shadow-[2px_2px_0px_0px_#141412]"
                      }
                    `}
                  >
                    <span className={`text-[10px] ${isActive ? "text-[#D32F2F]" : "text-zinc-500 hover:text-white"}`}>
                      {item.chapter}
                    </span>
                    <span>{item.name}</span>
                  </a>
                );
              })}

              {/* Dedicated CATALOGUE Button on Home Navbar */}
              <Link
                href="/projects"
                className="
                  font-display font-bold text-xs px-3 py-1.5 border-2 border-[#141412]
                  bg-[#D32F2F] text-white flex items-center gap-1.5 transition-all uppercase tracking-wider
                  hover:bg-[#141412] shadow-[2px_2px_0px_0px_#141412] flex-shrink-0 whitespace-nowrap
                "
              >
                <FaFolderOpen size={11} />
                <span>CATALOG</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/"
                className="
                  font-display font-bold text-xs px-3 py-1.5 border-2 border-[#141412]
                  bg-[#F8F7F0] text-[#141412] hover:bg-[#141412] hover:text-white flex items-center gap-1.5 transition-all uppercase tracking-wider shadow-[2px_2px_0px_0px_#141412] flex-shrink-0 whitespace-nowrap
                "
              >
                <FaArrowLeft size={10} />
                <span>HOME</span>
              </Link>

              <Link
                href="/projects"
                className={`
                  font-display font-bold text-xs px-3 py-1.5 border-2 border-[#141412]
                  flex items-center gap-1.5 transition-all uppercase tracking-wider flex-shrink-0 whitespace-nowrap
                  ${
                    isProjectsCatalog
                      ? "bg-[#141412] text-[#F8F7F0] shadow-[3px_3px_0px_0px_#D32F2F]"
                      : "bg-[#F8F7F0] text-[#141412] hover:bg-[#D32F2F] hover:text-white shadow-[2px_2px_0px_0px_#141412]"
                  }
                `}
              >
                <FaFolderOpen size={11} />
                <span>CATALOGUE</span>
              </Link>

              <Link
                href="/#contact"
                className="
                  font-display font-bold text-xs px-3 py-1.5 border-2 border-[#141412]
                  bg-[#F8F7F0] text-[#141412] hover:bg-[#D32F2F] hover:text-white flex items-center gap-1.5 transition-all uppercase tracking-wider shadow-[2px_2px_0px_0px_#141412] flex-shrink-0 whitespace-nowrap
                "
              >
                <span>CONTACT</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}