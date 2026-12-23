import React, { useEffect, useState, useId } from 'react';
import { FESTIVAL_IDS, getActiveFestival } from '../lib/festivalTheme';

/**
 * Subscribes cleanly to the active festival schedule (IST midnight boundaries
 * and optional `?festival=...` URL preview changes).
 */
export function useActiveFestival() {
  const [festival, setFestival] = useState(() => getActiveFestival());

  useEffect(() => {
    const sync = () => setFestival(getActiveFestival());
    sync();

    window.addEventListener('popstate', sync);
    const intervalId = window.setInterval(sync, 60_000);
    return () => {
      window.removeEventListener('popstate', sync);
      window.clearInterval(intervalId);
    };
  }, []);

  return festival;
}

const GRADIENT_PRESETS = {
  light: {
    default: {
      full: 'linear-gradient(to right, #000000, #FF0000)',
      left: 'linear-gradient(to right, #000000, #780000)',
      right: 'linear-gradient(to right, #990000, #FF0000)',
    },
    maroon: {
      full: 'linear-gradient(to right, #000000, #A30000)',
      left: 'linear-gradient(to right, #000000, #4E0000)',
      right: 'linear-gradient(to right, #640000, #A30000)',
    },
  },
  dark: {
    default: {
      full: 'linear-gradient(to right, #dc2626, #f0fe4f)',
      left: 'linear-gradient(to right, #dc2626, #e58838)',
      right: 'linear-gradient(to right, #e9ab42, #f0fe4f)',
    },
    amber: {
      full: 'linear-gradient(to right, #dc2626, #eab308)',
      left: 'linear-gradient(to right, #dc2626, #e36a18)',
      right: 'linear-gradient(to right, #e78610, #eab308)',
    },
  },
};

function getGradientPair(isDarkMode, lightTone = 'default', darkTone = 'default') {
  if (isDarkMode) {
    return GRADIENT_PRESETS.dark[darkTone] || GRADIENT_PRESETS.dark.default;
  }
  return GRADIENT_PRESETS.light[lightTone] || GRADIENT_PRESETS.light.default;
}

/* -------------------------------------------------------------------------- */
/*  Festival SVG Accents on the "A" Emblem (scaled in % for all screen sizes) */
/* -------------------------------------------------------------------------- */

function ChristmasTextAHat({ uid }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="pointer-events-none select-none absolute z-20 overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
      style={{
        width: '0.64em',
        height: '0.58em',
        top: '-0.30em',
        left: '0.01em',
        transform: 'rotate(-14deg)',
        transformOrigin: '45% 85%',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-santa-red`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={`${uid}-santa-fur`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E5E7EB" />
        </linearGradient>
      </defs>
      {/* Hat cone */}
      <path
        d="M15 44 C18 22, 33 10, 48 16 C44 21, 44 28, 48 44 Z"
        fill={`url(#${uid}-santa-red)`}
      />
      {/* Crisp highlight */}
      <path
        d="M23 39 C26 24, 34 16, 44 17"
        fill="none"
        stroke="#FCA5A5"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Pom-pom */}
      <circle cx="51" cy="17" r="6.2" fill={`url(#${uid}-santa-fur)`} stroke="#D1D5DB" strokeWidth="0.9" />
      {/* Fluffy scalloped fur cuff */}
      <path
        d="M10 42 C10 38, 16 37, 21 39 C26 37, 32 37, 37 39 C42 37, 49 38, 50 42 C51 47, 46 50, 40 49 C34 51, 26 51, 20 49 C14 50, 9 47, 10 42 Z"
        fill={`url(#${uid}-santa-fur)`}
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function NewYearEmblemOverlay({ uid }) {
  return (
    <>
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-[14%] -right-[10%] w-[54%] h-[54%] z-20 festive-twinkle drop-shadow-[0_1px_3px_rgba(245,158,11,0.45)]"
      >
        <defs>
          <linearGradient id={`${uid}-ny-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
        </defs>
        {/* Main celebratory 8-point burst */}
        <path
          d="M36 6 L39 20 L52 14 L43 26 L56 32 L41 34 L46 47 L35 37 L27 49 L29 35 L16 33 L28 26 L21 15 L32 21 Z"
          fill={`url(#${uid}-ny-gold)`}
        />
        <circle cx="35" cy="28" r="3.4" fill="#FFFFFF" opacity="0.92" />
        {/* Secondary sparkle */}
        <path
          d="M12 10 L13.5 14.5 L18 16 L13.5 17.5 L12 22 L10.5 17.5 L6 16 L10.5 14.5 Z"
          fill="#FDE047"
        />
      </svg>
    </>
  );
}

function JanmashtamiEmblemOverlay() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[18%] -right-[8%] w-[58%] h-[58%] z-20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
      style={{ transform: 'rotate(18deg)' }}
    >
      {/* Peacock feather (Morpankh) */}
      <path d="M18 54 Q30 34 38 14" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <ellipse cx="38" cy="20" rx="13" ry="17" fill="#10B981" opacity="0.92" />
      <ellipse cx="38" cy="20" rx="9.5" ry="13" fill="#0284C7" />
      <ellipse cx="38" cy="21" rx="6.2" ry="8.5" fill="#FACC15" />
      <ellipse cx="38" cy="22" rx="3.8" ry="5.5" fill="#1E1B4B" />
      <circle cx="39.5" cy="20" r="1.3" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}

function DurgaPujaEmblemOverlay({ uid }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[16%] -right-[8%] w-[54%] h-[54%] z-20 drop-shadow-[0_2px_4px_rgba(163,0,0,0.3)]"
    >
      <defs>
        <linearGradient id={`${uid}-trishul`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="60%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      {/* Golden Trishul */}
      <path
        d="M32 6 L32 54 M20 14 C18 24, 24 30, 32 30 C40 30, 46 24, 44 14 M20 14 L23 19 M44 14 L41 19"
        stroke={`url(#${uid}-trishul)`}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M32 3 L36 12 L32 10 L28 12 Z" fill={`url(#${uid}-trishul)`} />
      {/* Sindoor bindi accent */}
      <circle cx="32" cy="23" r="3" fill="#EF4444" stroke="#FEF08A" strokeWidth="1" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Festival Custom "o" Replacements inside "Astrofied" (sized cleanly in em) */
/* -------------------------------------------------------------------------- */

function ChristmasWreathO({ uid }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="inline-block align-baseline shrink-0 select-none pointer-events-none overflow-visible"
      style={{
        width: '0.84em',
        height: '0.84em',
        transform: 'translateY(0.10em)',
        marginLeft: '0.015em',
        marginRight: '0.015em',
      }}
    >
      <defs>
        <radialGradient id={`${uid}-wreath-leaf`} cx="50%" cy="45%" r="55%">
          <stop offset="45%" stopColor="#22C55E" />
          <stop offset="80%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
        <linearGradient id={`${uid}-bow-red`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>

      {/* Lush evergreen wreath outer tufts */}
      <circle
        cx="32"
        cy="34"
        r="21"
        fill="none"
        stroke="#14532D"
        strokeWidth="12.5"
        strokeDasharray="6 3.5"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="34"
        r="21"
        fill="none"
        stroke={`url(#${uid}-wreath-leaf)`}
        strokeWidth="9.5"
      />
      <circle
        cx="32"
        cy="34"
        r="21.5"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="3.2"
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Warm glowing fairy lights */}
      <g className="festive-twinkle">
        <circle cx="15" cy="24" r="2.6" fill="#FEF08A" />
        <circle cx="49" cy="25" r="2.6" fill="#FDE047" />
        <circle cx="13" cy="41" r="2.4" fill="#FDE047" />
        <circle cx="51" cy="41" r="2.4" fill="#FEF08A" />
        <circle cx="32" cy="55" r="2.6" fill="#FEF08A" />
      </g>

      {/* Festive crimson holly berries */}
      <circle cx="19" cy="49" r="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
      <circle cx="24.5" cy="52" r="2.4" fill="#DC2626" />
      <circle cx="45" cy="49" r="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
      <circle cx="39.5" cy="52" r="2.4" fill="#DC2626" />

      {/* Google-style crimson satin ribbon bow at top center */}
      <g transform="translate(32 14)">
        {/* Bow tails */}
        <path d="M-2 3 L-11 19 L-4 16 L0 5 Z" fill="#B91C1C" />
        <path d="M2 3 L11 19 L4 16 L0 5 Z" fill="#DC2626" />
        {/* Left & Right bow loops */}
        <path
          d="M-2 0 C-10 -9, -19 -5, -16 3 C-14 8, -5 6, -1 2 Z"
          fill={`url(#${uid}-bow-red)`}
          stroke="#7F1D1D"
          strokeWidth="0.9"
        />
        <path
          d="M2 0 C10 -9, 19 -5, 16 3 C14 8, 5 6, 1 2 Z"
          fill={`url(#${uid}-bow-red)`}
          stroke="#7F1D1D"
          strokeWidth="0.9"
        />
        {/* Center knot */}
        <rect x="-3.8" y="-3.2" width="7.6" height="6.8" rx="2.5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

function NewYearStarburstO({ uid }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="inline-block align-baseline shrink-0 select-none pointer-events-none overflow-visible"
      style={{
        width: '0.82em',
        height: '0.82em',
        transform: 'translateY(0.10em)',
        marginLeft: '0.015em',
        marginRight: '0.015em',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-ny-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      {/* Golden orbital/celestial ring */}
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="none"
        stroke={`url(#${uid}-ny-ring)`}
        strokeWidth="8.5"
      />
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="none"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeDasharray="2 6.5"
        strokeLinecap="round"
        className="festive-twinkle"
      />
      {/* Sparkling 8-point North Star core */}
      <path
        d="M32 16 L34.6 28.4 L47 32 L34.6 35.6 L32 48 L29.4 35.6 L17 32 L29.4 28.4 Z"
        fill="#FEF08A"
        stroke="#B45309"
        strokeWidth="1"
      />
      <circle cx="32" cy="32" r="3" fill="#DC2626" />
    </svg>
  );
}

function JanmashtamiPeacockO() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="inline-block align-baseline shrink-0 select-none pointer-events-none"
      style={{
        width: '0.82em',
        height: '0.82em',
        transform: 'translateY(0.10em)',
        marginLeft: '0.015em',
        marginRight: '0.015em',
      }}
    >
      <circle cx="32" cy="32" r="24" fill="none" stroke="#10B981" strokeWidth="8" />
      <circle cx="32" cy="32" r="18" fill="none" stroke="#FACC15" strokeWidth="3.5" />
      <circle cx="32" cy="32" r="11" fill="#0284C7" />
      <circle cx="32" cy="32" r="6" fill="#1E1B4B" />
      <circle cx="34.5" cy="29.5" r="2" fill="#FFFFFF" opacity="0.88" />
    </svg>
  );
}

function DurgaPujaLotusO() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="inline-block align-baseline shrink-0 select-none pointer-events-none"
      style={{
        width: '0.84em',
        height: '0.84em',
        transform: 'translateY(0.10em)',
        marginLeft: '0.015em',
        marginRight: '0.015em',
      }}
    >
      {/* Golden-crimson sacred chakra ring */}
      <circle cx="32" cy="32" r="22" fill="none" stroke="#DC2626" strokeWidth="7.5" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 5" />
      {/* Inner lotus petals & sindoor bindi */}
      <path d="M32 15 C37 22, 37 29, 32 34 C27 29, 27 22, 32 15 Z" fill="#FCA5A5" />
      <path d="M18 33 C25 36, 30 33, 32 29 C26 26, 21 28, 18 33 Z" fill="#FDE047" />
      <path d="M46 33 C39 36, 34 33, 32 29 C38 26, 43 28, 46 33 Z" fill="#FDE047" />
      <circle cx="32" cy="32" r="5" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.2" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Public Reusable Components                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Wraps the "A" emblem image (`logo.webp`) and renders the current festival's
 * custom proportional SVG decoration on top while keeping layout metrics identical.
 */
export function FestiveEmblem({ children, className = '' }) {
  const festival = useActiveFestival();
  const uid = useId().replace(/:/g, '');

  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {children}
      {festival?.id === FESTIVAL_IDS.NEW_YEAR && <NewYearEmblemOverlay uid={uid} />}
      {festival?.id === FESTIVAL_IDS.JANMASHTAMI && <JanmashtamiEmblemOverlay />}
      {festival?.id === FESTIVAL_IDS.DURGA_PUJA && <DurgaPujaEmblemOverlay uid={uid} />}
    </span>
  );
}

/**
 * Renders the "Astrofied" wordmark preserving exact Nunito styling, font weight,
 * and gradient while adding Google-Doodle-style seasonal letter artwork & badges.
 */
export function FestiveWordmark({
  isDarkMode = false,
  lightTone = 'default',
  darkTone = 'default',
  className = '',
  style = {},
  suffix = '',
  compact = false,
  as: Component = 'span',
}) {
  const festival = useActiveFestival();
  const uid = useId().replace(/:/g, '');
  const gradient = getGradientPair(isDarkMode, lightTone, darkTone);

  const gradientSpanStyle = (bg) => ({
    backgroundImage: bg,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
  });

  if (!festival) {
    return (
      <Component
        className={`font-nunito ${className}`}
        style={{
          ...gradientSpanStyle(gradient.full),
          ...style,
        }}
      >
        Astrofied{suffix}
      </Component>
    );
  }

  const renderFestiveO = () => {
    switch (festival.id) {
      case FESTIVAL_IDS.CHRISTMAS:
        return <ChristmasWreathO uid={uid} />;
      case FESTIVAL_IDS.NEW_YEAR:
        return <NewYearStarburstO uid={uid} />;
      case FESTIVAL_IDS.JANMASHTAMI:
        return <JanmashtamiPeacockO />;
      case FESTIVAL_IDS.DURGA_PUJA:
        return <DurgaPujaLotusO />;
      default:
        return 'o';
    }
  };

  return (
    <Component
      className={`font-nunito inline-flex items-baseline whitespace-nowrap ${className}`}
      style={style}
      aria-label={`Astrofied${suffix} (${festival.name}${festival.yearTag ? ` ${festival.yearTag}` : ''})`}
    >
      <span className="relative inline-flex items-baseline leading-none">
        {festival.id === FESTIVAL_IDS.CHRISTMAS && <ChristmasTextAHat uid={uid} />}
        <span style={gradientSpanStyle(gradient.left)}>Astr</span>
      </span>
      {renderFestiveO()}
      <span style={gradientSpanStyle(gradient.right)}>fied{suffix}</span>

      {festival.id === FESTIVAL_IDS.NEW_YEAR && festival.yearTag && !compact && (
        <span
          className={`inline-flex items-center justify-center rounded-full font-extrabold uppercase tracking-wider leading-none self-center shrink-0 border ${isDarkMode
            ? 'bg-[#f0fe4f]/15 border-[#f0fe4f]/65 text-[#f0fe4f] shadow-[0_0_10px_rgba(240,254,79,0.28)]'
            : 'bg-gradient-to-r from-[#991B1B] to-[#D97706] border-[#FDE047]/60 text-[#FEF9C3] shadow-sm'
            }`}
          style={{
            fontSize: '0.35em',
            padding: '0.26em 0.55em',
            marginLeft: '0.28em',
            WebkitTextFillColor: isDarkMode ? '#f0fe4f' : '#FEF9C3',
          }}
        >
          {festival.yearTag}
        </span>
      )}
    </Component>
  );
}
