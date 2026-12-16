"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("MESSAGE TRANSMITTED SUCCESSFULLY!");
        form.reset();
      } else {
        setStatus("FAILED TO SEND MESSAGE.");
      }
    } catch {
      setStatus("AN ERROR OCCURRED.");
    }

    setLoading(false);
  }

  return (
    <section id="contact" className="p-6 md:p-8">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412]">
            CH. 04
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            DIRECT COMMUNICATIONS & CONTACT
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline">
          GET IN TOUCH
        </span>
      </div>

      {/* Main Manga Panel */}
      <div className="manga-panel bg-[#F8F7F0] p-6 md:p-8 relative overflow-hidden">
        {/* Subtle Screentone Pattern Overlay */}
        <div className="absolute inset-0 screentone-pattern pointer-events-none opacity-15" />

        <div className="grid lg:grid-cols-2 gap-10 relative z-10">
          {/* Left Info Panel */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="bg-[#141412] text-white text-[10px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider">
                FINAL CHAPTER
              </span>
              <h3 className="text-3xl font-black font-display text-[#141412] uppercase tracking-tight mt-2">
                LET&apos;S COLLABORATE
              </h3>
              <p className="text-sm text-[#141412]/80 leading-relaxed font-medium mt-3">
                Have a project in mind, want to collaborate on a web application, or discuss full-stack development opportunities? Send a message directly.
              </p>
            </div>

            {/* Social Links Panel */}
            <div className="mt-8 space-y-3">
              <a
                href="mailto:rohancalape@gmail.com"
                className="group relative manga-panel bg-white p-3 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412] flex items-center justify-between text-[#141412] hover:bg-[#D32F2F] hover:text-white hover:-translate-x-1 hover:-translate-y-1 transition-all font-display font-bold text-xs uppercase overflow-hidden"
              >
                <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <FaEnvelope className="text-base" />
                  <span>rohancalape@gmail.com</span>
                </div>
                <span className="relative z-10">EMAIL →</span>
              </a>

              <a
                href="https://github.com/Firenadoed"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative manga-panel bg-white p-3 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412] flex items-center justify-between text-[#141412] hover:bg-[#D32F2F] hover:text-white hover:-translate-x-1 hover:-translate-y-1 transition-all font-display font-bold text-xs uppercase overflow-hidden"
              >
                <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <FaGithub className="text-base" />
                  <span>github.com/Firenadoed</span>
                </div>
                <span className="relative z-10">GITHUB →</span>
              </a>

              <a
                href="https://www.linkedin.com/in/rohan-christopher-calape-4008ab180/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative manga-panel bg-white p-3 border-2 border-[#141412] shadow-[3px_3px_0px_0px_#141412] flex items-center justify-between text-[#141412] hover:bg-[#D32F2F] hover:text-white hover:-translate-x-1 hover:-translate-y-1 transition-all font-display font-bold text-xs uppercase overflow-hidden"
              >
                <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <FaLinkedin className="text-base" />
                  <span>LinkedIn Profile</span>
                </div>
                <span className="relative z-10">LINKEDIN →</span>
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="manga-panel bg-white p-6 border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141412] mb-1">
                  YOUR NAME
                </label>
                <input
                  name="name"
                  placeholder="Your Name"
                  required
                  className="manga-input w-full px-4 py-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141412] mb-1">
                  YOUR EMAIL ADDRESS
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email Address"
                  required
                  className="manga-input w-full px-4 py-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141412] mb-1">
                  MESSAGE DETAILS
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Type your message here..."
                  required
                  className="manga-input w-full px-4 py-2.5 text-xs font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full py-3 px-6
                  bg-[#141412] text-white
                  font-display font-black text-sm uppercase tracking-widest
                  border-2 border-[#141412]
                  hover:bg-[#D32F2F] transition-all
                  shadow-[3px_3px_0px_0px_#141412]
                  active:translate-x-0.5 active:translate-y-0.5
                "
              >
                {loading ? "TRANSMITTING..." : "TRANSMIT MESSAGE →"}
              </button>

              {status && (
                <div className="p-3 bg-[#141412] text-white font-mono text-xs font-bold text-center border-2 border-[#141412]">
                  {status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}