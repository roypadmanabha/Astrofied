import generalAstrologyImg from '../../General Astrology Course.png';
import vedicMasterImg from '../../Vedic Astrology Mastercourse Parashari & Jaimini Vidya.png';
import kpMasterImg from '../../Advanced KP.png';
import numerologyMasterImg from '../../Advanced Numerology Course.png';
import occultMasterImg from '../../Astrofied Special Occult Mastercourse.png';

/**
 * Paste your deployed Google Apps Script Web App URL (/exec) below
 * to send enrollments directly to:
 * https://docs.google.com/spreadsheets/d/1OwIFWrHrsr-ht9Ae4mAyYnPBATBUfgaV9X3Q4SwqZCQ/edit?gid=0#gid=0
 */
export const ACADEMY_ENROLLMENT_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw2p-d75T-oJzQmedYj5dvyB5mk8isxUTwqaisnd75ksM8Nii5vaVR6XrKF0c_8dnvXWw/exec';

export const ACADEMY_GOOGLE_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1OwIFWrHrsr-ht9Ae4mAyYnPBATBUfgaV9X3Q4SwqZCQ/edit?gid=0#gid=0';

export const INDIAN_STATES_AND_UTS = [
  // 28 States
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  // 8 Union Territories
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

export const ACADEMY_COURSE_CARDS = [
  {
    id: 'general-astrology',
    slug: 'enroll-general-astrology-course',
    title: 'General Astrology Course',
    shortLabel: 'Foundation Track • Free Demo Class',
    isFree: true,
    fee: 'FREE',
    feeValue: 0,
    description: 'An easy and comprehensive introduction to Vedic Astrology.',
    enrollTagline:
      'Start your astrological journey with clear foundational concepts explained in simple, everyday language — completely free with completion certification.',
    level: 'Beginner Friendly',
    duration: '2h+ Content',
    format: 'Live Google Meet',
    medium: 'Bengali, Hindi & English',
    themeBadge: 'Open Demo & Foundation',
    accentLight: '#15803d',
    accentDark: '#34d399',
    highlights: [
      'Planets, Rashis, Bhavas & Nakshatra essentials from scratch',
      'Experience Astrofied Academy teaching style before joining a Mastercourse',
      'Course completion certificate awarded upon finishing all sessions'
    ],
    image: generalAstrologyImg,
    alt: 'General Astrology Course (FREE)',
    ctaLabel: 'Enroll Free'
  },
  {
    id: 'numerology-mastercourse',
    slug: 'enroll-advanced-numerology-mastercourse',
    title: 'Advanced Numerology Mastercourse',
    shortLabel: 'Number Vibrations & Predictive Remedies',
    isFree: false,
    fee: '₹2,499',
    feeValue: 2499,
    description: 'Unlock the power of numbers in your life.',
    enrollTagline:
      'Learn structured Lo Shu, Chaldean, Vedic & Name Numerology frameworks with real birth-date case studies and practical guidance.',
    level: 'Expert Level',
    duration: '8h+ Content',
    format: 'Live Google Meet',
    medium: 'Bengali, Hindi & English',
    themeBadge: 'Numerology Mastery',
    accentLight: '#B45309',
    accentDark: '#f0fe4f',
    highlights: [
      'Psychic, Destiny & Master Number compatibility analysis',
      'Name correction, business vibration & missing-number diagnostics',
      'Structured practice charts & certified completion'
    ],
    image: numerologyMasterImg,
    alt: 'Advanced Numerology Mastercourse',
    ctaLabel: 'Enroll Now'
  },
  {
    id: 'vedic-mastercourse',
    slug: 'enroll-vedic-astrology-mastercourse',
    title: 'Vedic Astrology Mastercourse (Parashari & Jaimini Vidya)',
    shortLabel: 'Classical Parashari & Jaimini Predictive Systems',
    isFree: false,
    fee: '₹14,999',
    feeValue: 14999,
    description: 'Go deeper into the ancient wisdom of Parashari and Jaimini Astrology.',
    enrollTagline:
      'Build rock-solid mastery across classical Parashari chart reading, divisional charts, Vimshottari & Jaimini Dashas, Chara Karakas, Arudhas, and Rashi Drishti.',
    level: 'In-depth Learning',
    duration: '12h+ Content',
    format: 'Live Google Meet',
    medium: 'Bengali, Hindi & English',
    themeBadge: 'Parashari & Jaimini',
    accentLight: '#A30000',
    accentDark: '#f0fe4f',
    highlights: [
      'Deep analysis of Houses, Divisional Charts (Vargas) & Yogas',
      'Jaimini Chara Karakas, Arudha Padas, Rashi Drishti & Dashas',
      'Guided horoscope decoding on real-life case studies'
    ],
    image: vedicMasterImg,
    alt: 'Vedic Astrology Mastercourse (Parashari & Jaimini Vidya)',
    ctaLabel: 'Enroll Now'
  },
  {
    id: 'kp-mastercourse',
    slug: 'enroll-advanced-kp-mastercourse',
    title: 'Advanced KP Mastercourse',
    shortLabel: 'Sub-Lord Theory, Significators & Horary Precision',
    isFree: false,
    isCoolPalette: true,
    fee: '₹14,999',
    feeValue: 14999,
    description: 'Master Krishnamurti Paddhati (KP) Astrology with practical insights.',
    enrollTagline:
      'Master precision event timing with KP Signlord, Starlord & Sub-Lord mechanics, Cuspal Sub-Lord theory, Ruling Planets, and KP Horary (Prashna).',
    level: 'Advanced Level',
    duration: '10h+ Content',
    format: 'Live Google Meet',
    medium: 'Bengali, Hindi & English',
    themeBadge: 'KP Sub-Lord Precision',
    accentLight: '#991B1B',
    accentDark: '#f0fe4f',
    highlights: [
      'Signlord, Starlord, Sub-Lord & Cuspal Sub-Lord promise/denial rules',
      'Tenanted vs. untenanted planets & timing via Ruling Planets',
      'KP Horary (1–249) number analysis & live event prediction practice'
    ],
    image: kpMasterImg,
    alt: 'Advanced KP Mastercourse',
    ctaLabel: 'Enroll Now'
  },
  {
    id: 'occult-mastercourse',
    slug: 'enroll-astrofied-special-occult-mastercourse',
    title: 'Astrofied Special Occult Mastercourse',
    shortLabel: 'Flagship Multidisciplinary Predictive & Spiritual Program',
    isFree: false,
    fee: '₹49,999',
    feeValue: 49999,
    isFeaturedWide: true,
    description: 'Explore the mystical dimensions of Astrology, Occult Science and Spiritual Practices.',
    enrollTagline:
      'Our flagship comprehensive training uniting Parashari, KP, Jaimini, Bhrigu Nandi Nadi, Nakshatra Nadi, Numerology, Prashna, and disciplined spiritual & remedial sciences.',
    level: 'Advanced Level',
    duration: '15h+ Content',
    format: 'Live Google Meet',
    medium: 'Bengali, Hindi & English',
    themeBadge: 'Flagship Special Program',
    accentLight: '#A30000',
    accentDark: '#f0fe4f',
    highlights: [
      'Integrated multi-system synthesis across Parashari, KP, Jaimini & Nadi',
      'Advanced karmic, occult, Prashna & remedial chart methodology',
      'Direct mentorship & flagship Astrofied Academy Certification'
    ],
    image: occultMasterImg,
    alt: 'Astrofied Special Occult Mastercourse',
    ctaLabel: 'Enroll Now'
  }
];

export function findAcademyCourseBySlug(slug = '') {
  const normalized = String(slug || '')
    .toLowerCase()
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');

  return (
    ACADEMY_COURSE_CARDS.find(
      (course) =>
        course.slug === normalized ||
        course.id === normalized ||
        `enroll-${course.id}` === normalized
    ) || null
  );
}

/**
 * Returns dark-mode eye-friendly cool sapphire/cyan toning for red-dominant
 * course cover images while preserving true original colors in Light mode.
 */
export function getAcademyCourseCoverStyle(course, isDarkMode) {
  if (!isDarkMode) {
    return { transition: 'filter 300ms ease' };
  }
  if (course?.isCoolPalette) {
    return {
      filter: 'grayscale(1) sepia(0.85) hue-rotate(175deg) saturate(2.2) brightness(0.92) contrast(1.08)',
      transition: 'filter 300ms ease'
    };
  }
  return {
    filter: 'hue-rotate(195deg) saturate(0.8) brightness(0.9) contrast(1.06)',
    transition: 'filter 300ms ease'
  };
}
