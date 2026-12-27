import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { getWhatsAppLink } from '../lib/constants';
import overallHoroscopeImg from '../../Overall Horoscope Analysis.png';
import matchmakingImg from '../../Matchmaking.png';
import sadesatiImg from '../../Sadesati.png';
import kundaliGenImg from '../../Kundali Generation.png';
import ProtectedCanvasImage from './ProtectedCanvasImage';

const Pricing = () => {
  const { isDarkMode } = useTheme();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const pricingData = [
    {
      id: 1,
      title: "Overall Horoscope Analysis",
      prices: [
        { label: "Online", amount: "750" },
        { label: "Offline", amount: "850" }
      ],
      image: overallHoroscopeImg,
      imageClassName: 'object-[50%_18%]',
      description: "A comprehensive analysis of your birth chart covering key areas of life, planetary strengths, Dasha timelines, and actionable astrological guidance.",
      coveredTitle: "What's Covered",
      coveredColumnsClass: "grid-cols-2",
      covered: [
        "Career",
        "Finance",
        "Relationship",
        "Marriage",
        "Health",
        "Legal Disputes",
        "Loans & Debts",
        "Progeny",
        "Education",
        "House & Properties",
        "Foreign Settlement",
        "Dasha Analysis"
      ],
      tag: "FEATURED",
      color: "from-[#3B82F6]/20 via-transparent to-[#8B5CF6]/20",
      glow: "group-hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]",
      accent: "#3B82F6"
    },
    {
      id: 2,
      title: "Horoscope Matching",
      prices: [
        { label: "Online", amount: "1500" },
        { label: "Offline", amount: "1500" }
      ],
      image: matchmakingImg,
      description: "In-depth pre-marital compatibility evaluation combining Ashtakoota matching with detailed divisional, KP, and planetary strength analysis for a harmonious union.",
      coveredTitle: "What's Covered",
      coveredColumnsClass: "grid-cols-2",
      covered: [
        "7th House & 7th Lord Analysis",
        "Transits & Dharapada",
        "D1 & D9 Analysis in detail",
        "Venus & Jupiter Strength",
        "Upapada Lagna (UL), KP Analysis",
        "Moon & Mars Compatibility",
        "Karakamsha Analysis",
        "Astakoota guna milan",
        "Janam Nakshatra Analysis",
        "Dasha Analysis & Tithi Prabesh"
      ],
      tag: "EXCLUSIVE",
      color: "from-[#f0fe4f]/20 via-transparent to-[#F59E0B]/20",
      glow: "group-hover:shadow-[0_0_50px_rgba(240,254,79,0.2)]",
      accent: "#f0fe4f"
    },
    {
      id: 3,
      title: "Kundali Making",
      prices: [
        { label: "Offline", amount: "3000" }
      ],
      image: kundaliGenImg,
      description: "Traditional handwritten Janam Kundali preparation featuring detailed Vedic, KP, Jaimini, and Ashtakvarga calculations with personalised remedial guidance.",
      coveredTitle: "What's Covered",
      independentTwoColumns: true,
      covered: [
        "Handwritten Birth Chart Making",
        "D1 and D9 chart",
        "Janam Rashi Nirnay",
        "Grahsthiti Nirnay (Vedic)",
        "Pataki Chakra",
        "Shannadi Chakra",
        "Navtara Chakra",
        "Saptasalaka Paath",
        "Nakshatra Vichar (KP)",
        "Jaimini Chara Karakas",
        "Ashtakvarga & Lagna Nirnay",
        "Ashtottari & Vimshottari Mahadasha",
        "Overall Conclusion",
        "Personalised Remedial Guidelines"
      ],
      tag: "REPORT",
      color: "from-[#3B82F6]/20 via-transparent to-[#06B6D4]/20",
      glow: "group-hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]",
      accent: "#38BDF8"
    },
    {
      id: 4,
      title: "Sadesati Report",
      prices: [
        { label: "Online", amount: "5000" }
      ],
      image: sadesatiImg,
      description: "Detailed Shani Sadesati phase analysis, planetary impact insights, and practical remedies. Never ignore the Sadesati phase in your life or take it lightly.",
      coveredTitle: "What's Covered",
      coveredColumnsClass: "grid-cols-1",
      covered: [
        "Analysis of Saturn's transit throughout Sade Sati",
        "Analysis of other planetary transits during Sade Sati",
        "Saturn's placement in D9 chart",
        "Saturn's Nakshatra Analysis",
        "Predictions covering Finance, Health, Relationships, Career etc.",
        "Favourable & Unfavourable Periods during Sade Sati",
        "Do's & Don'ts during Sade Sati",
        "Special predictions based on your horoscope",
        "Personalised Remedial Guidelines"
      ],
      tag: "POPULAR",
      color: "from-[#3B82F6]/20 via-transparent to-[#8B5CF6]/20",
      glow: "group-hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]",
      accent: "#3B82F6"
    }
  ];

  return (
    <section id="pricing" className={`py-12 sm:py-16 md:py-18 lg:py-20 relative overflow-hidden ${isDarkMode ? 'bg-transparent' : 'bg-[#f5f5dd]'}`}>
      <div className="container mx-auto px-4 sm:px-6 max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0.8, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-6 sm:mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-5 tracking-tight">
            <span className={`transition-colors ${isDarkMode ? 'text-white' : 'text-[#A30000]'}`}>Our</span>{' '}
            <span style={{ color: isDarkMode ? '#FFFFFF' : '#000000' }}>Services</span>
          </h2>
          <p className={`text-base md:text-xl font-mulish opacity-70 ${isDarkMode ? 'text-gray-300' : 'text-black'}`}>
            High-quality astrological guidance made affordable for everyone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-8 xl:gap-12">
          {pricingData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0.8, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`pricing-card relative rounded-[24px] p-4 sm:p-5 border flex flex-col justify-between ${isDarkMode
                  ? 'shadow-2xl transition-all duration-700 bg-transparent border-[whitesmoke]'
                  : 'bg-white border-gray-200 shadow-md'
                }`}
            >
              {/* Animated Background Glow (Dark Mode Only) */}
              {isDarkMode && (
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition-opacity duration-700 -z-10 rounded-[24px]`} />
              )}

              {/* Card Decoration */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-current opacity-[0.02] rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col flex-1">
                {/* Image Container */}
                <div className={`relative aspect-[16/10] rounded-[16px] overflow-hidden mb-4 sm:mb-5 lg:mb-6 shadow-md border ${isDarkMode ? 'shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] bg-[#17202A] border-[0.5px] border-[whitesmoke]' : 'bg-[#f5f5dd] border-transparent'
                  }`}>
                  <ProtectedCanvasImage
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover select-none pointer-events-none ${item.imageClassName || ''}`}
                    style={isDarkMode ? { filter: 'brightness(0.8) contrast(1.06)' } : {}}
                  />

                  {/* #17202A Shade on All 4 Images in Dark Mode */}
                  {isDarkMode && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ backgroundColor: 'rgba(23, 32, 42, 0.42)' }}
                    />
                  )}

                  {/* Badge Overlay */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 md:top-4 md:right-4 z-10">
                    <div className="bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full shadow-md flex items-center justify-center">
                      <span className="text-[8px] sm:text-[9px] md:text-[10px] font-extrabold uppercase tracking-widest text-white leading-tight select-none">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="px-2 sm:px-4 pb-0 flex-1 flex flex-col">
                  <div className="flex flex-col flex-1 mb-4 sm:mb-5">
                    <h3 className={`pricing-card-title text-[17px] min-[360px]:text-[18px] min-[390px]:text-[19px] sm:text-2xl lg:text-[26px] xl:text-[30px] whitespace-nowrap font-mulish font-bold leading-tight ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                      }`}>
                      {item.title}
                    </h3>

                    {item.covered && (
                      <div className="mt-2.5 sm:mt-3 flex flex-col gap-3 flex-1">
                        <p
                          className={`text-xs sm:text-sm leading-relaxed font-mulish lg:min-h-[3.9rem] ${
                            isDarkMode ? 'text-gray-300' : 'text-black/80'
                          }`}
                        >
                          {item.description}
                        </p>

                        <div
                          className={`rounded-[12px] p-2.5 sm:p-3.5 border flex-1 flex flex-col ${
                            isDarkMode
                              ? 'bg-[#17202A] border-white/15'
                              : 'bg-[#f5f5dd] border-[#969000]/25'
                          }`}
                        >
                          <div
                            className={`text-[10px] sm:text-[11px] font-mulish font-bold uppercase tracking-wider mb-2 sm:mb-2.5 shrink-0 ${
                              isDarkMode ? 'text-gold' : 'text-[#A30000]'
                            }`}
                          >
                            {item.coveredTitle || "What's Covered"}
                          </div>
                          {(() => {
                            const renderPoint = (point, key) => (
                              <li
                                key={key}
                                className={`flex items-start gap-1 sm:gap-1.5 text-[9.5px] min-[390px]:text-[10.5px] sm:text-[11.5px] lg:text-[11px] xl:text-[11.5px] font-mulish leading-snug ${
                                  isDarkMode ? 'text-gray-200' : 'text-black/90'
                                }`}
                              >
                                <CheckCircle2
                                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 mt-[2px] sm:mt-[1px] ${
                                    isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                                  }`}
                                />
                                <span>{point}</span>
                              </li>
                            );

                            if (item.independentTwoColumns) {
                              const mid = Math.ceil(item.covered.length / 2);
                              return (
                                <div className="grid grid-cols-2 gap-x-2 sm:gap-x-2.5 flex-1">
                                  <ul className="flex flex-col gap-y-1.5 sm:gap-y-2 lg:justify-between">
                                    {item.covered.slice(0, mid).map((point, cIdx) => renderPoint(point, `left-${cIdx}`))}
                                  </ul>
                                  <ul className="flex flex-col gap-y-1.5 sm:gap-y-2 lg:justify-between">
                                    {item.covered.slice(mid).map((point, cIdx) => renderPoint(point, `right-${cIdx}`))}
                                  </ul>
                                </div>
                              );
                            }

                            return (
                              <ul className={`grid ${item.coveredColumnsClass || 'grid-cols-2'} gap-x-2 sm:gap-x-3 gap-y-1.5 sm:gap-y-2 flex-1 content-start lg:content-between`}>
                                {item.covered.map((point, cIdx) => renderPoint(point, cIdx))}
                              </ul>
                            );
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Price & CTA Box */}
              <div className="px-2 sm:px-4 pb-2 sm:pb-3">
                <div className={`flex flex-nowrap items-center justify-between gap-2 sm:gap-3 lg:gap-4 p-3 sm:p-4 rounded-[10px] border ${isDarkMode
                    ? 'backdrop-blur-xl bg-white/5 border-[0.5px] border-[whitesmoke] transition-colors duration-500'
                    : 'bg-[#f5f5dd] border-black/[0.05]'
                  }`}>
                  {item.prices ? (
                    <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 shrink-0">
                      {item.prices.map((p, pIdx) => (
                        <React.Fragment key={pIdx}>
                          {pIdx > 0 && (
                            <div className={`w-[1px] h-7 sm:h-9 self-center ${isDarkMode ? 'bg-[whitesmoke]/60' : 'bg-black'}`} />
                          )}
                          <div className="flex flex-col justify-center">
                            <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider leading-none mb-1 ${isDarkMode ? 'text-white' : 'text-[#A30000]'
                              }`}>
                              {p.label}
                            </span>
                            <span className={`text-base sm:text-xl xl:text-2xl font-bold leading-none ${isDarkMode ? 'text-gold' : 'text-[#A30000]'}`}>
                              ₹{p.amount}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col shrink-0">
                      <span className={`text-xl sm:text-3xl font-bold ${isDarkMode ? 'text-gold' : 'text-[#A30000]'
                        }`}>
                        ₹{item.price}
                      </span>
                    </div>
                  )}

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(getWhatsAppLink(`I want to book ${item.title}.`), '_blank')}
                    className={`shrink-0 ml-auto group/btn flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 xl:px-6 xl:py-3 rounded-[10px] font-black text-[8px] sm:text-[10px] tracking-wider uppercase shadow-2xl transition-all duration-300 ease-in-out whitespace-nowrap cursor-pointer pricing-card-btn ${isDarkMode
                        ? 'bg-white text-black hover:bg-[#f0fe4f] shadow-white/10 hover:shadow-gold/20'
                        : 'bg-[#A30000] text-white hover:bg-black shadow-[#991600]/20'
                      }`}
                  >
                    Book Now
                    {isDarkMode ? (
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    ) : (
                      <span>→</span>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
