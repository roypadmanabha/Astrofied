import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import wish2027Img from '../assets/wish-2027.webp';

// Active from 31 Dec 2026 through 1 Jan 2027 11:59:59 PM IST (+05:30)
const WISH_START_MS = Date.parse('2026-12-31T00:00:00+05:30');
const WISH_END_MS = Date.parse('2027-01-01T23:59:59.999+05:30');
const POPUP_DURATION_MS = 7000;
const POPUP_DURATION_SEC = POPUP_DURATION_MS / 1000;

const RING_RADIUS = 17;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

// Tracks once per fresh page/link load so SPA route switches don't re-trigger it
let hasTriggeredOnPageLoad = false;

export function isNewYearWishActive(nowMs = Date.now()) {
  return nowMs >= WISH_START_MS && nowMs <= WISH_END_MS;
}

const NewYearWishPopup = ({ canShow = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!canShow || hasTriggeredOnPageLoad) return;
    if (!isNewYearWishActive()) return;

    hasTriggeredOnPageLoad = true;
    setIsOpen(true);
  }, [canShow]);

  useEffect(() => {
    if (isOpen && imgRef.current?.complete) {
      setIsImageLoaded(true);
    }
  }, [isOpen]);

  // Auto-dismiss after 7 seconds once visible & loaded
  useEffect(() => {
    if (!isOpen || !isImageLoaded) return;

    const timerId = window.setTimeout(() => {
      setIsOpen(false);
    }, POPUP_DURATION_MS);

    return () => window.clearTimeout(timerId);
  }, [isOpen, isImageLoaded]);

  // Lock background scroll & support Escape to close
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (window.lenis) window.lenis.stop();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow || '';
      document.documentElement.style.overflow = prevHtmlOverflow || '';
      if (window.lenis) window.lenis.start();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="new-year-wish-2027"
          data-lenis-prevent="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsOpen(false)}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-5 sm:p-8 bg-black/75 backdrop-blur-md touch-none overscroll-none select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Happy New Year 2027 Greeting"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[min(86vw,calc(80dvh*0.75),480px)] sm:w-[min(82vw,calc(84dvh*0.75),500px)] aspect-[3/4] rounded-2xl sm:rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/25 bg-[#fff8dc]"
          >
            {/* 7-second visual progress ring (no numeric timer) */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close greeting"
              className="absolute -top-3.5 -right-3.5 sm:-top-4 sm:-right-4 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/80 hover:bg-[#A30000] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.22)"
                  strokeWidth="2.5"
                />
                {isImageLoaded && (
                  <motion.circle
                    cx="20"
                    cy="20"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#f0fe4f"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                    transition={{ duration: POPUP_DURATION_SEC, ease: 'linear' }}
                  />
                )}
              </svg>
              <X className="w-4 h-4 sm:w-[18px] sm:h-[18px] relative z-10" strokeWidth={2.5} />
            </button>

            {/* Full responsive crisp greeting image */}
            <div className="w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden">
              <img
                ref={imgRef}
                src={wish2027Img}
                alt="Happy New Year 2027 — Astrofied"
                loading="eager"
                decoding="sync"
                draggable={false}
                onLoad={() => setIsImageLoaded(true)}
                onError={() => setIsImageLoaded(true)}
                className="w-full h-full object-contain block"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewYearWishPopup;
