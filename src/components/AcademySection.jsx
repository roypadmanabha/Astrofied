import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import ProtectedCanvasImage from './ProtectedCanvasImage';

import journalBg from '../assets/journal-bg.webp';
import parashariImg from '../../parashari.png';

export default function AcademySection() {
  const { isDarkMode } = useTheme();

  const handleEnrollClick = () => {
    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    if (isLocalhost) {
      window.history.pushState({}, '', '/academy');
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    window.alert(
      'This page is currently under development by our engineering team. We will notify you as soon as it is ready to view. Thank you for your patience and understanding.'
    );
  };

  const titleContent = (
    <span className="whitespace-nowrap inline-flex items-center justify-center gap-2 sm:gap-3">
      <span
        className={`bg-clip-text text-transparent bg-gradient-to-r ${
          isDarkMode ? 'from-red-600 to-yellow-500' : 'from-black to-[#FF0000]'
        }`}
        style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 650, letterSpacing: '-0.03em' }}
      >
        Astrofied
      </span>
      <span
        className={`bg-clip-text text-transparent ${
          isDarkMode ? 'bg-gradient-to-r from-yellow-500 to-[#f0fe4f]' : 'bg-[#FF0000]'
        }`}
        style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 650, letterSpacing: '-0.03em' }}
      >
        Academy
      </span>
    </span>
  );

  return (
    <section
      id="academy"
      className={`py-8 sm:py-14 md:py-20 relative flex justify-center items-center overflow-hidden px-3.5 sm:px-6 transition-colors duration-500 ${
        isDarkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      {/* Decorative Background Orbs matching Journals */}
      <div className="hidden absolute top-0 left-1/4 w-72 h-72 rounded-full mix-blend-screen filter blur-[120px] opacity-20 bg-[#9d00ff]" />
      <div className="hidden absolute bottom-0 right-1/4 w-96 h-96 rounded-full mix-blend-screen filter blur-[140px] opacity-15 bg-[#FFD700]" />

      <div className="container mx-auto max-w-[1200px] flex justify-center relative z-10">
        <motion.div
          className={`relative overflow-hidden flex flex-col lg:flex-row w-full gap-5 sm:gap-8 lg:gap-12 items-center lg:items-stretch p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-[30px] ${
            isDarkMode ? 'bg-transparent border border-white/20 shadow-none' : 'bg-[#f5f5dd] border-none shadow-none'
          }`}
          style={{
            backgroundColor: isDarkMode ? 'transparent' : '#f5f5dd'
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Zodiac Sketch Watermark Layer matching Journals */}
          <div
            className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
              isDarkMode ? 'hidden' : 'mix-blend-multiply opacity-20'
            }`}
            style={{
              backgroundImage: `url(${journalBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />

          {/* Main 2-Column Content */}
          <div className="relative z-10 w-full flex flex-col lg:flex-row items-center lg:items-stretch gap-4 sm:gap-8 lg:gap-8 xl:gap-12">
            {/* Mobile & Tablet Only Title */}
            <div className="w-full flex flex-col items-center lg:hidden mb-1 px-1 sm:px-4">
              <h2
                className="text-2xl sm:text-3xl md:text-5xl nunito-custom text-center w-full overflow-hidden text-ellipsis leading-tight"
                style={{ fontFamily: '"Nunito", sans-serif' }}
              >
                {titleContent}
              </h2>
            </div>

            {/* Left Side: Desktop Title + Clean Framed Visual Card */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center h-full my-auto">
              <h2
                className="hidden lg:block lg:text-[32px] xl:text-[45px] nunito-custom mb-4 sm:mb-6 text-center w-[90%] leading-tight tracking-tight"
                style={{ fontFamily: '"Nunito", sans-serif' }}
              >
                {titleContent}
              </h2>

              <div className={`w-[72%] sm:w-[54%] lg:w-[85%] max-w-[230px] sm:max-w-[270px] lg:max-w-[380px] xl:max-w-[440px] aspect-square rounded-2xl lg:rounded-[28px] overflow-hidden shadow-xl sm:shadow-2xl bg-transparent border-[1.5px] ${isDarkMode ? 'border-[#f0fe4f]' : 'border-[#FF0000]'}`}>
                <ProtectedCanvasImage
                  src={parashariImg}
                  alt="Maharishi Parashara and Vedic Astrology Zodiac Wheel"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Vertical Separator Line matching Journals */}
            <div
              className={`hidden lg:block w-px h-auto self-stretch mx-2 xl:mx-4 ${
                isDarkMode ? 'bg-white' : 'bg-black'
              }`}
            />

            {/* Right Side: Tagline + Description + Single CTA Button */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center h-full pt-1 lg:pt-0 gap-4 sm:gap-6 lg:gap-0">
              <div
                className={`text-xs sm:text-sm md:text-base lg:text-base xl:text-lg lg:mb-8 text-justify leading-relaxed font-mulish font-normal px-2 sm:px-4 max-w-md lg:max-w-none mx-auto space-y-3 sm:space-y-4 ${
                  isDarkMode ? 'text-gray-300 lg:text-[whitesmoke]' : 'text-[#17202A]/90 lg:text-[#17202A]'
                }`}
              >
                <p
                  className={`font-bold text-center lg:text-left text-sm sm:text-base lg:text-lg xl:text-xl ${
                    isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                  }`}
                >
                  Learn Authentic Astrology, from Basics to Mastery.
                </p>
                <p>
                  <span className="brand-text">Astrofied</span> Academy is built for sincere learners who want to understand Jyotish beyond guesswork. Through structured live sessions on Vedic Parashari, KP System, Nadi, and Nakshatra principles, we teach you how to read real birth charts, decode Dasha timelines, and interpret planetary yogas with clarity, discipline, and confidence.
                </p>
              </div>

              <div className="flex w-full justify-center">
                <button
                  type="button"
                  onClick={handleEnrollClick}
                  className={`w-auto min-w-[200px] sm:min-w-[240px] py-2.5 sm:py-3.5 px-6 sm:px-8 text-sm sm:text-base lg:text-xl font-normal rounded-xl lg:rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md font-['Nunito'] text-center cursor-pointer ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-[#f0fe4f] hover:text-black shadow-white/10 hover:shadow-gold/20'
                      : 'bg-gradient-to-r from-black to-red-600 text-white shadow-none hover:opacity-90'
                  }`}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
