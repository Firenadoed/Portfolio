import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Arsenal from "@/components/Arsenal";
import Contact from "@/components/Contact";
import DailyPick from "@/components/DailyPick";
import LiquidBackground from "@/components/LiquidBackground";
import MangaPanelReveal from "@/components/MangaPanelReveal";
import QuickSwitchWidget from "@/components/QuickSwitchWidget";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#EBE9DC] text-[#141412] relative py-8 px-4 sm:px-6">
        {/* Animated Vintage Paper Grain Background */}
        <LiquidBackground />

        {/* Floating Navigation Widget */}
        <QuickSwitchWidget />

        {/* Main Outer Container Panel */}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="manga-panel bg-[#EBE9DC] p-4 sm:p-6 md:p-8 relative shadow-[8px_8px_0px_0px_#141412]">

            {/* Top Header Banner */}
            <div className="bg-[#141412] text-[#F8F7F0] p-6 mb-8 border-4 border-[#141412] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[4px_4px_0px_0px_#D32F2F] relative overflow-hidden">
              {/* Subtle Header Screentone Overlay */}
              <div className="absolute inset-0 screentone-header pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-[#D32F2F] text-white text-xs font-bold font-display uppercase px-2 py-0.5">
                    COMPUTER SCIENCE
                  </span>
                  <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                    ISSUE #2026 // DEVELOPER PORTFOLIO
                  </span>
                </div>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-white uppercase leading-none">
                  DEVELOPER PORTFOLIO
                </h1>
                <p className="font-display font-bold text-lg md:text-2xl text-[#D32F2F] uppercase tracking-wider mt-2">
                  ROHAN CHRISTOPHER CALAPE — COMPUTER SCIENCE & FULL STACK DEV
                </p>
              </div>

              {/* Volume & Tech Spec Box */}
              <div className="flex items-center gap-4 self-start md:self-auto border-t-2 md:border-t-0 md:border-l-2 border-zinc-800 pt-4 md:pt-0 md:pl-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#D32F2F] text-white flex flex-col items-center justify-center font-display font-black border-2 border-white shadow-[3px_3px_0px_0px_#ffffff]">
                  <span className="text-xs">VOL.</span>
                  <span className="text-2xl sm:text-3xl leading-none">01</span>
                </div>
                <div className="font-mono text-xs text-zinc-300 leading-tight">
                  <p className="font-bold text-white">ENGINEERING STACK:</p>
                  <p>REACT 19 • NEXT.JS 16</p>
                  <p>TYPESCRIPT • TAILWIND CSS</p>
                  <p className="text-[#D32F2F] font-bold mt-1">DEVELOPER: ROHAN C. CALAPE</p>
                </div>
              </div>
            </div>

            {/* Chapters with Panel Reveals & Screentone Dividers */}
            <div className="space-y-12">
              {/* CH. 01 — THE DEVELOPER */}
              <MangaPanelReveal>
                <About />
              </MangaPanelReveal>

              {/* Screentone Transition Divider */}
              <div className="screentone-divider" />

              {/* CH. 01.5 — CHRONICLES & CREDENTIALS (EXPERIENCE & CERTIFICATIONS) */}
              <MangaPanelReveal>
                <Experience />
              </MangaPanelReveal>

              {/* Screentone Transition Divider */}
              <div className="screentone-divider" />

              {/* CH. 02 — THE PROJECTS */}
              <MangaPanelReveal>
                <Projects />
              </MangaPanelReveal>

              {/* Screentone Transition Divider */}
              <div className="screentone-divider" />

              {/* CH. 03 — THE ARSENAL */}
              <MangaPanelReveal>
                <Arsenal />
              </MangaPanelReveal>

              {/* Screentone Transition Divider */}
              <div className="screentone-divider" />

              {/* CH. 04 — CONTACT */}
              <MangaPanelReveal>
                <Contact />
              </MangaPanelReveal>

              {/* Screentone Transition Divider */}
              <div className="screentone-divider" />

              {/* DAILY PICKS — Anime & Manga of the Day */}
              <MangaPanelReveal>
                <DailyPick />
              </MangaPanelReveal>
            </div>

            {/* Editorial Footer */}
            <footer className="mt-16 pt-6 border-t-4 border-[#141412] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-600">
              <div className="flex items-center gap-3">
                <span className="bg-[#141412] text-[#F8F7F0] font-display font-bold px-2 py-1 text-[10px]">
                  ROHAN CHRISTOPHER CALAPE // PORTFOLIO
                </span>
                <span>© {new Date().getFullYear()} ROHAN CHRISTOPHER CALAPE. ALL RIGHTS RESERVED.</span>
              </div>
              <div className="flex items-center gap-4 font-bold">
                <a href="#about" className="hover:text-[#D32F2F] uppercase">TOP ↑</a>
                <span>•</span>
                <a href="https://github.com/Firenadoed" target="_blank" rel="noopener noreferrer" className="hover:text-[#D32F2F] uppercase">GITHUB</a>
                <span>•</span>
                <a href="https://www.linkedin.com/in/rohan-christopher-calape-4008ab180/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D32F2F] uppercase">LINKEDIN</a>
              </div>
            </footer>

          </div>
        </div>
      </main>
    </>
  );
}