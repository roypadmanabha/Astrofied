import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { isDarkMode } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className={`relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 transition-colors duration-500 ${isDarkMode ? 'bg-transparent' : 'bg-white'}`}>
      {/* Decorative Orbs */}
      <div className={`absolute top-0 right-1/4 w-80 h-80 rounded-full blur-[120px] -z-10 ${isDarkMode ? 'opacity-15 bg-[#f0fe4f]' : 'opacity-10 bg-[#FFD700]'}`} />
      <div className={`absolute bottom-0 left-1/4 w-72 h-72 rounded-full blur-[100px] -z-10 ${isDarkMode ? 'opacity-20 bg-[#4b0082]' : 'opacity-10 bg-[#D10000]'}`} />

      <div className="container mx-auto max-w-4xl text-center px-4 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Small Pill Badge */}
          <motion.div
            variants={itemVariants}
            className={`px-4 py-1.5 rounded-[10px] border text-xs font-black tracking-[0.15em] uppercase font-mulish ${
              isDarkMode
                ? 'bg-[#f0fe4f]/10 border-[#f0fe4f]/35 text-[#f0fe4f]'
                : 'bg-[#D10000]/10 border-[#D10000]/20 text-[#D10000]'
            }`}
          >
            Gemstone Remedies
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className={`text-4xl sm:text-5xl md:text-6xl font-mulish font-bold tracking-tight leading-[1.1] ${
              isDarkMode ? 'text-white' : 'text-black'
            }`}
          >
            Wear the Right <span className={isDarkMode ? 'text-[#f0fe4f]' : 'text-[#D10000]'}>Stone</span> for Your Stars
          </motion.h1>

          {/* Subtitle/Text */}
          <motion.p
            variants={itemVariants}
            className={`text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl text-justify sm:text-center font-mulish font-medium ${
              isDarkMode ? 'text-gray-300' : 'text-[#555555]'
            }`}
          >
            Every gemstone recommendation is based on your personal birth chart, planetary positions, and deep Vedic analysis. These are not generic decorative stones, but precise remedial tools selected to strengthen specific planetary energies and support your life path. Every gem is certified authentic and natural.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mt-6 sm:gap-6 w-full max-w-2xl mx-auto max-sm:grid max-sm:grid-cols-3 max-sm:gap-2.5 max-sm:px-2"
          >
            {/* Stat Chip 1 */}
            <div className="trust-card shiny-3d-box overflow-hidden">
              <div className="hidden max-sm:block shiny-shine-overlay shiny-shine-overlay-1" />
              <ShieldCheck className={`w-6 h-6 sm:w-9 sm:h-9 shrink-0 z-20 mb-1.5 sm:mb-3 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#D10000]'}`} />
              <span className={`text-[10px] sm:text-[15px] font-extrabold tracking-wide font-mulish text-center leading-tight sm:leading-snug z-20 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                100%<br />Certified<br />Stones
              </span>
            </div>

            {/* Stat Chip 2 */}
            <div className="trust-card shiny-3d-box overflow-hidden">
              <div className="hidden max-sm:block shiny-shine-overlay shiny-shine-overlay-2" />
              <UserCheck className={`w-6 h-6 sm:w-9 sm:h-9 shrink-0 z-20 mb-1.5 sm:mb-3 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#D10000]'}`} />
              <span className={`text-[10px] sm:text-[15px] font-extrabold tracking-wide font-mulish text-center leading-tight sm:leading-snug z-20 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                Astrologer-<br />Prescribed
              </span>
            </div>

            {/* Stat Chip 3 */}
            <div className="trust-card shiny-3d-box overflow-hidden">
              <div className="hidden max-sm:block shiny-shine-overlay shiny-shine-overlay-3" />
              <Award className={`w-6 h-6 sm:w-9 sm:h-9 shrink-0 z-20 mb-1.5 sm:mb-3 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#D10000]'}`} />
              <span className={`text-[10px] sm:text-[15px] font-extrabold tracking-wide font-mulish text-center leading-tight sm:leading-snug z-20 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                Lab-Tested<br />Authenticity
              </span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
