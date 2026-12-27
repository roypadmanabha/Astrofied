import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { House, LogOut, Search, X, AlertCircle, Play, Pause, ChevronsLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { createClient } from '@supabase/supabase-js';
import journalsCollage from '../assets/journal-hero-new.webp';
import journalBg from '../assets/journal-bg.webp';
import logo from '../assets/logo.webp';
import Footer from './Footer';
import journalsPromoVideo from '../assets/astrofied_journals_promo.mp4';

import houseSeriesImg from '../assets/journals/house-series.webp';
import venusHousesImg from '../assets/journals/venus-houses.webp';
import planetSeriesImg from '../assets/journals/planet-series.webp';
import signSeriesImg from '../assets/journals/sign-series.webp';
import malMaasImg from '../assets/journals/mal-maas.webp';
import jupiterCancerImg from '../assets/journals/jupiter-cancer.webp';
import jupiterHousesImg from '../assets/journals/jupiter-houses.webp';
import saturnImg from '../assets/journals/saturn-revati.webp';
import saturnHousesImg from '../assets/journals/saturn-houses.webp';
import mahadashaImg from '../assets/journals/mahadasha.webp';
import rahuImg from '../assets/journals/rahu.webp';
import ketuImg from '../assets/journals/ketu.webp';
import defaultCoverImg from '../assets/journals/default-cover.webp';
import mercuryHousesImg from '../assets/journals/mercury_in_houses_cover.webp';
import marsHouseImg from '../assets/journals/mars_in_houses.webp';
import sunHouseImg from '../assets/journals/sun_in_houses.webp';
import moonHouseImg from '../assets/journals/moon_in_houses.webp';
import ProtectedCanvasImage from './ProtectedCanvasImage';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tbavyzcyjkkxnhctkiwo.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRiYXZ5emN5amtreG5oY3RraXdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNjg5ODgsImV4cCI6MjA5MzY0NDk4OH0.a0cMgX9qDRzOKujWkVpzau0b-frV6tPCZeyvAYJ9hbc';

let supabase;
try {
  if (supabaseUrl && supabaseAnonKey) {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } else {
    console.warn("Supabase credentials missing. Please check your .env file and restart the Vite server.");
  }
} catch (error) {
  console.error("Supabase initialization error:", error);
}

const PowerIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0" stroke="#000000" />
    <line x1="12" y1="2" x2="12" y2="12" stroke="#FF0000" />
  </svg>
);

const getJournalImage = (title, defaultUrl) => {
  if (!title) return defaultUrl || defaultCoverImg;
  const t = title.toLowerCase().trim();
  if (t === 'rahu in houses' || t === 'rahu') return rahuImg;
  if (t === 'ketu in houses' || t === 'ketu') return ketuImg;
  if (t === 'saturn in houses') return saturnHousesImg;
  if (t === 'saturn in revati' || t === 'saturn') return saturnImg;
  if (t === 'jupiter in cancer' || t === 'jupiter transits to cancer' || t === 'jupiter transit to cancer') return jupiterCancerImg;
  if (t === 'jupiter in houses' || t === 'jupiter in all houses') return jupiterHousesImg;
  if (t === 'venus in houses' || t === 'venus in all houses') return venusHousesImg;
  if (t === 'the house series' || t === 'house series') return houseSeriesImg;
  if (t === 'mahadasha' || t === 'mahadasha series' || t === 'mahadasha born in') return mahadashaImg;
  if (t === 'mal maas' || t === 'malmaas' || t === 'mal-maas') return malMaasImg;
  if (t === 'planet series' || t === 'the planet series') return planetSeriesImg;
  if (t === 'sign series' || t === 'the sign series') return signSeriesImg;
  if (t === 'mercury in houses' || t === 'mercury in all houses') return mercuryHousesImg;
  if (t === 'mars in houses' || t === 'mars in all houses') return marsHouseImg;
  if (t === 'sun in houses' || t === 'sun in all houses') return sunHouseImg;
  if (t === 'moon in houses' || t === 'moon in all houses') return moonHouseImg;
  return defaultUrl || defaultCoverImg;
};

const HighlightText = ({ text, highlight }) => {
  if (!highlight || !highlight.trim()) return <>{text}</>;
  const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <span key={i} className="bg-[#ffd700]/40 text-[#A30000] px-1 rounded font-bold">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

const JournalCard = ({ journal, isLast, isDarkMode, handleDownload, searchQuery }) => {
  return (
    <div className="flex flex-col gap-6 md:gap-20">
      {/* Card */}
      <div className="flex flex-row items-stretch gap-3 sm:gap-6 md:gap-12">
        {/* Left Side: Title & Image */}
        <div className="w-[45%] flex flex-col items-center justify-center">
          <h2 className="text-[14px] sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#A30000] mb-2 sm:mb-4 md:mb-8 text-center leading-tight" style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 700 }}>
            <HighlightText text={journal.title} highlight={searchQuery} />
          </h2>
          <div
            className="w-full rounded-md sm:rounded-lg md:rounded-xl overflow-hidden shadow-lg md:shadow-xl border md:border-[1.5px] border-[#f0fe4f] bg-white"
            style={{ maxWidth: '923px', aspectRatio: '923/1024' }}
          >
            <ProtectedCanvasImage
              src={getJournalImage(journal.title, journal.image_url) || defaultCoverImg}
              fallbackSrc={defaultCoverImg}
              alt={journal.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Divider line (Always visible) */}
        <div className={`w-px self-stretch ${isDarkMode ? 'bg-white/30' : 'bg-black/30'}`}></div>

        {/* Right Side: Description & Button */}
        <div className="w-[55%] flex flex-col justify-center h-full py-1 md:py-2">

          <p className="text-[9px] sm:text-xs md:text-base leading-[1.6] sm:leading-relaxed md:leading-relaxed text-justify mb-3 sm:mb-6 md:mb-8 whitespace-pre-wrap font-mulish font-medium md:font-normal">
            <HighlightText text={journal.description} highlight={searchQuery} />
          </p>

          <div className="flex justify-center md:justify-center mt-auto md:mt-0">
            <button
              onClick={() => handleDownload(journal.file_name)}
              className={`font-bold py-1.5 px-2 sm:py-2.5 sm:px-6 md:py-3.5 md:px-8 rounded sm:rounded-md md:rounded-lg shadow-md md:shadow-lg transition-all hover:scale-105 active:scale-95 text-[9px] sm:text-sm md:text-base w-full lg:w-auto min-w-0 md:min-w-[200px]
                ${isDarkMode
                  ? 'bg-[#A30000] hover:bg-white hover:text-[#A30000] text-white'
                  : 'bg-[#a30000] text-white border border-transparent hover:bg-white hover:text-[#a30000] hover:border-[#a30000]'
                }`}
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Diamond Separator between items */}
      {!isLast && (
        <div className="flex justify-center items-center gap-2 md:gap-3 opacity-80 mt-4 md:mt-8">
          <div className={`w-16 md:w-40 h-px ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#ffd700]'}`}></div>
          <div className={`w-1.5 h-1.5 md:w-2.5 md:h-2.5 rotate-45 ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#ffd700]'}`}></div>
          <div className={`w-16 md:w-40 h-px ${isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#ffd700]'}`}></div>
        </div>
      )}
    </div>
  );
};

const JournalsPromo = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="w-full max-w-xl md:max-w-2xl mx-auto mb-12 px-4">
      <div
        className="relative w-full aspect-video rounded-[20px] overflow-hidden border border-[#A30000] shadow-lg bg-black cursor-pointer group"
        onContextMenu={(e) => e.preventDefault()}
        onClick={togglePlay}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <video
          ref={videoRef}
          src={journalsPromoVideo}
          className="w-full h-full object-cover block pointer-events-none rounded-[20px]"
          playsInline
          preload="metadata"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          onEnded={handleEnded}
        />

        {/* Play Button Overlay (when paused) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-colors">
            <div className="bg-[#A30000] text-white p-3 md:p-4 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 flex items-center justify-center">
              <Play className="w-6 h-6 md:w-8 md:h-8 fill-current ml-0.5 md:ml-1" />
            </div>
          </div>
        )}

        {/* Pause Button Overlay (on hover when playing) */}
        {isPlaying && isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors">
            <div className="bg-[#A30000] text-white p-3 md:p-4 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 flex items-center justify-center">
              <Pause className="w-6 h-6 md:w-8 md:h-8 fill-current" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AstrofiedJournals = () => {
  const { isDarkMode } = useTheme();

  // Auth & DB State
  const [user, setUser] = useState(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showHomeModal, setShowHomeModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showRightClickPopup, setShowRightClickPopup] = useState(false);
  const toastTimeoutRef = useRef(null);

  const filteredJournals = journals.filter(journal =>
    journal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    journal.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleContextMenu = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;

      if (window.innerWidth > 1024) {
        e.preventDefault();
        e.stopPropagation();
        if (toastTimeoutRef.current) {
          clearTimeout(toastTimeoutRef.current);
        }
        setShowRightClickPopup(true);
        toastTimeoutRef.current = setTimeout(() => {
          setShowRightClickPopup(false);
        }, 2200);
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (user) {
      document.body.classList.add('dashboard-active');
      const style = document.createElement('style');
      style.id = 'astrofied-journals-lock';
      style.innerHTML = `
        body.dashboard-active #root > div > *:not(.astrofied-journals-container):not(.legal-modal-container):not(.whatsapp-btn-container) {
          display: none !important;
        }
      `;
      document.head.appendChild(style);
      if (window.lenis) {
        window.lenis.start();
        // Force lenis to recalculate document height immediately after layout shift
        setTimeout(() => window.lenis.resize(), 50);
      }
    }

    return () => {
      document.body.classList.remove('dashboard-active');
      const styleEl = document.getElementById('astrofied-journals-lock');
      if (styleEl) styleEl.remove();
    };
  }, [user]);

  const fetchJournals = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('journals')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setJournals(data);
    }
  };

  useEffect(() => {
    if (!supabase) {
      const raf = requestAnimationFrame(() => setLoading(false));
      return () => cancelAnimationFrame(raf);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchJournals();
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchJournals();
    });

    return () => subscription.unsubscribe();
  }, []);

  // 5 Minute Strict Auto-Logout Timer
  useEffect(() => {
    let timeoutId;
    if (user) {
      timeoutId = setTimeout(async () => {
        if (supabase) {
          await supabase.auth.signOut();
          setSessionExpired(true);
        }
      }, 300000); // 5 minutes sharp
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [user]);

  const handleLogin = async () => {
    if (!supabase) {
      alert("This section is currently being built and refined. We will notify you once it's officially launched!");
      return;
    }
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + window.location.pathname,
        queryParams: {
          prompt: 'select_account consent'
        }
      }
    });
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleDownload = async (fileName) => {
    if (!fileName || !supabase) return;
    const { data } = supabase.storage.from('journal_pdfs').getPublicUrl(fileName);
    if (data?.publicUrl) {
      window.open(data.publicUrl, '_blank');
    }
  };

  const handleQuit = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setShowHomeModal(false);
    window.location.reload();
  };

  const titleContent = (
    <span className="whitespace-nowrap inline-flex items-center justify-center gap-3">
      <span className={`bg-clip-text text-transparent bg-gradient-to-r ${isDarkMode ? 'from-red-600 to-yellow-500' : 'from-black to-[#FF0000]'}`} style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 650, letterSpacing: '-0.03em' }}>
        Astrofied
      </span>
      <span className={`bg-clip-text text-transparent ${isDarkMode ? 'bg-gradient-to-r from-yellow-500 to-[#f0fe4f]' : 'bg-[#FF0000]'}`} style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 650, letterSpacing: '-0.03em' }}>
        Journals
      </span>
    </span>
  );

  const textContent = "Astrofied Journals has made astrology simpler and more accessible by providing FREE astrological articles, updates, journals, and insights that can be read or downloaded in just one click. Our goal is to spread awareness of authentic and practical astrology in society by making reliable knowledge easy to understand and available to everyone. Through simplified explanations and valuable resources, Astrofied helps people learn astrology with clarity, convenience, and confidence.";

  // --- LOGGED IN STATE: Dashboard UI ---
  if (user) {
    return (
      <div className={`astrofied-journals-container font-['Nunito'] min-h-screen w-full ${isDarkMode ? 'bg-transparent text-white' : 'bg-white text-black'}`}>
        {/* Top Nav */}
        <header className={`fixed top-0 left-0 w-full z-50 px-3 min-[360px]:px-4 sm:px-6 md:px-12 py-3 sm:py-4 flex justify-between items-center ${isDarkMode ? 'bg-[#1a1a1a]/70' : 'bg-[#F4F1E1]/70'} backdrop-blur-lg border-b shadow-sm ${isDarkMode ? 'border-white/10 shadow-black/20' : 'border-black/10 shadow-black/5'} transition-all duration-300`}>
          <div className="flex items-center">
            <ProtectedCanvasImage src={logo} alt="Astrofied Logo" className="h-5 sm:h-6 md:h-8 mr-1 sm:mr-1.5 md:mr-4 object-contain" />
            <h2 className={`text-sm min-[360px]:text-base sm:text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${isDarkMode ? 'from-white to-[#E50000]' : 'from-black to-[#FF0000]'}`} style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 700 }}>
              Astrofied Journals
            </h2>
          </div>
          <div className="flex gap-2.5 sm:gap-4 md:gap-6 font-semibold items-center">
            <button onClick={() => setShowHomeModal(true)} className="hover:opacity-70 transition-opacity flex items-center" aria-label="Home">
              <span className="hidden md:inline">Home</span>
              <ChevronsLeft className="md:hidden w-4 h-4 text-[#FF0000]" style={{ strokeWidth: 3 }} />
            </button>
            <button onClick={handleLogout} className="text-[#A30000] hover:opacity-70 transition-opacity flex items-center" aria-label="Logout">
              <span className="hidden md:inline">Logout</span>
              <PowerIcon className="md:hidden w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Right Click Protection Popup */}
        <AnimatePresence>
          {showRightClickPopup && (
            <div className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none select-none">
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 bg-[#8B0000]/95 dark:bg-[#7A0000]/95 backdrop-blur-md text-white rounded-full font-mulish shadow-xl shadow-black/30 border border-white/20 whitespace-nowrap"
              >
                <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ffd700] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold tracking-wide font-mulish">
                  Not allowed. Content protection enabled.
                </span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Home Modal */}
        <AnimatePresence>
          {showHomeModal && (
            <motion.div
              key="home-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-md px-4 sm:px-6"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`w-[90%] max-w-[340px] sm:max-w-[380px] md:max-w-[420px] p-6 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[32px] shadow-2xl text-center border transition-all duration-300 ${isDarkMode
                  ? 'bg-gradient-to-b from-[#1c1c1c] to-[#121212] text-white border-white/10'
                  : 'bg-white text-black border-black/5'
                  }`}
              >
                <div className={`mx-auto mb-5 w-12 h-12 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-[#FF0000]/10 text-[#FF0000]' : 'bg-[#A30000]/10 text-[#A30000]'}`}>
                  <LogOut className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 font-['Nunito'] tracking-tight">Are you sure you want to quit?</h3>
                <p className={`text-xs sm:text-sm mb-6 sm:mb-8 font-mulish leading-relaxed ${isDarkMode ? 'text-white/60' : 'text-black/60'}`}>
                  You will be logged out of your current session and redirected back to the main page.
                </p>
                <div className="flex justify-center gap-3 sm:gap-4">
                  <button
                    onClick={handleQuit}
                    className="flex-1 py-3 sm:py-3.5 bg-[#A30000] hover:bg-red-700 text-white rounded-xl sm:rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg shadow-[#A30000]/10"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setShowHomeModal(false)}
                    className={`flex-1 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base border ${isDarkMode
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                      : 'bg-black/5 hover:bg-black/10 border-black/5 text-black'
                      }`}
                  >
                    No
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 md:px-8 pt-28 pb-8 md:pt-36 md:pb-12">
          {/* Intro Text */}
          <div className="mb-16 max-w-3xl mx-auto">
            <p className="text-justify text-sm md:text-base leading-relaxed mb-4">
              Welcome to <span className="brand-text">Astrofied</span> Journals! Explore our articles, posts, and in-depth analyses on various topics of astrology. Feel free to download, share, and gain a deeper understanding of astrological concepts. Don't hesitate to contact us if you have any questions or queries.
            </p>
            <p className="text-justify text-[10px] md:text-xs leading-relaxed font-mulish font-normal text-[#3d0000] opacity-60">
              <b>Note:</b> All content within <span className="brand-text">Astrofied</span> Journals is provided strictly for personal reading and educational purposes. Unauthorised reproduction, distribution, resale, or commercial use of these materials is strictly prohibited under Indian Copyright Act. <span className="brand-text">Astrofied</span> reserves all intellectual property rights, and any infringement will be subject to strict legal action.
            </p>
          </div>

          <JournalsPromo />

          {/* Search Bar */}
          <div className="mb-12 flex flex-col items-center w-full px-4">
            <div className="relative w-full max-w-lg">
              <input
                type="text"
                placeholder="Search journals by topic or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full py-2 md:py-3 px-5 md:px-6 pr-16 md:pr-20 rounded-[28px] border-[1.5px] md:border-2 outline-none transition-all text-sm md:text-base font-mulish shadow-none
                  ${isDarkMode
                    ? 'bg-[#1a1a1a] border-[#f0fe4f]/50 text-white placeholder-white/50 focus:border-[#f0fe4f]'
                    : 'bg-white border-[#A30000]/50 text-black placeholder-black/50 focus:border-[#A30000]'
                  }`}
              />
              <div className={`absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-3 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'}`}>
                {searchQuery && (
                  <>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="hover:opacity-60 transition-opacity flex items-center justify-center"
                      aria-label="Clear search"
                    >
                      <X size={18} className="md:w-5 md:h-5" />
                    </button>
                    <div className={`w-px h-4 md:h-5 ${isDarkMode ? 'bg-[#f0fe4f]/50' : 'bg-[#A30000]/50'}`}></div>
                  </>
                )}
                <Search size={18} className="md:w-5 md:h-5" />
              </div>
            </div>

            {/* Matches count indicator */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className={`text-sm font-mulish font-bold overflow-hidden ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'}`}
                >
                  {filteredJournals.length} {filteredJournals.length === 1 ? 'match' : 'matches'} found
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Journals List */}
          <div className="flex flex-col gap-12 md:gap-20">
            {loading ? (
              <div className="text-center py-20 text-lg animate-pulse">Loading journals...</div>
            ) : filteredJournals.length === 0 ? (
              <div className="text-center py-20 opacity-80 font-mulish text-base md:text-lg">
                No results found for "{searchQuery}"
              </div>
            ) : (
              filteredJournals.map((journal, idx) => (
                <JournalCard
                  key={journal.id || idx}
                  journal={journal}
                  idx={idx}
                  isLast={idx === filteredJournals.length - 1}
                  isDarkMode={isDarkMode}
                  handleDownload={handleDownload}
                  searchQuery={searchQuery}
                />
              ))
            )}
          </div>
        </main>
        <Footer forceLightMode={true} isJournalsPage={true} onOpenLegal={(type) => window.dispatchEvent(new CustomEvent('openLegalModal', { detail: type }))} />
      </div>
    );
  }

  // --- LOGGED OUT STATE: Original Landing Section ---
  return (
    <>
      {/* Session Expired Modal */}
      <AnimatePresence>
        {sessionExpired && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-sm p-6 md:p-8 rounded-2xl shadow-2xl text-center ${isDarkMode ? 'bg-[#1a1a1a] text-white border border-white/10' : 'bg-white text-black'}`}
            >
              <h3 className="text-xl md:text-2xl font-bold mb-4 font-['Nunito']">Session Expired</h3>
              <p className="mb-8 font-mulish opacity-90 text-sm md:text-base leading-relaxed">
                For security reasons, your session has expired after 5 minutes. Please log in again to continue reading.
              </p>
              <button
                onClick={() => setSessionExpired(false)}
                className={`w-full py-3 rounded-xl font-bold transition-colors font-['Nunito'] ${isDarkMode ? 'bg-[#f0fe4f] text-black hover:bg-[#d8e640]' : 'bg-[#A30000] text-white hover:bg-white hover:text-[#A30000]'}`}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="journals" className={`py-8 sm:py-14 md:py-20 relative flex justify-center items-center overflow-hidden px-3.5 sm:px-6 ${isDarkMode ? 'bg-transparent' : 'bg-white'}`}>
        {/* Decorative Background Orbs for Glassmorphism (Hidden in Light Mode) */}
        <div className="hidden absolute top-0 left-1/4 w-72 h-72 rounded-full mix-blend-screen filter blur-[120px] opacity-20 bg-[#9d00ff]"></div>
        <div className="hidden absolute bottom-0 right-1/4 w-96 h-96 rounded-full mix-blend-screen filter blur-[140px] opacity-15 bg-[#FFD700]"></div>

        <div className="container mx-auto max-w-[1200px] flex justify-center relative z-10">
          <motion.div
            className={`relative overflow-hidden flex flex-col lg:flex-row w-full gap-5 sm:gap-8 lg:gap-12 items-center lg:items-stretch p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-[30px] ${isDarkMode ? 'bg-transparent border border-white/20 shadow-none' : 'bg-[#f5f5dd] border-none shadow-none'}`}
            style={{
              backgroundColor: isDarkMode ? 'transparent' : '#f5f5dd'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Sketch Background Layer (Simulated Chroma Key via Mix-Blend) */}
            <div
              className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500
              ${isDarkMode ? 'hidden' : 'mix-blend-multiply opacity-20'}
            `}
              style={{
                backgroundImage: `url(${journalBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />

            {/* Wrapper to keep content above the absolute background */}
            <div className="relative z-10 w-full flex flex-col lg:flex-row items-center lg:items-stretch gap-4 sm:gap-8 lg:gap-8 xl:gap-12">

              {/* Mobile Only: Title */}
              <div className="w-full flex flex-col items-center lg:hidden mb-1 px-1 sm:px-4">
                <h2 className="text-2xl sm:text-3xl md:text-5xl nunito-custom text-center w-full overflow-hidden text-ellipsis leading-tight" style={{ fontFamily: '"Nunito", sans-serif' }}>
                  {typeof titleContent === "string" ? titleContent.split(/(Astrofied)/g).map((p, i) => p === "Astrofied" ? <span key={i} className="brand-text">Astrofied</span> : p) : titleContent}
                </h2>
              </div>

              {/* Left Side - Image (and Desktop Title) */}
              <div className="w-full lg:w-1/2 flex flex-col items-center justify-center h-full my-auto">
                {/* Desktop Only Title */}
                <h2 className="hidden lg:block lg:text-[32px] xl:text-[45px] nunito-custom mb-4 sm:mb-6 text-center w-[90%] leading-tight tracking-tight" style={{ fontFamily: '"Nunito", sans-serif' }}>
                  {typeof titleContent === "string" ? titleContent.split(/(Astrofied)/g).map((p, i) => p === "Astrofied" ? <span key={i} className="brand-text">Astrofied</span> : p) : titleContent}
                </h2>

                <div className="w-[60%] sm:w-[50%] lg:w-[85%] max-w-[210px] sm:max-w-[260px] lg:max-w-[380px] xl:max-w-[440px] rounded-2xl lg:rounded-[28px] overflow-hidden shadow-xl sm:shadow-2xl bg-transparent border-[1.5px] border-[#f0fe4f]">
                  <ProtectedCanvasImage
                    src={journalsCollage}
                    alt="Astrofied Journals Collage"
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Vertical Separator Line (Hidden on mobile) */}
              <div className={`hidden lg:block w-px h-auto self-stretch mx-2 xl:mx-4 ${isDarkMode ? 'bg-white' : 'bg-black'}`}></div>

              {/* Right Side - Text and Button */}
              <div className="w-full lg:w-1/2 flex flex-col items-center justify-center h-full pt-1 lg:pt-0 gap-4 sm:gap-6 lg:gap-0">
                {/* Text (Mobile and Desktop) */}
                <p className={`text-xs sm:text-sm md:text-base lg:text-base xl:text-lg lg:mb-8 text-justify leading-relaxed font-mulish font-normal px-2 sm:px-4 max-w-md lg:max-w-none mx-auto ${isDarkMode ? 'text-gray-300 lg:text-[whitesmoke]' : 'text-[#17202A]/90 lg:text-[#17202A]'}`}>
                  {typeof textContent === "string" ? textContent.split(/(Astrofied)/g).map((p, i) => p === "Astrofied" ? <span key={i} className="brand-text">Astrofied</span> : p) : textContent}
                </p>

                {/* Buttons (Single button now) */}
                <div className="flex w-full justify-center">
                  <button
                    onClick={handleLogin}
                    className={`w-auto min-w-[200px] sm:min-w-[240px] py-2.5 sm:py-3.5 px-6 sm:px-8 text-sm sm:text-base lg:text-xl font-normal rounded-xl lg:rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md font-['Nunito'] journals-explore-btn cursor-pointer
                  ${isDarkMode
                        ? 'bg-white text-black hover:bg-[#f0fe4f] hover:text-black shadow-white/10 hover:shadow-gold/20'
                        : 'bg-[#a30000] text-white border border-transparent shadow-none hover:bg-white hover:text-[#a30000] hover:border-[#a30000]'
                      }
                `}
                  >
                    Sign In to Explore
                  </button>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AstrofiedJournals;
