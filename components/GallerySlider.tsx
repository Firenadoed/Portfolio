"use client";

import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";
import { useState } from "react";

interface GallerySliderProps {
  images: string[];
  title: string;
}

export default function GallerySlider({
  images,
  title,
}: GallerySliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  if (!images?.length) return null;

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <>
      <section className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            Gallery
          </h2>

          {images.length > 1 && (
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 transition"
              >
                <FaArrowLeft />
              </button>

              <button
                onClick={nextSlide}
                className="p-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 transition"
              >
                <FaArrowRight />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => openLightbox(index)}
              className={`
                relative
                w-72
                h-44
                overflow-hidden
                rounded-xl
                transition-all
                duration-300
                cursor-pointer
                ${
                  currentIndex === index && !isOpen
                    ? "ring-2 ring-white scale-105"
                    : "ring-1 ring-zinc-700 opacity-80 hover:opacity-100 hover:scale-105"
                }
              `}
            >
              <Image
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                fill
                className="object-cover"
              />

              {currentIndex === index && !isOpen && (
                <div className="absolute inset-0 bg-black/20 flex items-end">
                </div>
              )}
            </button>
          ))}
        </div>

        <p className="text-center text-zinc-500 text-sm mt-6">
          {currentIndex + 1} / {images.length}
        </p>
      </section>

      {/* Fullscreen Lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="
              absolute
              top-4
              right-4
              text-white
              bg-black/50
              hover:bg-black/80
              p-3
              rounded-full
              transition
              z-10
              border
              border-white/20
            "
          >
            <FaTimes size={24} />
          </button>

          {/* Image Container */}
          <div
            className="relative w-full max-w-6xl h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[currentIndex]}
              alt={`${title} screenshot ${currentIndex + 1}`}
              fill
              className="object-contain"
            />

            {/* Left Arrow */}
            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  bg-black/50
                  hover:bg-black/80
                  text-white
                  p-3
                  rounded-full
                  transition
                  border
                  border-white/20
                  hover:scale-110
                "
              >
                <FaArrowLeft size={24} />
              </button>
            )}

            {/* Right Arrow */}
            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  bg-black/50
                  hover:bg-black/80
                  text-white
                  p-3
                  rounded-full
                  transition
                  border
                  border-white/20
                  hover:scale-110
                "
              >
                <FaArrowRight size={24} />
              </button>
            )}

            {/* Counter */}
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
              {currentIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}