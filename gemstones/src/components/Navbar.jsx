import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, ChevronsLeft, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/logo.webp';
import gemstoneIcon from '../assets/gemstone-icon.webp';
import ProtectedCanvasImage from './ProtectedCanvasImage';

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme();

  const handleHomeClick = () => {
    const isLocal = typeof window !== 'undefined' && 
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    const destination = isLocal
      ? 'http://localhost:5174'
      : typeof window !== 'undefined' && window.location.pathname.startsWith('/Astrofied')
        ? '/Astrofied/'
        : '/';
    window.location.href = destination;
  };

  return (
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
        
        {/* Wordmark matching Journals wordmark layout */}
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

      {/* Right Side Navigation Links + Theme Toggle */}
      <div className="flex gap-5 sm:gap-7 md:gap-6 font-semibold items-center font-mulish">
        <button 
          onClick={handleHomeClick}
          className={`transition-all relative group flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer font-bold ${
            isDarkMode ? 'text-white hover:text-[#f0fe4f]' : 'text-black hover:text-[#D10000]'
          }`}
          title="Home"
        >
          <ChevronsLeft
            size={16}
            className={`sm:hidden shrink-0 transition-colors ${
              isDarkMode ? 'text-white group-hover:text-[#f0fe4f]' : 'text-black group-hover:text-[#D10000]'
            }`}
            style={{ strokeWidth: 3 }}
          />
          <span className="hidden sm:inline text-xs sm:text-sm md:text-base">Home</span>
          <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full hidden sm:block ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#D10000]'}`} />
        </button>
        <button 
          onClick={() => {
            const gridSection = document.getElementById('gemstone-collection');
            if (gridSection) gridSection.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`transition-all relative group flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer font-bold ${
            isDarkMode ? 'text-white hover:text-[#f0fe4f]' : 'text-black hover:text-[#D10000]'
          }`}
          title="Collection"
        >
          <ProtectedCanvasImage src={gemstoneIcon} alt="Collection" className="sm:hidden w-4 h-4 shrink-0 object-contain group-hover:opacity-80 transition-opacity" />
          <span className="hidden sm:inline text-xs sm:text-sm md:text-base">Collection</span>
          <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full hidden sm:block ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#D10000]'}`} />
        </button>
        <button 
          onClick={() => {
            const formSection = document.getElementById('order-form');
            if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`transition-all relative group flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer font-bold ${
            isDarkMode ? 'text-white hover:text-[#f0fe4f]' : 'text-black hover:text-[#D10000]'
          }`}
          title="Order Form"
        >
          <ClipboardList
            size={16}
            className={`sm:hidden shrink-0 transition-colors ${
              isDarkMode ? 'text-white group-hover:text-[#f0fe4f]' : 'text-black group-hover:text-[#D10000]'
            }`}
          />
          <span className="hidden sm:inline text-xs sm:text-sm md:text-base">Order Form</span>
          <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full hidden sm:block ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#D10000]'}`} />
        </button>

        {/* Theme Toggle (Same as main Astrofied page) */}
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
      </div>

    </header>
  );
}
