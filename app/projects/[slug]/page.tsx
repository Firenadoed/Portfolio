import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects, Project } from "../../../data/projects";
import { FaPlay, FaArrowLeft, FaCheckCircle, FaTools, FaArrowRight } from "react-icons/fa";
import GallerySlider from "../../../components/GallerySlider";
import { iconMap } from "../../../types/project";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#EBE9DC] text-[#141412] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Top Back Navigation Button */}
        <div className="mb-6">
          <Link
            href="/#projects"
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
            <span>RETURN TO PORTFOLIO</span>
          </Link>
        </div>

        {/* Main Manga Detail Container Panel */}
        <div className="manga-panel bg-[#F8F7F0] p-6 sm:p-8 relative shadow-[6px_6px_0px_0px_#141412]">
          
          {/* Header Banner */}
          <div className="bg-[#141412] text-[#F8F7F0] p-4 sm:p-6 mb-6 border-3 border-[#141412] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-[#D32F2F] text-white text-[10px] font-bold font-display px-2 py-0.5 uppercase">
                  FULL STACK CASE STUDY
                </span>
                <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">
                  {project.status}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-white uppercase">
                {project.title}
              </h1>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                px-5 py-2.5
                bg-[#D32F2F] text-white
                font-display font-bold text-xs uppercase tracking-wider
                border-2 border-white
                hover:bg-white hover:text-[#141412] transition-all
                shadow-[2px_2px_0px_0px_#ffffff]
                self-start sm:self-auto
              "
            >
              <FaPlay size={12} />
              <span>LAUNCH DEMO</span>
            </a>
          </div>

          {/* Hero Image Frame */}
          <div className="border-3 border-[#141412] overflow-hidden bg-white shadow-[4px_4px_0px_0px_#141412] relative h-72 sm:h-96 w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 screentone-pattern opacity-15 pointer-events-none" />
          </div>

          {/* Executive Summary */}
          <div className="mt-8 manga-panel bg-white p-6 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412]">
            <h2 className="text-sm font-black font-display uppercase tracking-wider text-[#D32F2F] mb-1">
              EXECUTIVE SUMMARY
            </h2>
            <p className="text-[#141412] leading-relaxed text-sm font-medium">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech Stack Banner */}
          <div className="mt-8 pt-6 border-t-3 border-[#141412]">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-zinc-600 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D32F2F]" />
              ENGINEERING & TECH STACK:
            </p>

            <div className="flex gap-3 flex-wrap">
              {project.techStack.map((tech) => {
                const Icon = iconMap[tech.icon as keyof typeof iconMap];
                return (
                  <div
                    key={tech.name}
                    className="manga-panel bg-white p-2.5 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412] flex items-center gap-2"
                  >
                    {Icon && <Icon size={16} className="text-[#141412]" />}
                    <span className="font-display font-bold text-xs text-[#141412] uppercase">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Features Grid */}
          {project.features && project.features.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-black font-display uppercase tracking-wider text-[#141412] mb-4 flex items-center gap-2">
                <FaCheckCircle className="text-[#D32F2F]" />
                KEY ARCHITECTURAL FEATURES
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="manga-panel bg-white p-5 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412]"
                  >
                    <h3 className="font-display font-bold text-sm text-[#141412] uppercase tracking-wide flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#D32F2F]" />
                      {feature.title}
                    </h3>
                    <p className="text-xs text-[#141412]/80 leading-relaxed font-medium mt-2">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technical Challenges & Engineering Solutions */}
          {project.challenges && project.challenges.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-black font-display uppercase tracking-wider text-[#141412] mb-4 flex items-center gap-2">
                <FaTools className="text-[#D32F2F]" />
                TECHNICAL CHALLENGES & SOLUTIONS
              </h2>

              <div className="space-y-4">
                {project.challenges.map((item, idx) => (
                  <div
                    key={idx}
                    className="manga-panel bg-white p-5 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412]"
                  >
                    <div className="mb-2">
                      <span className="bg-[#141412] text-white text-[9px] font-mono font-bold px-2 py-0.5 uppercase">
                        CHALLENGE #{idx + 1}
                      </span>
                      <p className="text-xs font-bold text-[#141412] uppercase mt-1">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-dashed border-[#141412]/20">
                      <span className="text-[10px] font-mono font-bold text-[#D32F2F] uppercase block">
                        ENGINEERING SOLUTION:
                      </span>
                      <p className="text-xs text-[#141412]/90 leading-relaxed font-medium mt-0.5">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Gallery Slider */}
          {project.gallery && project.gallery.length > 0 && (
            <GallerySlider images={project.gallery} title={project.title} />
          )}

          {/* System Architecture Overview */}
          {project.sections?.architecture && (
            <section className="mt-12 pt-8 border-t-3 border-[#141412]">
              <h2 className="text-xl font-black font-display uppercase tracking-wider text-[#141412] mb-4">
                SYSTEM ARCHITECTURE & INTEGRATION
              </h2>
              <div className="manga-panel bg-white p-6 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412]">
                <p className="text-[#141412] leading-relaxed text-sm font-medium">
                  {project.sections.architecture}
                </p>
              </div>
            </section>
          )}

          {/* Next Case Study Navigation Footer */}
          <div className="mt-12 pt-6 border-t-3 border-[#141412] flex items-center justify-between">
            <Link
              href="/#projects"
              className="text-xs font-mono font-bold uppercase text-zinc-600 hover:text-[#D32F2F]"
            >
              ← BACK TO ALL PROJECTS
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="
                inline-flex items-center gap-2
                px-4 py-2
                bg-[#141412] text-white
                font-display font-bold text-xs uppercase tracking-wider
                border-2 border-[#141412]
                hover:bg-[#D32F2F] transition-all
                shadow-[2px_2px_0px_0px_#141412]
              "
            >
              <span>NEXT CASE STUDY ({nextProject.title})</span>
              <FaArrowRight size={10} />
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}