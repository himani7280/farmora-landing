"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiChevronLeft, FiChevronRight, FiChevronUp, FiX } from "react-icons/fi";
import { galleryContent } from "@/data/data";
import { Button } from "@/components/ui";

const data = galleryContent;

export default function GalleryGrid() {
  const { intro, images } = data;
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  // Initial image limit
  const visibleImages = showAll ? images : images.slice(0, 6);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section className="pt-8 pb-4 sm:pt-10 sm:pb-6 lg:pt-12 lg:pb-8">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        <h2 className="text-4xl sm:text-5xl lg:text-[54px]">
          {intro.title} <span className="text-[#c08a2e]">{intro.accent}</span>
        </h2>
        <span className="mt-3 block h-[3px] w-14 rounded bg-[#c08a2e]" />
        <p className="mt-5 max-w-4xl text-base leading-7 text-slate-600 sm:text-lg">{intro.text}</p>

        {/* Gallery Image Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {visibleImages.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open ${img.alt}`}
              className="scale-[0.96] translate-y-[14px] opacity-0 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:scale-100 [&.is-revealed]:translate-y-0 shadow-[0_6px_24px_rgba(11,59,31,0.08)] group relative block aspect-[3/2] overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2f7a2b] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                quality={90}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {/* View More / Show Less Button */}
        {images.length > 6 && (
          <div className="mt-6 sm:mt-8 flex justify-center">
            <Button
              type="button"
              size="lg"
              onClick={() => setShowAll((prev) => !prev)}
              icon={
                showAll ? (
                  <FiChevronUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                ) : (
                  <FiChevronDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                )
              }
            >
              {showAll ? ((data as any).intro.showLessLabel || "Show Less") : ((data as any).intro.viewMoreLabel || "View More")}
            </Button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur-xs transition-all duration-200 hover:bg-[#0b3b1f] hover:scale-110 shadow-lg"
          >
            <FiX />
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur-xs transition-all duration-200 hover:bg-[#0b3b1f] hover:scale-110 shadow-lg"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur-xs transition-all duration-200 hover:bg-[#0b3b1f] hover:scale-110 shadow-lg"
          >
            <FiChevronRight />
          </button>
          <div className="relative h-[70vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open].src} alt={images[open].alt} fill quality={95} sizes="100vw" className="object-contain" priority />
          </div>
        </div>
      )}
    </section>
  );
}
