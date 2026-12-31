"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";

interface GallerySliderProps {
  images: string[];
  title: string;
  captions?: string[];
  heading?: string;
}

export default function GallerySlider({
  images,
  title,
  captions,
  heading = "Screenshots",
}: GallerySliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!images?.length) return null;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <>
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
            {heading}
          </h2>
          <span className="font-mono text-[11px] tabular-nums text-neutral-500">
            {images.length} images
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {images.map((image, index) => (
            <figure key={index} className="space-y-2">
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900 transition hover:border-white/25"
              >
                <Image
                  src={image}
                  alt={captions?.[index] || `${title} screenshot ${index + 1}`}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              {captions?.[index] && (
                <figcaption className="text-xs leading-relaxed text-neutral-400">
                  {captions[index]}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot preview`}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 z-10 rounded-lg border border-white/15 bg-[#121212] p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div
            className="relative flex h-[80vh] w-full max-w-5xl items-center justify-center rounded-xl border border-white/15 bg-[#0A0A0A] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[currentIndex]}
              alt={`${title} screenshot ${currentIndex + 1}`}
              fill
              className="object-contain p-4"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous screenshot"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-lg border border-white/15 bg-[#121212]/90 p-2.5 text-neutral-200 transition hover:bg-white/15 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next screenshot"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg border border-white/15 bg-[#121212]/90 p-2.5 text-neutral-200 transition hover:bg-white/15 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}

            <p className="absolute bottom-4 left-1/2 max-w-[90%] -translate-x-1/2 rounded-full border border-white/10 bg-[#121212]/90 px-3.5 py-1 text-center font-mono text-[11px] tabular-nums text-neutral-300">
              <span>{currentIndex + 1} / {images.length}</span>
              {captions?.[currentIndex] && (
                <span className="ml-2 font-sans text-neutral-400">
                  — {captions[currentIndex]}
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
