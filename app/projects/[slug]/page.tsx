import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "../../../data/projects";
import GallerySlider from "../../../components/GallerySlider";
import Spotlight from "../../../components/Spotlight";
import TechStackIcons from "../../../components/TechStackIcons";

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
    <main className="relative min-h-screen bg-[#0A0A0A] text-neutral-400">
      <Spotlight />

      <div className="mx-auto max-w-4xl px-6 py-16 md:px-12 md:py-24">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-neutral-100"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header */}
        <header className="mt-6 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono uppercase tracking-wider">{project.status}</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
              {project.title}
            </h1>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-neutral-100 px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-white sm:self-auto"
          >
            <span>Launch Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </header>

        {/* Hero Media */}
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
          {project.video ? (
            <video
              src={project.video}
              poster={project.image}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          )}
        </div>

        {/* Summary & Stack */}
        <section className="mt-10 space-y-6">
          <p className="text-[15px] leading-relaxed text-neutral-300">
            {project.shortDescription}
          </p>

          <div>
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Tech Stack
            </h2>
            <TechStackIcons items={project.techStack} size="md" />
          </div>
        </section>

        {/* Interface / Screenshots */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-12 border-t border-white/[0.08] pt-10">
            <GallerySlider
              images={project.gallery}
              title={project.title}
              captions={project.galleryCaptions}
              heading={project.galleryCaptions ? "Interface" : "Screenshots"}
            />
          </div>
        )}

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Key Features
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 pill-inset"
                >
                  <h3 className="text-sm font-medium text-neutral-100">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Challenges & Solutions */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Engineering Challenges
            </h2>
            <div className="mt-5 space-y-4">
              {project.challenges.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 pill-inset"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                    Challenge 0{idx + 1}
                  </p>
                  <p className="mt-1 text-sm font-medium text-neutral-100">{item.challenge}</p>
                  <p className="mt-3 border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-neutral-400">
                    <span className="font-medium text-emerald-400">Solution: </span>
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Supporting Benchmarks */}
        {project.benchmarks && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Supporting Benchmarks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              {project.benchmarks.summary}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.benchmarks.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 pill-inset"
                >
                  <p className="font-display text-2xl font-semibold tracking-tight text-neutral-100">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-neutral-300">
                    {metric.label}
                  </p>
                  {metric.detail && (
                    <p className="mt-1 font-mono text-[10px] text-neutral-500">
                      {metric.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {project.benchmarks.chartImage && (
              <figure className="mt-5 space-y-2">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
                  <Image
                    src={project.benchmarks.chartImage}
                    alt={project.benchmarks.chartCaption || `${project.title} supporting benchmark chart`}
                    fill
                    className="object-cover"
                  />
                </div>
                {project.benchmarks.chartCaption && (
                  <figcaption className="text-xs leading-relaxed text-neutral-500">
                    {project.benchmarks.chartCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        )}

        {/* Architecture */}
        {project.sections?.architecture && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              System Architecture
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              {project.sections.architecture}
            </p>
          </section>
        )}

        {/* Footer Nav */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs">
          <Link
            href="/projects"
            className="text-neutral-400 transition hover:text-neutral-100"
          >
            ← All Projects
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-1.5 font-medium text-neutral-200 transition hover:text-white"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
