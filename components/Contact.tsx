"use client";

import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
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
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (data.success) {
        setStatus("Message sent!");
        form.reset();
      } else {
        setStatus(
          "Failed to send message."
        );
      }
    } catch {
      setStatus(
        "Something went wrong."
      );
    }

    setLoading(false);
  }

  return (
    <section
      id="contact"
      className="px-4 py-16"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-zinc-500 text-xs uppercase tracking-[0.3em] mb-1">
          Contact
        </p>

        <h2 className="text-4xl font-bold mb-10">
          Get In Touch
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-zinc-400 mb-8 max-w-md">
              Have a project in mind or
              want to collaborate? Feel
              free to reach out.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:rohancalape@gmail.com"
                className="flex items-center gap-3 text-zinc-300 hover:text-white"
              >
                <FaEnvelope />
                rohancalape@gmail.com
              </a>

              <a
                href="https://github.com/Firenadoed"
                target="_blank"
                className="flex items-center gap-3 text-zinc-300 hover:text-white"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rohan-christopher-calape-4008ab180/"
                target="_blank"
                className="flex items-center gap-3 text-zinc-300 hover:text-white"
              >
                <FaLinkedin />
                LinkedIn
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              name="name"
              placeholder="Your Name"
              required
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-zinc-900
                border
                border-zinc-800
              "
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              required
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-zinc-900
                border
                border-zinc-800
              "
            />

            <textarea
              name="message"
              rows={6}
              placeholder="Your Message"
              required
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-zinc-900
                border
                border-zinc-800
              "
            />

            <button
              type="submit"
              disabled={loading}
              className="
                px-6
                py-3
                rounded-xl
                bg-white
                text-black
                font-medium
              "
            >
              {loading
                ? "Sending..."
                : "Send Message"}
            </button>

            {status && (
              <p className="text-sm text-zinc-400">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}