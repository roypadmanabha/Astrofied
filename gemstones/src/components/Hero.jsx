import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: '100% Certified Stones',
    subtitle: 'Natural, untreated Vedic gems',
  },
  {
    icon: UserCheck,
    title: 'Astrologer-Prescribed',
    subtitle: 'Tailored to your birth chart',
  },
  {
    icon: Award,
    title: 'Lab-Tested Authenticity',
    subtitle: 'Verified purity & origin report',
  },
];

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
            className="w-full max-w-3xl mx-auto mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 px-1 sm:px-0"
          >
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-6 flex sm:flex-col items-center gap-3.5 sm:gap-3 text-left sm:text-center transition-all duration-300 hover:-translate-y-1 ${
                    isDarkMode
                      ? 'bg-[#17202A]/85 backdrop-blur-md border-white/15 hover:border-[#f0fe4f]/60 shadow-[0_8px_28px_-8px_rgba(0,0,0,0.75)] hover:shadow-[0_14px_32px_-8px_rgba(240,254,79,0.16)]'
                      : 'bg-gradient-to-b from-[#FAF9F5] to-[#f5f5dd]/75 border-[#A30000]/15 hover:border-[#A30000]/45 shadow-[0_6px_24px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(163,0,0,0.14)]'
                  }`}
                >
                  {/* Top Hairline Accent */}
                  <div
                    className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] rounded-full transition-all duration-300 group-hover:w-3/4 ${
                      isDarkMode
                        ? 'bg-gradient-to-r from-transparent via-[#f0fe4f]/70 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-[#A30000]/60 to-transparent'
                    }`}
                  />

                  {/* Icon Medallion */}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-105 ${
                      isDarkMode
                        ? 'bg-[#f0fe4f]/10 border-[#f0fe4f]/25 text-[#f0fe4f] group-hover:bg-[#f0fe4f] group-hover:text-black'
                        : 'bg-[#A30000]/[0.08] border-[#A30000]/15 text-[#A30000] group-hover:bg-[#A30000] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  {/* Labels */}
                  <div className="min-w-0 flex flex-col sm:items-center">
                    <span
                      className={`text-sm sm:text-[15px] font-mulish font-bold tracking-tight leading-snug ${
                        isDarkMode ? 'text-white' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`text-xs font-mulish font-medium mt-0.5 leading-snug ${
                        isDarkMode ? 'text-gray-400' : 'text-[#555555]'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
