"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { workExperiences, certificates, WorkExperience, Certificate } from "@/data/experience";
import { FaBriefcase, FaCertificate, FaExternalLinkAlt, FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaExpand, FaTimes } from "react-icons/fa";

export default function Experience() {
  const [activeSection, setActiveSection] = useState<"experience" | "certificates">("experience");
  const [selectedCertImage, setSelectedCertImage] = useState<string | null>(null);

  return (
    <section id="experience" className="p-6 md:p-8">
      {/* Chapter Tag Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            CH. 01.5
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            CHRONICLES & CREDENTIALS
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline">
          EXPERIENCE & CERTIFICATIONS
        </span>
      </div>

      {/* Main Panel Container */}
      <div className="manga-panel bg-[#F8F7F0] p-6 md:p-8 relative overflow-hidden">
        {/* Screentone Dot Pattern */}
        <div className="absolute inset-0 screentone-pattern pointer-events-none" />

        <div className="relative z-10">
          {/* Section Tab Switcher */}
          <div className="flex items-center justify-between border-b-2 border-[#141412] pb-4 mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveSection("experience")}
                className={`
                  px-4 py-2 border-2 border-[#141412] font-display font-bold text-xs sm:text-sm uppercase transition-all tracking-wider flex items-center gap-2
                  ${
                    activeSection === "experience"
                      ? "bg-[#141412] text-[#F8F7F0] shadow-[3px_3px_0px_0px_#D32F2F]"
                      : "bg-white text-[#141412] hover:bg-[#D32F2F] hover:text-white shadow-[2px_2px_0px_0px_#141412]"
                  }
                `}
              >
                <FaBriefcase size={12} />
                <span>WORK EXPERIENCE ({workExperiences.length})</span>
              </button>

              <button
                onClick={() => setActiveSection("certificates")}
                className={`
                  px-4 py-2 border-2 border-[#141412] font-display font-bold text-xs sm:text-sm uppercase transition-all tracking-wider flex items-center gap-2
                  ${
                    activeSection === "certificates"
                      ? "bg-[#141412] text-[#F8F7F0] shadow-[3px_3px_0px_0px_#D32F2F]"
                      : "bg-white text-[#141412] hover:bg-[#D32F2F] hover:text-white shadow-[2px_2px_0px_0px_#141412]"
                  }
                `}
              >
                <FaCertificate size={12} />
                <span>CERTIFICATIONS ({certificates.length})</span>
              </button>
            </div>

            <span className="font-mono text-xs font-bold text-[#D32F2F] uppercase">
              {activeSection === "experience" ? "CAREER TIMELINE" : "VERIFIED CREDENTIALS"}
            </span>
          </div>

          {/* WORK EXPERIENCE VIEW */}
          {activeSection === "experience" && (
            <div className="space-y-6">
              {workExperiences.map((exp: WorkExperience) => (
                <div
                  key={exp.id}
                  className="
                    manga-panel bg-white p-6
                    border-3 border-[#141412]
                    shadow-[4px_4px_0px_0px_#141412]
                    hover:shadow-[6px_6px_0px_0px_#D32F2F]
                    transition-all duration-200
                    relative group
                  "
                >
                  {/* Speed Lines Hover */}
                  <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-0" />

                  <div className="relative z-10">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b-2 border-[#141412] pb-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="bg-[#D32F2F] text-white text-[10px] font-bold font-display px-2 py-0.5 uppercase">
                            {exp.type}
                          </span>
                          <span className="font-mono text-xs text-zinc-500 font-bold uppercase flex items-center gap-1">
                            <FaMapMarkerAlt size={10} />
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="text-xl font-black font-display text-[#141412] uppercase tracking-wide group-hover:text-[#D32F2F] transition-colors">
                          {exp.role}
                        </h3>
                        <p className="font-display font-bold text-sm text-zinc-700 uppercase">
                          {exp.company}
                        </p>
                      </div>

                      <div className="self-start md:self-auto bg-[#141412] text-[#F8F7F0] font-mono text-xs font-bold px-3 py-1 border border-[#141412] flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#D32F2F]">
                        <FaCalendarAlt size={10} className="text-[#D32F2F]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#141412]/85 leading-relaxed font-medium mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights Bullet List */}
                    <div className="mb-5 space-y-2 bg-[#F8F7F0] p-4 border border-[#141412]/20">
                      <p className="font-display font-bold text-xs uppercase text-[#141412] tracking-wider mb-2 flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-[#D32F2F]" />
                        KEY ACCOMPLISHMENTS:
                      </p>
                      {exp.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#141412] font-medium leading-normal">
                          <FaCheckCircle className="text-[#D32F2F] mt-0.5 flex-shrink-0" size={11} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Footer */}
                    <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-dashed border-[#141412]/20">
                      <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase mr-1">
                        TECH USED:
                      </span>
                      {exp.techStack.map((tech) => (
                        <Link
                          key={tech}
                          href={`/projects?tech=${encodeURIComponent(tech)}`}
                          className="
                            px-2 py-0.5 bg-[#EBE9DC] text-[#141412]
                            text-[10px] font-mono font-bold uppercase
                            border border-[#141412] hover:bg-[#D32F2F] hover:text-white transition-colors
                          "
                        >
                          {tech}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CERTIFICATIONS VIEW */}
          {activeSection === "certificates" && (
            <div className="grid grid-cols-1 gap-6">
              {certificates.map((cert: Certificate) => (
                <div
                  key={cert.id}
                  className="
                    manga-panel bg-white p-6
                    border-3 border-[#141412]
                    shadow-[4px_4px_0px_0px_#141412]
                    hover:shadow-[6px_6px_0px_0px_#D32F2F]
                    transition-all duration-200
                    grid md:grid-cols-[320px_1fr] gap-6 items-center
                    relative group
                  "
                >
                  {/* Speed Lines Overlay */}
                  <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-0" />

                  {/* Certificate Image Frame */}
                  {cert.image && (
                    <div
                      onClick={() => setSelectedCertImage(cert.image!)}
                      className="
                        relative h-56 w-full overflow-hidden border-3 border-[#141412] bg-zinc-100
                        cursor-pointer shadow-[3px_3px_0px_0px_#141412] group/img z-10
                      "
                    >
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        className="object-cover group-hover/img:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-[#141412]/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white font-display text-xs font-bold gap-1.5 uppercase">
                        <FaExpand size={14} />
                        <span>VIEW CERTIFICATE</span>
                      </div>
                    </div>
                  )}

                  {/* Details Body */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between border-b-2 border-[#141412] pb-2 mb-3 flex-wrap gap-2">
                      <span className="bg-[#D32F2F] text-white text-[10px] font-bold font-display px-2 py-0.5 uppercase">
                        VERIFIED CERTIFICATE
                      </span>
                      <span className="font-mono text-xs font-bold text-[#D32F2F]">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-xl text-[#141412] uppercase leading-tight group-hover:text-[#D32F2F] transition-colors mb-1">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs font-bold text-zinc-700 uppercase mb-3">
                      {cert.issuer}
                    </p>

                    {cert.description && (
                      <p className="text-xs text-[#141412]/85 leading-relaxed font-medium mb-4">
                        {cert.description}
                      </p>
                    )}

                    {/* Skills Covered */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-[#EBE9DC] text-[#141412] text-[10px] font-mono font-bold uppercase px-2 py-0.5 border border-[#141412]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-dashed border-[#141412]/20 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase">
                        CREDENTIAL ID: {cert.credentialId || "KOICA-DX-2026"}
                      </span>
                      {cert.image && (
                        <button
                          onClick={() => setSelectedCertImage(cert.image!)}
                          className="
                            inline-flex items-center gap-1.5
                            px-3 py-1.5 bg-[#141412] text-white
                            font-display font-bold text-xs uppercase tracking-wider
                            border border-[#141412] hover:bg-[#D32F2F] transition-colors
                            shadow-[2px_2px_0px_0px_#141412]
                          "
                        >
                          <FaExpand size={10} />
                          <span>ENLARGE</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Lightbox Modal for Certificate Image */}
      {selectedCertImage && (
        <div
          className="fixed inset-0 z-50 bg-[#141412]/95 flex items-center justify-center p-4"
          onClick={() => setSelectedCertImage(null)}
        >
          <button
            onClick={() => setSelectedCertImage(null)}
            className="
              absolute top-6 right-6 text-white bg-[#D32F2F] p-3
              border-2 border-white shadow-[3px_3px_0px_0px_#ffffff]
              transition z-10 hover:scale-105
            "
          >
            <FaTimes size={20} />
          </button>

          <div
            className="relative w-full max-w-4xl h-[80vh] bg-[#EBE9DC] border-4 border-white p-4 flex items-center justify-center shadow-[10px_10px_0px_0px_#D32F2F]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedCertImage}
              alt="KOICA Certificate of Completion"
              fill
              className="object-contain p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}
