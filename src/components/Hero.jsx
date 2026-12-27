import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import astrologer from '../assets/hero-astrologer.webp';
import zodiacBg from '../assets/zodiac-wheel.webp';
import ProtectedCanvasImage from './ProtectedCanvasImage';
import { useState, useEffect } from 'react';

export default function Hero({ onOpenConsultation, onOpenExplore }) {
    const { isDarkMode } = useTheme();

    // Disable wheel rotation on mobile (< 768px) to prevent lag/hanging
    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        const handler = (e) => setIsMobile(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, []);

    return (
        <section id="hero" className="relative xl:min-h-screen flex items-center pt-24 sm:pt-28 pb-8 md:pb-12 xl:pb-20 overflow-hidden">
            {/* Background elements */}
            <div className={`absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full blur-[150px] opacity-20 ${isDarkMode ? 'bg-gold' : 'bg-transparent'}`} />
            <div className={`absolute bottom-1/4 -right-20 w-80 h-80 rounded-full blur-[120px] opacity-20 ${isDarkMode ? 'bg-[#4b0082]' : 'bg-gold'}`} />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col xl:flex-row items-center justify-between gap-6 md:gap-8 xl:gap-8">
                    {/* Left Content */}
                    <div className="w-full xl:w-1/2 text-center xl:text-left order-1 z-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-mulish leading-[1.1] mb-6"
                            style={{ color: isDarkMode ? '#F5F5F5' : '#0A0A0A' }}
                        >
                            A Deeper Understanding <br className="hidden lg:block xl:hidden" />
                            <span className={`transition-colors ${isDarkMode ? 'text-[#f0fe4f] hover:text-[#f0fe4f]' : 'text-[#A30000]'}`}>of Your Life</span> Begins Here
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className={`text-[14px] sm:text-base md:text-lg xl:text-xl max-w-md sm:max-w-xl mx-auto xl:mx-0 mb-6 md:mb-8 xl:mb-12 opacity-80 font-mulish leading-relaxed text-center xl:text-left px-2 sm:px-0 ${isDarkMode ? 'text-gray-300' : 'text-black'
                                }`}
                        >
                            Connect with Tripura's best astrologer for clear insights, helping you perfectly align your life goals with your true destiny.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-row items-center gap-2 sm:gap-6 justify-center xl:justify-start"
                        >
                            <button
                                onClick={onOpenConsultation}
                                className={`flex-1 sm:flex-none px-3 py-3 sm:px-10 sm:py-4 rounded-[15px] font-bold text-[11px] sm:text-lg hover:scale-105 active:scale-95 cursor-pointer shadow-xl ${isDarkMode
                                    ? 'bg-white text-black hover:bg-[#f0fe4f] hover:text-black shadow-white/10 hover:shadow-gold/20 border border-transparent transition-all duration-300'
                                    : 'consultation-btn-light shadow-[#A30000]/30'
                                    }`}
                            >
                                <span>Book a Consultation</span>
                            </button>
                             <a
                                 href="/explore"
                                 onClick={(e) => {
                                     e.preventDefault();
                                     new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3').play().catch(() => {});
                                     if (onOpenExplore) {
                                         onOpenExplore();
                                     } else {
                                         window.history.pushState({}, '', '/explore');
                                         window.dispatchEvent(new PopStateEvent('popstate'));
                                         window.scrollTo({ top: 0, behavior: 'smooth' });
                                     }
                                 }}
                                 className={`flex-1 sm:flex-none px-3 py-3 sm:px-10 sm:py-4 rounded-[15px] font-bold text-[11px] sm:text-lg hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center justify-center ${isDarkMode
                                     ? 'explore-btn-dark border border-gold/40 text-gold shadow-gold/5 glass hover:bg-white hover:text-black hover:border-white transition-all duration-300'
                                     : 'explore-btn-light shadow-[#A30000]/5'
                                     }`}
                             >
                                 <span>Explore <span className="brand-text">Astrofied</span></span>
                             </a>
                        </motion.div>
                    </div>

                    {/* Right Image Segment */}
                    <div className="w-full xl:w-1/2 relative flex justify-center items-center order-2 mt-4 md:mt-6 xl:mt-0">
                        <div className="relative w-full max-w-[500px] flex flex-col items-center">
                            {/* Perfectly Circular Rotating Horoscope Wheel Behind Astrologer */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] sm:w-[120%] md:w-[130%] max-w-[620px] aspect-square flex items-center justify-center pointer-events-none select-none z-0">
                                <motion.div
                                    className="w-full h-full aspect-square pointer-events-none select-none rounded-full overflow-hidden"
                                    animate={isMobile ? { rotate: 0 } : { rotate: 360 }}
                                    transition={isMobile ? { duration: 0 } : { duration: 60, repeat: Infinity, ease: "linear" }}
                                    style={{ transformOrigin: "center center" }}
                                >
                                    <ProtectedCanvasImage
                                        src={zodiacBg}
                                        alt="Traditional Vedic astrology zodiac wheel"
                                        fetchPriority="high"
                                        loading="eager"
                                        decoding="async"
                                        className="w-full h-full aspect-square object-contain opacity-50 pointer-events-none select-none blur-[1.5px] rounded-full"
                                    />
                                </motion.div>
                            </div>

                            {/* Main Astrologer Image (Transparent) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="relative z-10 w-full select-none"
                                onContextMenu={(e) => e.preventDefault()}
                            >
                                <ProtectedCanvasImage
                                    src={astrologer}
                                    alt="Astrologer Prasanta Chakraborty"
                                    fetchPriority="high"
                                    loading="eager"
                                    decoding="sync"
                                    className="w-full h-auto object-contain select-none pointer-events-none transition-transform duration-700 hover:scale-[1.02]"
                                    style={{
                                        filter: isDarkMode
                                            ? 'drop-shadow(0 0 15px rgba(212, 175, 55, 0.5)) drop-shadow(0 0 30px rgba(212, 175, 55, 0.3))'
                                            : 'drop-shadow(0 0 15px rgba(75, 0, 130, 0.2))',
                                        maskImage: 'linear-gradient(to bottom, black 95%, transparent 100%), linear-gradient(to right, black 95%, transparent 100%)',
                                        WebkitMaskImage: 'linear-gradient(to bottom, black 95%, transparent 100%), linear-gradient(to right, black 95%, transparent 100%)'
                                    }}
                                />

                                {/* Floating Stats Badges - RESPONSIVE & REFINED FOR MOBILE */}
                                <motion.div
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className={`absolute right-2 sm:right-4 lg:right-4 xl:right-6 top-[40%] sm:top-[42%] md:top-[45%] z-20 px-2.5 py-1.5 sm:px-3.5 sm:py-2 md:px-5 md:py-3 rounded-xl sm:rounded-2xl border glass shadow-lg sm:shadow-2xl backdrop-blur-xl ${isDarkMode ? 'border-gold/20 !bg-black/80' : 'border-[#A30000]/20'
                                        }`}
                                >
                                    <div className="flex flex-col">
                                        <span className={`text-sm sm:text-base md:text-xl font-bold font-mulish leading-tight transition-colors ${isDarkMode ? 'text-[#f0fe4f] hover:text-[#f0fe4f]' : 'text-[#A30000]'}`}>5 Thousand+</span>
                                        <span className="text-[9.5px] sm:text-[11px] md:text-xs opacity-70 leading-tight">Consultations</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.7 }}
                                    className={`absolute left-1 sm:left-2 md:left-4 top-[54%] sm:top-[55%] z-20 px-2.5 py-1.5 sm:px-3.5 sm:py-2 md:px-5 md:py-3 rounded-xl sm:rounded-2xl border glass shadow-lg sm:shadow-2xl backdrop-blur-xl ${isDarkMode ? 'border-gold/20 !bg-black/80' : 'border-[#A30000]/20'
                                        }`}
                                 >
                                    <div className="flex flex-col">
                                        <span className={`text-sm sm:text-base md:text-xl font-bold font-mulish leading-tight transition-colors ${isDarkMode ? 'text-[#f0fe4f] hover:text-[#f0fe4f]' : 'text-[#A30000]'}`}>7+ Years</span>
                                        <span className="text-[9.5px] sm:text-[11px] md:text-xs opacity-70 leading-tight">of Experience</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.9 }}
                                    className={`absolute right-1 sm:-right-2 md:-right-8 lg:-right-10 xl:-right-16 bottom-[16%] sm:bottom-[18%] z-20 px-2.5 py-1.5 sm:px-3 sm:py-2 md:px-5 md:py-3 rounded-xl sm:rounded-2xl border glass shadow-lg sm:shadow-2xl backdrop-blur-xl ${isDarkMode ? 'border-gold/20 !bg-black/80' : 'border-[#A30000]/20'
                                        }`}
                                 >
                                    <div className="flex flex-col">
                                        <span className={`text-sm sm:text-base md:text-xl font-bold font-mulish leading-tight transition-colors ${isDarkMode ? 'text-[#f0fe4f] hover:text-[#f0fe4f]' : 'text-[#A30000]'}`}>100%</span>
                                        <span className="text-[9.5px] sm:text-[10px] md:text-xs opacity-70 leading-tight">Accuracy</span>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Bottom Roadmap Label - POSITIONED TO COVER THE IMAGE BOTTOM */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2 }}
                                className={`relative -mt-7 sm:-mt-10 md:-mt-12 z-30 w-full max-w-[94%] sm:max-w-none px-3.5 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl md:rounded-full border glass backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex justify-center items-center ${isDarkMode 
                                    ? 'border-gold/30 text-gold shadow-gold/20 !bg-black/80' 
                                    : 'border-[#A30000]/30 text-[#A30000] shadow-[#A30000]/20'
                                    }`}
                            >
                                <span className="text-[8.5px] sm:text-[10px] md:text-sm font-black tracking-[0.1em] sm:tracking-[0.2em] uppercase font-mulish text-center leading-tight">
                                    your roadmap to the right decisions
                                </span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
