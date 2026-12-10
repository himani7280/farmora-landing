"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaLeaf } from "react-icons/fa6";
import Float from "@/components/common/Float";
import { homeContent } from "@/data/data";

interface HeroSlide {
  id: number;
  image: string;
  alt: string;
  eyebrow: string;
  titleLines: string[];
  titleAccent: string;
}

export default function Hero() {
  const h = homeContent.hero;

  const slides: HeroSlide[] = ((h as any).slides && (h as any).slides.length > 0)
    ? (h as any).slides
    : [
        {
          id: 1,
          image: h.image || "/images/home/hero-farmer-hd.webp",
          alt: "Farmer holding a crate of fresh vegetables",
          eyebrow: h.eyebrow || "Natural Farming",
          titleLines: h.titleLines || ["Pure & Organic", "Food For A"],
          titleAccent: h.titleAccent || "Healthier Tomorrow",
        },
      ];

  const [current, setCurrent] = useState(0);

  // Automatic carousel running continuously
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      aria-label="Hero Banner Slider"
      className="relative bg-white select-none"
    >
      <div className="relative isolate h-[240px] sm:min-h-[420px] sm:h-[min(520px,calc(100svh-128px))] lg:h-[min(680px,calc(100svh-144px))] overflow-hidden bg-[#0a2310]">
        {/* Slides */}
        {slides.map((slide, index) => {
          const isActive = index === current;
          // Only the first slide is the page <h1>; later slides use <h2> (identical styling).
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Background image with subtle Ken Burns zoom */}
              <div
                className={`absolute inset-0 transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="100vw"
                  className="object-cover object-[80%_25%] sm:object-[82%_22%] lg:object-[84%_20%]"
                />
              </div>

              {/* Left-only overlay for text readability; right side has zero tint so image remains crystal clear */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[54%] bg-gradient-to-r from-[#07240e]/95 via-[#07240e]/75 via-55% to-transparent z-10"
                aria-hidden="true"
              />

              {/* Hero content vertically centered on the left */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="max-w-[1300px] mx-auto w-full py-6 sm:py-14 lg:py-16 px-4 sm:px-5">
                  <div className="max-w-[580px] lg:max-w-[680px] xl:max-w-[720px] text-white">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-1.5 shadow-xs sm:px-5 sm:py-2">
                        <Float>
                          <FaLeaf className="text-[#e8b95a] text-sm" />
                        </Float>
                        <span className="font-(family-name:--font-body) text-[0.8rem] font-medium uppercase tracking-[0.16em] text-white whitespace-nowrap">
                          {slide.eyebrow}
                        </span>
                      </span>
                      <span className="hidden h-[1px] w-11 shrink-0 bg-[#c08a2e] sm:block" />
                    </div>

                    {/* Heading */}
                    <Heading className="mt-4 sm:mt-5 font-(family-name:--font-heading) text-[20px] min-[350px]:text-[22px] min-[380px]:text-[25px] min-[420px]:text-[29px] sm:text-[40px] md:text-[46px] lg:text-[54px] font-bold uppercase leading-[1.15] drop-shadow-md">
                      {slide.titleLines.map((line) => (
                        <span key={line} className="block whitespace-nowrap text-white">
                          {line}
                        </span>
                      ))}
                      <span className="block whitespace-nowrap text-[#e8b95a]">
                        {slide.titleAccent}
                      </span>
                    </Heading>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Bottom Pagination Indicator Dots */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/30 backdrop-blur-sm py-1 px-2.5 rounded-full border border-white/10">
          {slides.map((slide, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                  isActive
                    ? "w-7 sm:w-8 h-2.5 bg-[#c08a2e]"
                    : "w-2.5 h-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
