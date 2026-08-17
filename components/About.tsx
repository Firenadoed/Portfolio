import Image from "next/image";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
} from "react-icons/si";

export default function About() {
  return (
    <section id="about" className="pt-24 p-8">
      {/* About header */}
      <div className="mb-8">
        <p className="text-zinc-500 text-xs uppercase tracking-[0.3em] mb-1">
          About
        </p>
        <h2 className="text-3xl md:text-2xl font-bold text-white">
          Me
        </h2>
      </div>

      <div className="grid lg:grid-cols-[250px_1fr] gap-8 items-start">
        {/* Image */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[250px]">
            <Image
              src="/profile.png"
              alt="Juan Dela Cruz"
              width={250}
              height={250}
              className="
                rounded-2xl
                border
                border-zinc-800
                shadow-xl
                object-cover
              "
            />

            <div
              className="
                absolute
                -inset-2
                -z-10
                rounded-2xl
                bg-white/5
                blur-2xl
              "
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="text-zinc-400 text-sm md:text-base leading-7 mb-6">
            I'm a Full Stack Developer with a passion for
            building innovative applications. I specialize
            in React, Next.js, and TypeScript, with
            expertise in creating 3D web experiences using
            Three.js and React Three Fiber.
            <br />
            <br />
            Currently pursuing a Bachelor of Science in
            Information Technology while continuously
            expanding my knowledge in modern web
            development, software engineering, and
            interactive user experiences.
          </p>

          {/* Skills header */}
          <div className="mb-4">
            <p className="text-zinc-500 text-xs uppercase tracking-[0.3em]">
              Skills
            </p>
          </div>

          {/* Tech Stack Icons with Tooltips */}
          <div className="flex flex-wrap gap-4">
            <TechIcon icon={<SiReact className="text-[#61DAFB]" />} name="React" />
            <TechIcon icon={<SiNextdotjs className="text-white" />} name="Next.js" />
            <TechIcon icon={<SiTypescript className="text-[#3178C6]" />} name="TypeScript" />
            <TechIcon icon={<SiNodedotjs className="text-[#339933]" />} name="Node.js" />
            <TechIcon icon={<SiTailwindcss className="text-[#06B6D4]" />} name="Tailwind CSS" />
            <TechIcon icon={<SiPostgresql className="text-[#4169E1]" />} name="PostgreSQL" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TechIcon({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
    <div className="group relative">
      <div
        className="
          text-2xl
          transition-all
          duration-300
          hover:scale-110
          hover:-translate-y-1
          cursor-pointer
        "
      >
        {icon}
      </div>

      {/* Tooltip */}
      <span
        className="
          absolute
          bottom-8
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          rounded-md
          bg-black
          px-2
          py-1
          text-[10px]
          text-white
          opacity-0
          group-hover:opacity-100
          transition
          pointer-events-none
          z-20
        "
      >
        {name}
      </span>
    </div>
  );
}