import { notFound } from "next/navigation";
import Image from "next/image";
import { projects } from "../../../data/projects";
import { FaPlay } from "react-icons/fa";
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

  const project = projects.find(
    (p) => p.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Hero Image */}
        <div className="overflow-hidden rounded-3xl border border-zinc-800 max-w-5xl mx-auto">
          <Image
            src={project.image}
            alt={project.title}
            width={1600}
            height={900}
            className="w-full object-cover"
          />
        </div>

        {/* Status */}
        <div className="mt-6">
          <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
            {project.status}
          </span>
        </div>

        {/* Created using text */}
        <p className="text-zinc-500 text-sm mt-6 mb-3">
          Created using:
        </p>

        {/* Tech Stack Icons */}
        <div className="flex gap-4 flex-wrap">
          {project.techStack.map((tech) => {
            const Icon =
              iconMap[
                tech.icon as keyof typeof iconMap
              ];

            return (
              <div
                key={tech.name}
                className="group relative"
              >
                <Icon
                  size={24}
                  className="
                    text-zinc-400
                    hover:text-white
                    transition
                  "
                />

                <span
                  className="
                    absolute
                    bottom-8
                    left-1/2
                    -translate-x-1/2
                    whitespace-nowrap
                    rounded-md
                    bg-zinc-900
                    border
                    border-zinc-700
                    px-2
                    py-1
                    text-xs
                    text-white
                    opacity-0
                    group-hover:opacity-100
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

        {/* Title */}
        <h1 className="text-4xl font-bold mt-8">
          {project.title}
        </h1>

        {/* Description */}
        <p className="text-zinc-400 text-lg mt-6 max-w-3xl">
          {project.shortDescription}
        </p>

        {/* Live Demo Button */}
        <div className="mt-8">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              px-6
              py-3
              bg-transparent
              text-white
              font-semibold
              rounded-xl
              border
              border-white
              hover:bg-white/10
              transition
              duration-200
            "
          >
            <FaPlay className="text-green-500" size={16} />
            Live Demo
          </a>
        </div>

        {/* Gallery Slider */}
        {project.gallery && project.gallery.length > 0 && (
          <GallerySlider images={project.gallery} title={project.title} />
        )}

        {/* Overview */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6">
            Overview
          </h2>

          <p className="text-zinc-400 leading-8 whitespace-pre-line">
            {project.sections.overview}
          </p>
        </section>

      </div>
    </main>
  );
}