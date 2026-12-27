import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Gem, ClipboardList, Sun, Moon, X, ChevronRight, CheckCircle2, Phone, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/logo.webp';
import ProtectedCanvasImage from './ProtectedCanvasImage';

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const handleHomeClick = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
    const isLocal = typeof window !== 'undefined' && 
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    const destination = isLocal
      ? 'http://localhost:5174'
      : typeof window !== 'undefined' && window.location.pathname.startsWith('/Astrofied')
        ? '/Astrofied/'
        : '/';
    window.location.href = destination;
  };

  const scrollToSection = (sectionId) => {
    setIsOpen(false);
    document.body.style.overflow = '';
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navItems = [
    { label: 'Home', icon: Home, onClick: handleHomeClick },
    { label: 'Collection', icon: Gem, onClick: () => scrollToSection('gemstone-collection') },
    { label: 'Order Form', icon: ClipboardList, onClick: () => scrollToSection('order-form') },
  ];

  return (
    <>
      {/* Mobile Menu Backdrop & Drawer (Matching Main Page) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm sm:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 left-0 bottom-0 w-[86%] max-w-[360px] sm:hidden z-[100] flex flex-col justify-between overflow-hidden shadow-2xl ${
                isDarkMode
                  ? 'bg-[#0E0A1A] border-r border-[#f0fe4f]/20 text-white'
                  : 'bg-[#FCFBF7] border-r border-[#A30000]/15 text-stone-900'
              }`}
            >
              {/* Decorative Glow */}
              <div className={`absolute top-0 right-0 w-56 h-56 blur-[110px] opacity-15 pointer-events-none -z-10 rounded-full ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-red-400'}`} />
              <div className={`absolute bottom-0 left-0 w-44 h-44 blur-[90px] opacity-10 pointer-events-none -z-10 rounded-full ${isDarkMode ? 'bg-purple-600' : 'bg-amber-400'}`} />

              {/* Drawer Header */}
              <div className={`p-4 flex items-center justify-between border-b shrink-0 ${
                isDarkMode ? 'border-white/10 bg-black/30' : 'border-black/5 bg-white/50'
              }`}>
                <div
                  className="flex items-center gap-2.5 cursor-pointer"
                  onClick={() => {
                    setIsOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <ProtectedCanvasImage
                    src={logo}
                    alt="Astrofied Logo"
                    className="w-9 h-9 object-contain shrink-0"
                    style={{ mixBlendMode: isDarkMode ? 'normal' : 'multiply' }}
                  />
                  <div className="flex flex-col">
                    <span className="inline-flex items-center gap-1.5 text-lg font-nunito tracking-tight leading-tight">
                      <span
                        className={`font-nunito bg-clip-text text-transparent bg-gradient-to-r ${
                          isDarkMode ? 'from-red-600 to-[#f0fe4f]' : 'from-black to-[#A30000]'
                        }`}
                        style={{
                          fontWeight: 700,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        Astrofied
                      </span>
                      <span
                        className={`font-nunito font-bold ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#FF0000]'}`}
                      >
                        Gemstones
                      </span>
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className={`text-[10px] font-semibold font-mulish tracking-tight ${
                        isDarkMode ? 'text-stone-300' : 'text-stone-600'
                      }`}>
                        Astrologically Verified
                      </span>
                      <CheckCircle2 size={12} className="text-emerald-500 fill-emerald-500/20 shrink-0" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className={`w-7 h-7 rounded-full flex items-center justify-center focus:outline-none transition-all active:scale-90 cursor-pointer ${
                    isDarkMode
                      ? 'text-stone-400 hover:text-[#f0fe4f] hover:bg-white/10'
                      : 'text-stone-500 hover:text-black hover:bg-black/5'
                  }`}
                >
                  <X size={16} strokeWidth={1.8} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
                <div className={`text-[10px] font-extrabold tracking-[0.16em] uppercase px-3 py-1 font-mulish ${
                  isDarkMode ? 'text-[#f0fe4f]/70' : 'text-[#A30000]/70'
                }`}>
                  GEMSTONE REMEDIES
                </div>
                <div className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer border-none bg-transparent text-left ${
                          isDarkMode
                            ? 'hover:bg-white/5 text-stone-200 hover:text-white'
                            : 'hover:bg-black/5 text-stone-800 hover:text-black'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${
                            isDarkMode
                              ? 'bg-[#f0fe4f]/10 text-[#f0fe4f]'
                              : 'bg-[#A30000]/10 text-[#A30000]'
                          }`}>
                            <Icon size={15} strokeWidth={2.2} />
                          </div>
                          <span className="font-mulish font-semibold text-sm tracking-wide truncate">
                            {item.label}
                          </span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 opacity-35 group-hover:opacity-80 group-hover:translate-x-0.5 transition-all" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Contact Strip */}
              <div className={`p-4 border-t shrink-0 ${
                isDarkMode ? 'border-white/10 bg-black/40' : 'border-black/5 bg-white/70'
              }`}>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="tel:+919612736566"
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors font-mulish ${
                      isDarkMode ? 'bg-white/5 hover:bg-white/10 text-stone-300' : 'bg-black/5 hover:bg-black/10 text-stone-700'
                    }`}
                  >
                    <Phone size={13} className={isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'} />
                    <span>Call Us</span>
                  </a>
                  <a
                    href="mailto:contact.astrofied@gmail.com"
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors font-mulish ${
                      isDarkMode ? 'bg-white/5 hover:bg-white/10 text-stone-300' : 'bg-black/5 hover:bg-black/10 text-stone-700'
                    }`}
                  >
                    <Mail size={13} className={isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'} />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 w-full z-50 px-4 md:px-12 py-4 flex justify-between items-center backdrop-blur-lg border-b transition-all duration-300 ${
          isDarkMode
            ? 'bg-black/60 border-[#f0fe4f]/20 shadow-2xl'
            : 'bg-[#f5f5dd]/70 shadow-sm border-black/10 shadow-black/5'
        }`}
      >
        {/* Logo and Wordmark */}
        <div 
          className="flex items-center gap-0.5 sm:gap-1 cursor-pointer" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ProtectedCanvasImage
            src={logo}
            alt="Astrofied Logo"
            className="h-5 sm:h-6 md:h-8 mr-0 object-contain select-none pointer-events-none"
            style={{ mixBlendMode: isDarkMode ? 'normal' : 'multiply' }}
          />
          
          <h1 className="text-base sm:text-xl md:text-2xl font-bold whitespace-nowrap flex items-center gap-1 md:gap-2" style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 700 }}>
            <span
              className={`bg-clip-text text-transparent bg-gradient-to-r ${
                isDarkMode ? 'from-red-600 to-[#f0fe4f]' : 'from-black to-[#FF0000]'
              }`}
              style={{ letterSpacing: '-0.03em' }}
            >
              Astrofied
            </span>
            <span
              className={isDarkMode ? 'text-[#f0fe4f]' : 'bg-clip-text text-transparent bg-[#FF0000]'}
              style={{ letterSpacing: '-0.03em' }}
            >
              Gemstones
            </span>
          </h1>
        </div>

        {/* Right Side Desktop Navigation Links + Theme Toggle + Mobile Hamburger */}
        <div className="flex gap-3 sm:gap-6 font-semibold items-center font-mulish">
          <div className="hidden sm:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`transition-all relative group flex items-center bg-transparent border-none p-0 cursor-pointer font-bold ${
                  isDarkMode ? 'text-white hover:text-[#f0fe4f]' : 'text-black hover:text-[#D10000]'
                }`}
                title={item.label}
              >
                <span className="text-sm md:text-base">{item.label}</span>
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#D10000]'}`} />
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.08, rotate: 12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle Theme"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`p-1 sm:p-1.5 transition-colors duration-300 bg-transparent border-none cursor-pointer flex items-center justify-center ${
              isDarkMode
                ? 'text-[#f0fe4f] hover:text-white'
                : 'text-[#FF0000] hover:text-black'
            }`}
          >
            {isDarkMode ? (
              <Sun className="w-[15px] h-[15px] md:w-[18px] md:h-[18px]" strokeWidth={1.8} />
            ) : (
              <Moon className="w-[15px] h-[15px] md:w-[18px] md:h-[18px]" strokeWidth={1.8} />
            )}
          </motion.button>

          {/* Mobile Hamburger Toggle (Same as Main Page) */}
          <div className="sm:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="group flex flex-col justify-center items-end w-7 h-7 gap-[5px] focus:outline-none transition-all duration-300 cursor-pointer bg-transparent border-none p-0"
              aria-label="Toggle Navigation Menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 3.5, width: 22 } : { rotate: 0, y: 0, width: 22 }}
                transition={{ duration: 0.25 }}
                className={`h-[2px] rounded-full origin-center ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-black'}`}
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -3.5, width: 22 } : { rotate: 0, y: 0, width: 14 }}
                transition={{ duration: 0.25 }}
                className={`h-[2px] rounded-full origin-center transition-all duration-300 group-hover:!w-[22px] ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-black'}`}
              />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
