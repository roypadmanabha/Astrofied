import React, { useEffect, useState } from 'react';
import { FESTIVAL_IDS } from '../lib/festivalTheme';
import { useActiveFestival } from './FestiveBrandLogo';

const FLIGHT_DURATION_MS = 5800;
const INTERVAL_MS = 10000;

/**
 * Diagonal live Christmas flyby featuring Santa, his sleigh packed with gifts,
 * two cheering/flying elves, and two 4-legged galloping reindeer with stardust trail.
 * Active automatically during the Christmas window (until Dec 27).
 */
export default function FestiveSantaFlyby() {
  const festival = useActiveFestival();
  const isChristmas = festival?.id === FESTIVAL_IDS.CHRISTMAS;
  const [runKey, setRunKey] = useState(0);
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    if (!isChristmas || typeof window === 'undefined') {
      setIsFlying(false);
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReducedMotion) return undefined;

    let hideTimer;
    const launchFlight = () => {
      if (document.hidden) return;
      setRunKey((k) => k + 1);
      setIsFlying(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setIsFlying(false);
      }, FLIGHT_DURATION_MS + 120);
    };

    const initialTimer = window.setTimeout(launchFlight, 1400);
    const repeatTimer = window.setInterval(launchFlight, INTERVAL_MS);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(repeatTimer);
    };
  }, [isChristmas]);

  if (!isChristmas || !isFlying || runKey === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none select-none overflow-hidden"
    >
      <style>{`
        @keyframes astroSantaDiagonalFly {
          0% {
            transform: translate3d(-115%, 60vh, 0) rotate(-9deg);
            opacity: 0;
          }
          6% {
            opacity: 1;
          }
          28% {
            transform: translate3d(20vw, 51vh, 0) rotate(-7deg);
          }
          52% {
            transform: translate3d(44vw, 43vh, 0) rotate(-9deg);
          }
          78% {
            transform: translate3d(74vw, 33vh, 0) rotate(-6deg);
          }
          94% {
            opacity: 1;
          }
          100% {
            transform: translate3d(calc(100vw + 48px), 24vh, 0) rotate(-8deg);
            opacity: 0;
          }
        }

        @keyframes astroSantaFloatBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }

        @keyframes astroGallopFrontA {
          0%, 100% { transform: rotate(18deg); }
          50% { transform: rotate(-30deg); }
        }

        @keyframes astroGallopFrontB {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(24deg); }
        }

        @keyframes astroGallopBackA {
          0%, 100% { transform: rotate(-28deg); }
          50% { transform: rotate(20deg); }
        }

        @keyframes astroGallopBackB {
          0%, 100% { transform: rotate(12deg); }
          50% { transform: rotate(-22deg); }
        }

        @keyframes astroReindeerBodyBounce {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(-3deg); }
        }

        @keyframes astroArmWave {
          0%, 100% { transform: rotate(0deg); }
          45% { transform: rotate(-28deg); }
          75% { transform: rotate(10deg); }
        }

        @keyframes astroPomSway {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(12deg); }
        }

        @keyframes astroWingmanGlide {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(4deg); }
        }

        @keyframes astroSparkleStream {
          0% { opacity: 0.95; transform: translate(0px, 0px) scale(1); }
          100% { opacity: 0; transform: translate(-24px, 10px) scale(0.3); }
        }

        .astro-santa-flight-track {
          position: absolute;
          left: 0;
          top: 0;
          will-change: transform, opacity;
          animation: astroSantaDiagonalFly ${FLIGHT_DURATION_MS}ms cubic-bezier(0.35, 0.05, 0.65, 0.95) 1 forwards;
        }

        .astro-santa-bob {
          will-change: transform;
          animation: astroSantaFloatBob 1.35s ease-in-out infinite;
        }

        .astro-leg-front-a {
          transform-origin: 0px 0px;
          animation: astroGallopFrontA 0.36s ease-in-out infinite;
        }
        .astro-leg-front-b {
          transform-origin: 0px 0px;
          animation: astroGallopFrontB 0.36s ease-in-out infinite;
        }
        .astro-leg-back-a {
          transform-origin: 0px 0px;
          animation: astroGallopBackA 0.36s ease-in-out infinite;
        }
        .astro-leg-back-b {
          transform-origin: 0px 0px;
          animation: astroGallopBackB 0.36s ease-in-out infinite;
        }

        .astro-reindeer-bounce {
          animation: astroReindeerBodyBounce 0.36s ease-in-out infinite;
        }

        .astro-reindeer-bounce-alt {
          animation: astroReindeerBodyBounce 0.36s ease-in-out -0.18s infinite;
        }

        .astro-santa-wave {
          transform-origin: 0px 0px;
          animation: astroArmWave 0.72s ease-in-out infinite;
        }

        .astro-elf-wave {
          transform-origin: 0px 0px;
          animation: astroArmWave 0.56s ease-in-out -0.2s infinite;
        }

        .astro-pom-sway {
          transform-origin: 18px 12px;
          animation: astroPomSway 0.65s ease-in-out infinite;
        }

        .astro-wingman-elf {
          animation: astroWingmanGlide 0.95s ease-in-out infinite;
        }

        .astro-sparkle-1 {
          animation: astroSparkleStream 0.85s ease-out infinite;
        }
        .astro-sparkle-2 {
          animation: astroSparkleStream 1.05s ease-out 0.3s infinite;
        }
        .astro-sparkle-3 {
          animation: astroSparkleStream 0.95s ease-out 0.55s infinite;
        }
      `}</style>

      <div key={runKey} className="astro-santa-flight-track">
        <div className="astro-santa-bob">
          <svg
            viewBox="0 0 560 185"
            className="w-[225px] min-[390px]:w-[255px] sm:w-[325px] md:w-[385px] lg:w-[440px] xl:w-[485px] h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.32)] overflow-visible"
          >
            <defs>
              <linearGradient id="santaFlySleighBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="55%" stopColor="#B91C1C" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
              <linearGradient id="santaFlyGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="santaFlyDeerFur" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#A16207" />
                <stop offset="60%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
              <radialGradient id="rudolphNoseGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="30%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* ---------------- 1. MAGICAL STARDUST & SNOW TRAIL ---------------- */}
            <g>
              <path
                d="M15 138 Q125 148 250 132"
                fill="none"
                stroke="#FDE047"
                strokeWidth="2.2"
                strokeDasharray="4 7"
                opacity="0.65"
              />
              <path
                d="M30 146 Q140 156 265 140"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="2 9"
                opacity="0.5"
              />
              <g className="astro-sparkle-1">
                <path d="M125 130 L127.5 136 L133.5 138.5 L127.5 141 L125 147 L122.5 141 L116.5 138.5 L122.5 136 Z" fill="#FEF08A" />
                <circle cx="88" cy="144" r="2.2" fill="#FFFFFF" />
              </g>
              <g className="astro-sparkle-2">
                <path d="M72 126 L74 131 L79 133 L74 135 L72 140 L70 135 L65 133 L70 131 Z" fill="#FDE047" />
                <circle cx="46" cy="138" r="2" fill="#FEF08A" />
              </g>
              <g className="astro-sparkle-3">
                <circle cx="152" cy="144" r="2.5" fill="#FDE047" />
                <circle cx="104" cy="122" r="1.8" fill="#FFFFFF" />
              </g>
            </g>

            {/* ---------------- 2. FLYING WINGMAN ELF (TRAILING BEHIND) ---------------- */}
            <g className="astro-wingman-elf" transform="translate(36, 72)">
              {/* Candy-cane hoverboard/glider */}
              <path
                d="M6 68 Q34 73 62 63 Q70 59 68 53"
                fill="none"
                stroke="#EF4444"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M8 68 Q34 73 60 64"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="5 6"
                strokeLinecap="round"
              />
              {/* Trailing red scarf */}
              <path
                d="M24 38 C10 35, 2 41, -8 37"
                fill="none"
                stroke="#DC2626"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Striped stockings & curled boots */}
              <path d="M27 52 L22 65 L28 65" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M37 52 L42 64 L48 62" fill="none" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M20 65 Q24 69 30 65" fill="#15803D" />
              <path d="M41 64 Q47 67 51 61" fill="#15803D" />
              {/* Green elf tunic + belt */}
              <path d="M24 34 L41 34 L45 53 L21 53 Z" fill="#16A34A" stroke="#14532D" strokeWidth="1" />
              <rect x="23" y="45" width="19" height="3.5" fill="#1F2937" />
              <rect x="30" y="44.2" width="5" height="5" rx="1" fill="#FBBF24" />
              {/* Cheering waving arm anchored at shoulder */}
              <g transform="translate(40, 37)">
                <g className="astro-elf-wave">
                  <path d="M0 0 L13 -12" stroke="#16A34A" strokeWidth="4.8" strokeLinecap="round" />
                  <circle cx="14" cy="-13" r="3" fill="#FDE68A" />
                </g>
              </g>
              {/* Elf head, rosy cheek, pointed green hat + bell */}
              <circle cx="33" cy="25" r="8.2" fill="#FDBA74" />
              <circle cx="36" cy="26" r="1.8" fill="#F87171" opacity="0.65" />
              <circle cx="37" cy="23.5" r="1.1" fill="#111827" />
              <path d="M24 21 L42 20 L31 5 L22 14 Z" fill="#15803D" />
              <path d="M23 20 Q33 17 43 21" fill="none" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="21" cy="14" r="2.6" fill="#FDE047" />
            </g>

            {/* ---------------- 3. SANTA'S ORNATE SLEIGH + SLEIGH ELF ---------------- */}
            <g transform="translate(128, 36)">
              {/* Golden sleigh runners */}
              <path
                d="M12 104 Q70 112 144 102 Q164 98 168 84 Q170 76 161 74"
                fill="none"
                stroke="url(#santaFlyGold)"
                strokeWidth="4.8"
                strokeLinecap="round"
              />
              <line x1="36" y1="88" x2="32" y2="105" stroke="url(#santaFlyGold)" strokeWidth="3.2" />
              <line x1="86" y1="92" x2="86" y2="106" stroke="url(#santaFlyGold)" strokeWidth="3.2" />
              <line x1="126" y1="88" x2="128" y2="103" stroke="url(#santaFlyGold)" strokeWidth="3.2" />

              {/* Toy sack + Wrapped gifts */}
              <path
                d="M22 68 C16 42, 34 26, 56 32 C68 36, 70 54, 64 72 Z"
                fill="#7C2D12"
                stroke="#431407"
                strokeWidth="1.2"
              />
              <rect x="30" y="24" width="16" height="15" rx="2" fill="#10B981" transform="rotate(-12 38 31)" />
              <rect x="36" y="24" width="3.5" height="15" fill="#FDE047" transform="rotate(-12 38 31)" />
              <rect x="44" y="22" width="15" height="15" rx="2" fill="#F59E0B" transform="rotate(14 51 29)" />
              <rect x="50" y="22" width="3.2" height="15" fill="#EF4444" transform="rotate(14 51 29)" />
              <rect x="54" y="34" width="13" height="13" rx="2" fill="#EC4899" transform="rotate(8 60 40)" />

              {/* Navigator Elf holding glowing lantern */}
              <g transform="translate(56, 20)">
                <path d="M5 24 L20 24 L22 44 L3 44 Z" fill="#15803D" />
                <circle cx="13" cy="15" r="7.2" fill="#FDBA74" />
                <circle cx="16" cy="14" r="1" fill="#111827" />
                <circle cx="15.5" cy="16.5" r="1.5" fill="#F87171" opacity="0.65" />
                <path d="M5 12 L21 12 L10 -1 Z" fill="#16A34A" />
                <circle cx="10" cy="-1" r="2.2" fill="#FDE047" />
                <path d="M4 12 Q13 9 22 12" fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
                <g transform="translate(18, 27)">
                  <g className="astro-elf-wave">
                    <path d="M0 0 L9 -8" stroke="#16A34A" strokeWidth="4.2" strokeLinecap="round" />
                    <circle cx="11" cy="-3" r="9" fill="url(#lanternGlow)" />
                    <rect x="8" y="-7" width="6" height="8" rx="1.5" fill="#FEF08A" stroke="#B45309" strokeWidth="1" />
                  </g>
                </g>
              </g>

              {/* Santa Claus seated */}
              <g transform="translate(92, 16)">
                <path d="M6 34 C4 24, 24 22, 30 34 L34 62 L2 62 Z" fill="#DC2626" />
                <rect x="4" y="47" width="28" height="4.5" fill="#111827" />
                <rect x="15" y="46.2" width="6.5" height="6" rx="1.2" fill="#FBBF24" />
                {/* Santa waving arm anchored at shoulder */}
                <g transform="translate(12, 35)">
                  <g className="astro-santa-wave">
                    <path d="M0 0 L-16 -15" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
                    <circle cx="-17" cy="-16" r="3.6" fill="#FFFFFF" />
                    <circle cx="-19" cy="-18" r="3.4" fill="#991B1B" />
                  </g>
                </g>
                <path d="M24 38 L42 41" stroke="#DC2626" strokeWidth="6.5" strokeLinecap="round" />
                <circle cx="43" cy="41" r="3.6" fill="#15803D" />

                <circle cx="19" cy="18" r="9" fill="#FDBA74" />
                <circle cx="24" cy="18" r="2.2" fill="#EF4444" opacity="0.7" />
                <circle cx="22.5" cy="15.5" r="1.2" fill="#111827" />
                <path d="M11 20 C10 34, 20 39, 28 31 C31 27, 29 21, 25 20 Z" fill="#FFFFFF" />
                <g className="astro-pom-sway">
                  <path d="M9 12 C12 0, 24 -2, 29 6 C25 7, 25 10, 28 12 Z" fill="#DC2626" />
                  <circle cx="6" cy="8" r="3.5" fill="#FFFFFF" />
                  <path d="M8 12 Q18 9 29 12" fill="none" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
                </g>
              </g>

              {/* Royal Crimson & Gold Sleigh Shell */}
              <path
                d="M14 54 C14 78, 30 92, 68 92 L124 92 C142 92, 152 78, 146 60 C138 66, 128 68, 114 66 C94 64, 80 72, 58 68 C40 65, 28 56, 14 54 Z"
                fill="url(#santaFlySleighBody)"
                stroke="#7F1D1D"
                strokeWidth="1.5"
              />
              <path
                d="M14 54 C28 56, 40 65, 58 68 C80 72, 94 64, 114 66 C128 68, 138 66, 146 60"
                fill="none"
                stroke="url(#santaFlyGold)"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path
                d="M44 79 Q64 87 82 77 Q96 71 110 81"
                fill="none"
                stroke="#FDE047"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>

            {/* ---------------- 4. GOLDEN GLOWING REINS ---------------- */}
            <path
              d="M263 93 Q318 108 368 88 Q418 104 458 84"
              fill="none"
              stroke="#FDE047"
              strokeWidth="1.8"
              opacity="0.92"
            />
            <path
              d="M263 95 Q325 118 378 96 Q425 112 465 92"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.3"
              opacity="0.75"
            />

            {/* ---------------- 5. COMPANION REINDEER (DASHER) ---------------- */}
            <g className="astro-reindeer-bounce-alt" transform="translate(335, 62)">
              {/* Far legs */}
              <g transform="translate(17, 41)">
                <g className="astro-leg-back-b">
                  <path d="M0 0 L-8 21 L-12 26" fill="none" stroke="#451A03" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              <g transform="translate(45, 39)">
                <g className="astro-leg-front-b">
                  <path d="M0 0 L13 16 L19 14" fill="none" stroke="#5C2D0C" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              {/* Torso & fluffy tail */}
              <ellipse cx="32" cy="36" rx="20" ry="10.5" fill="url(#santaFlyDeerFur)" />
              <path d="M11 33 Q4 28 7 24 Q13 28 14 34 Z" fill="#FDE68A" />
              {/* Near legs */}
              <g transform="translate(16, 42)">
                <g className="astro-leg-back-a">
                  <path d="M0 0 L-10 24 L-14 29" fill="none" stroke="#78350F" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              <g transform="translate(44, 40)">
                <g className="astro-leg-front-a">
                  <path d="M0 0 L16 16 L22 13" fill="none" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              {/* Neck, Head, Antlers, Bell Harness */}
              <path d="M44 33 L54 15 L63 18 L53 38 Z" fill="url(#santaFlyDeerFur)" />
              <ellipse cx="60" cy="17" rx="8.5" ry="5.5" fill="#78350F" transform="rotate(-10 60 17)" />
              <path
                d="M54 13 L49 1 M51 7 L44 5 M56 12 L58 2 M57 7 L63 5"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M43 28 L53 33" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="51" cy="34" r="2.6" fill="#FDE047" />
              <circle cx="62" cy="15.5" r="1.1" fill="#111827" />
            </g>

            {/* ---------------- 6. LEAD REINDEER (RUDOLPH + GLOWING RED NOSE) ---------------- */}
            <g className="astro-reindeer-bounce" transform="translate(425, 50)">
              {/* Far legs */}
              <g transform="translate(17, 41)">
                <g className="astro-leg-back-b">
                  <path d="M0 0 L-9 21 L-13 26" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              <g transform="translate(47, 39)">
                <g className="astro-leg-front-b">
                  <path d="M0 0 L15 15 L21 12" fill="none" stroke="#5C2D0C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              {/* Torso & fluffy tail */}
              <ellipse cx="32" cy="36" rx="21" ry="11" fill="url(#santaFlyDeerFur)" />
              <path d="M10 33 Q3 28 6 24 Q12 28 14 34 Z" fill="#FEF3C7" />
              {/* Near legs */}
              <g transform="translate(16, 42)">
                <g className="astro-leg-back-a">
                  <path d="M0 0 L-12 24 L-16 30" fill="none" stroke="#78350F" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              <g transform="translate(46, 40)">
                <g className="astro-leg-front-a">
                  <path d="M0 0 L18 14 L24 10" fill="none" stroke="#92400E" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
              {/* Neck, Head, Antlers, Bell Harness, Glowing Nose */}
              <path d="M45 33 L56 14 L65 17 L55 38 Z" fill="url(#santaFlyDeerFur)" />
              <ellipse cx="63" cy="16" rx="9" ry="5.6" fill="#78350F" transform="rotate(-10 63 16)" />
              <path
                d="M56 12 L50 -2 M53 5 L45 3 M59 11 L61 -1 M60 5 L67 3"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path d="M44 27 L55 33" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
              <circle cx="53" cy="34.5" r="2.8" fill="#FDE047" />
              <circle cx="64" cy="14.2" r="1.2" fill="#111827" />
              <circle cx="72" cy="15.5" r="10" fill="url(#rudolphNoseGlow)" className="festive-twinkle" />
              <circle cx="72" cy="15.5" r="3" fill="#EF4444" stroke="#FCA5A5" strokeWidth="0.7" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
