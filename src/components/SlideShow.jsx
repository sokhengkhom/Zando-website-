import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Hero%20Banner%20-%20New%20Arrivals/Oct/New_Arrival_ZANDO(1920%20X%20550)(MEN).jpg',
];

const AUTOPLAY_MS = 4000;

const SlideShow = () => {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1); // 1 = next (right -> left), -1 = prev
  const timer = useRef(null);

  const goNext = () => {
    setDir(1);
    setIndex((i) => (i + 1) % SLIDES.length);
  };

  const goPrev = () => {
    setDir(-1);
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (SLIDES.length <= 1) return;
    timer.current = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timer.current);
  }, []);

  const pause = () => {
    if (timer.current) clearInterval(timer.current);
  };

  const resume = () => {
    if (SLIDES.length > 1) {
      timer.current = setInterval(goNext, AUTOPLAY_MS);
    }
  };

  return (
    <div
      className="relative w-full h-[40vh] md:h-[55vh] lg:h-[65vh] overflow-hidden bg-[#5d687a] flex items-end justify-center"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* Slides */}
      {SLIDES.map((url, i) => {
        const isActive = i === index;
        const isPrev =
          i === (index - 1 + SLIDES.length) % SLIDES.length;

        return (
          <img
            key={i}
            src={url}
            alt="Discover the new arrivals. Define your style."
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isActive
                ? 'translate-x-0 opacity-100 z-10'
                : isPrev
                ? '-translate-x-full opacity-0 z-0'
                : 'translate-x-full opacity-0 z-0'
            }`}
          />
        );
      })}

      {/* Arrows */}
      {SLIDES.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* CTA Button */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20">
        <button className="bg-white/90 backdrop-blur-sm text-black font-khmer font-bold text-sm md:text-base px-6 py-2 md:px-8 md:py-3 rounded-md border border-gray-300 shadow-lg hover:bg-white transition-all whitespace-nowrap">
          ទិញឥឡូវនេះ
        </button>
      </div>
    </div>
  );
};

export default SlideShow;