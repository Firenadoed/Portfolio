"use client";

import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";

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

  // Lock body scroll while the lightbox is open; cleanup restores it on close/unmount.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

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
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  return (
    <>
      <section className="mt-12">
        <div className="flex items-center justify-between border-b-3 border-[#141412] pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-[#D32F2F] text-white text-[10px] font-bold font-display px-2 py-0.5 uppercase">
              GALLERY
            </span>
            <h2 className="text-xl font-black font-display uppercase text-[#141412]">
              PROJECT SCREENSHOTS & GALLERY
            </h2>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                className="p-2 bg-white text-[#141412] border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412] hover:bg-[#D32F2F] hover:text-white transition"
              >
                <FaArrowLeft />
              </button>

              <button
                onClick={nextSlide}
                className="p-2 bg-white text-[#141412] border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412] hover:bg-[#D32F2F] hover:text-white transition"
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
                border-3 border-[#141412]
                transition-all
                duration-300
                cursor-pointer
                bg-white
                ${
                  currentIndex === index && !isOpen
                    ? "shadow-[6px_6px_0px_0px_#D32F2F] -translate-y-1"
                    : "shadow-[3px_3px_0px_0px_#141412] opacity-90 hover:opacity-100 hover:-translate-y-1"
                }
              `}
            >
              <Image
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute top-2 right-2 bg-[#141412] text-white text-[9px] font-mono font-bold px-1.5 py-0.5">
                #{index + 1}
              </div>
            </button>
          ))}
        </div>

        <p className="text-center font-mono font-bold text-[#141412] text-xs mt-4">
          IMAGE {currentIndex + 1} OF {images.length}
        </p>
      </section>

      {/* Fullscreen Lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#141412]/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="
              absolute
              top-6
              right-6
              text-white
              bg-[#D32F2F]
              p-3
              border-2 border-white
              shadow-[3px_3px_0px_0px_#ffffff]
              transition
              z-10
              hover:scale-105
            "
          >
            <FaTimes size={20} />
          </button>

          <div
            className="relative w-full max-w-5xl h-[80vh] bg-[#EBE9DC] border-4 border-white p-4 flex items-center justify-center shadow-[10px_10px_0px_0px_#D32F2F]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[currentIndex]}
              alt={`${title} screenshot ${currentIndex + 1}`}
              fill
              className="object-contain p-2"
            />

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
                  bg-[#141412]
                  text-white
                  p-3
                  border-2 border-white
                  transition
                  hover:bg-[#D32F2F]
                "
              >
                <FaArrowLeft size={20} />
              </button>
            )}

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
                  bg-[#141412]
                  text-white
                  p-3
                  border-2 border-white
                  transition
                  hover:bg-[#D32F2F]
                "
              >
                <FaArrowRight size={20} />
              </button>
            )}

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#141412] text-white text-xs font-mono font-bold px-3 py-1 border border-white">
              IMAGE {currentIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}