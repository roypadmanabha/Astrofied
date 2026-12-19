import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import ProtectedCanvasImage from './ProtectedCanvasImage';
import parashariImg from '../../parashari.png';

export default function AcademyPage() {
  const { isDarkMode } = useTheme();
  const textRef = useRef(null);
  const [desktopImageSize, setDesktopImageSize] = useState(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Astrofied Academy | Learn Authentic Astrology';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const updateMatchedSize = () => {
      if (typeof window === 'undefined' || window.innerWidth < 1024) {
        setDesktopImageSize(null);
        return;
      }
      if (!textRef.current) return;
      const textHeight = Math.round(textRef.current.getBoundingClientRect().height);
      const clamped = Math.max(270, Math.min(420, textHeight));
      setDesktopImageSize((prev) => (prev !== null && Math.abs(prev - clamped) <= 2 ? prev : clamped));
    };

    updateMatchedSize();
    document.fonts?.ready?.then(updateMatchedSize).catch(() => {});

    const observer =
      typeof ResizeObserver !== 'undefined' && textRef.current
        ? new ResizeObserver(updateMatchedSize)
        : null;
    if (observer && textRef.current) {
      observer.observe(textRef.current);
    }
    window.addEventListener('resize', updateMatchedSize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateMatchedSize);
    };
  }, []);

  return (
    <div
      className={`w-full min-h-[calc(100vh-120px)] pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-10 overflow-x-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-transparent text-white' : 'bg-white text-black'
      }`}
    >
      {/* Intro Section */}
      <section aria-label="About Astrofied Academy" className="w-full max-w-[1080px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full"
        >
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 sm:gap-8 md:gap-9 lg:gap-9 xl:gap-12">
            {/* Left Image (matches text breadth/height on desktop/iPad Pro, square responsive on mobile/tablet) */}
            <div
              className={`w-full max-w-[260px] min-[375px]:max-w-[300px] sm:max-w-[340px] md:max-w-[360px] lg:max-w-none aspect-square shrink-0 rounded-xl sm:rounded-2xl lg:rounded-[22px] overflow-hidden shadow-md sm:shadow-lg border ${
                isDarkMode ? 'border-gold/25' : 'border-black/5'
              }`}
              style={
                desktopImageSize
                  ? { width: `${desktopImageSize}px`, height: `${desktopImageSize}px` }
                  : undefined
              }
            >
              <ProtectedCanvasImage
                src={parashariImg}
                alt="Maharishi Parashara and Vedic Astrology Zodiac Wheel"
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Right Editorial Intro Copy (Mulish) */}
            <div className="w-full max-w-[660px] lg:max-w-none flex-1 min-w-0">
              <p
                ref={textRef}
                className={`w-full text-[13.5px] min-[375px]:text-sm sm:text-[15.5px] md:text-base lg:text-[17px] xl:text-[17.5px] 2xl:text-[18.5px] leading-[1.72] sm:leading-[1.75] text-justify font-mulish font-normal ${
                  isDarkMode ? 'text-gray-200' : 'text-[#17202A]'
                }`}
                style={{ fontFamily: '"Mulish", sans-serif' }}
              >
                <span
                  className={`font-mulish font-medium bg-clip-text text-transparent bg-gradient-to-r ${
                    isDarkMode
                      ? 'from-red-500 to-[#f0fe4f]'
                      : 'from-[#2b0000] via-[#A30000] to-[#e11d1d]'
                  }`}
                >
                  Astrofied Academy
                </span>{' '}
                is the dedicated educational wing of Astrofied, created to make authentic predictive sciences accessible through structured, logic-driven learning. Moving beyond vague generalisations, our curriculum bridges timeless classical principles with practical, rule-based chart analysis. Students receive step-by-step mentorship across core disciplines, including Parashari Vedic Astrology, Krishnamurti Paddhati (KP), Jaimini Sutras, Bhrigu Nandi Nadi, and Numerology. Backed by extensive real-world consultation experience since 2019, we equip beginners and aspiring practitioners with the analytical clarity needed to read birth charts accurately. Join Astrofied Academy today to master the science, and build a strong foundation in astrology.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
