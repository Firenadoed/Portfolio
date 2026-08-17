import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Projects from "@/components/Projects";
import LiquidBackground from "@/components/LiquidBackground";
import About from "@/components/About"
import Contact from "@/components/Contact";
export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white pt-24">
        <div className="max-w-7xl mx-auto flex gap-8 px-6">
          {/* Sidebar */}
          <div className="w-80 shrink-0">
            <div className="fixed top-10 w-80">
              <Sidebar />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-zinc-800
                bg-zinc-950
                min-h-screen
              "
            >
              {/* Three.js Liquid Background */}
              <LiquidBackground />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/30 pointer-events-none" />

              {/* Optional blur for premium look */}
              <div className="absolute inset-0 backdrop-blur-[2px] pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
                  <About></About>
                <Projects />
              <Contact></Contact>
              
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}