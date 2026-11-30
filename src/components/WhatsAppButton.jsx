import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { getWhatsAppLink } from '../lib/constants';
import { useTheme } from '../context/ThemeContext';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrollHovered, setIsScrollHovered] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        duration: 1.2,
        immediate: false,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  const message = "Hi, I'd like to book an astrology consultation.";
  const link = getWhatsAppLink(message);

  return (
    <div className="whatsapp-btn-container fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-center gap-2.5 sm:gap-3">
      {/* Scroll to Top Button (Positioned Directly Above WhatsApp Button) */}
      <AnimatePresence>
        {showScrollTop && (
          <div className="relative flex items-center justify-center">
            {/* Tooltip for Scroll to Top Button */}
            <AnimatePresence>
              {isScrollHovered && (
                <motion.div
                  initial={{ opacity: 0, x: 8, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className={`absolute right-12 min-[380px]:right-13 sm:right-14 md:right-15 top-1/2 -translate-y-1/2 font-mulish font-bold text-[11px] md:text-xs px-2.5 py-1 rounded-md shadow-lg pointer-events-none whitespace-nowrap tracking-wide select-none hidden md:block border ${
                    isDarkMode
                      ? 'bg-[#18181b] text-[#f0fe4f] border-[#f0fe4f]/30 shadow-black/60'
                      : 'bg-white text-[#A30000] border-[#A30000]/25 shadow-black/10'
                  }`}
                >
                  Scroll to top
                  {/* Tooltip Arrow */}
                  <div
                    className={`absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border-r border-t ${
                      isDarkMode
                        ? 'bg-[#18181b] border-[#f0fe4f]/30'
                        : 'bg-white border-[#A30000]/25'
                    }`}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={scrollToTop}
              onMouseEnter={() => setIsScrollHovered(true)}
              onMouseLeave={() => setIsScrollHovered(false)}
              onFocus={() => setIsScrollHovered(true)}
              onBlur={() => setIsScrollHovered(false)}
              aria-label="Scroll to top of page"
              title="Scroll to top"
              initial={{ opacity: 0, scale: 0.7, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 10 }}
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isDarkMode
                  ? 'bg-[#141416]/90 backdrop-blur-md text-[#f0fe4f] border border-[#f0fe4f]/40 shadow-lg shadow-black/50 hover:bg-[#f0fe4f] hover:text-black hover:border-[#f0fe4f] hover:shadow-[0_0_20px_rgba(240,254,79,0.45)] focus:ring-[#f0fe4f] focus:ring-offset-[#0a0a0a]'
                  : 'bg-[#f5f5dd]/95 backdrop-blur-md text-[#A30000] border border-[#A30000]/30 shadow-lg shadow-[#A30000]/15 hover:bg-gradient-to-r hover:from-black hover:to-[#FF0000] hover:text-white hover:border-transparent hover:shadow-[0_4px_16px_rgba(163,0,0,0.3)] focus:ring-[#A30000] focus:ring-offset-white'
              }`}
            >
              <ChevronUp className="w-4.5 h-4.5 min-[380px]:w-5 min-[380px]:h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 stroke-[2.75]" />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* WhatsApp Button */}
      <div className="relative flex items-center justify-center">
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              className={`absolute right-14 md:right-16 top-1/2 -translate-y-1/2 text-white font-mulish font-bold text-xs md:text-sm px-3 py-1.5 rounded-lg shadow-lg pointer-events-none whitespace-nowrap tracking-wide select-none z-[100] hidden md:block
                ${isDarkMode 
                  ? 'bg-[#1baf52] border border-[#f0fe4f]/30 shadow-[#1a1a1a]/40' 
                  : 'bg-[#25D366] border border-white/20 shadow-[#25D366]/20'
                }`}
            >
              Chat with us
              {/* Tooltip Arrow */}
              <div className={`absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border-r border-t
                ${isDarkMode 
                  ? 'bg-[#1baf52] border-[#f0fe4f]/30' 
                  : 'bg-[#25D366] border-white/20'
                }`} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          animate={isHovered ? { scale: 1.1 } : { scale: [1, 1.06, 1] }}
          transition={
            isHovered
              ? { duration: 0.2, ease: "easeOut" }
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
          whileTap={{ scale: 0.95 }}
          className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer
            ${isDarkMode
              ? 'bg-[#1baf52] text-white shadow-lg shadow-[#1baf52]/20 border border-[#f0fe4f]/40 focus:ring-[#f0fe4f]'
              : 'bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 border border-white/10 focus:ring-[#25D366]'
            }`}
        >
          <svg 
            viewBox="0 0 448 512" 
            className="w-6 h-6 md:w-7 md:h-7 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
        </motion.a>
      </div>
    </div>
  );
}
