import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  PlayCircle,
  Clock,
  Award,
  ArrowRight
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ProtectedCanvasImage from './ProtectedCanvasImage';
import { ACADEMY_COURSE_CARDS, getAcademyCourseCoverStyle } from '../data/academyCatalog';
import facultyPortraitImg from '../assets/Astrologer Prasanta Chakraborty.png';

const FACULTY_DISCIPLINES = [
  'Parashari Vedic',
  'KP Astrology',
  'Jaimini Sutras',
  'Bhrigu Nandi Nadi',
  'Nakshatra Nadi',
  'Numerology'
];

const ACADEMY_TERMS = [
  {
    title: '1. Enrollment & Fee Confirmation',
    body: 'Submitting an enrollment form registers your seat request for the selected programme. Our team contacts applicants within 24 hours with payment details and batch onboarding instructions. For paid courses, seat confirmation takes effect only after course fees are received and verified.'
  },
  {
    title: '2. Fee Structure & Non-Refund Policy',
    body: 'Applicable course fees are displayed transparently on each course card (with the General Astrology Course offered completely free as an introductory programme). Fees paid towards paid Mastercourses are non-refundable and non-transferable once access or live classes have commenced.'
  },
  {
    title: '3. Accurate Student Information & Certification',
    body: 'Students must provide accurate personal, contact, and academic details during registration. Course completion certificates are issued solely in the registered student name upon completing all required sessions and coursework.'
  },
  {
    title: '4. Content Protection & Intellectual Property',
    body: 'All teaching frameworks, live demonstrations, study materials, chart methodologies, and session recordings belong exclusively to Astrofied Academy. Recording, republishing, distributing, or commercially sharing course content without written consent is strictly prohibited.'
  },
  {
    title: '5. Classroom Decorum & Educational Scope',
    body: 'Learners are expected to maintain disciplined and respectful conduct during live Google Meet sessions in Bengali, Hindi, or English. Courses are provided purely for structured astrological education and skill mastery; Astrofied Academy reserves the right to revise schedules or policies when required.'
  }
];

export default function AcademyPage() {
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Astrofied Academy | Learn Authentic Astrology';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const gridCourses = ACADEMY_COURSE_CARDS.filter((c) => !c.isFeaturedWide);
  const featuredCourse = ACADEMY_COURSE_CARDS.find((c) => c.isFeaturedWide);

  const renderCardBody = (course, wide = false) => {
    const enrollHref = `/academy/${course.slug}`;

    const handleCourseEnrollClick = (e) => {
      e.preventDefault();
      window.history.pushState({}, '', enrollHref);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    return (
      <div
        className={`flex flex-col flex-1 min-w-0 ${
          wide
            ? 'p-2.5 min-[375px]:p-3 sm:p-5 md:p-6 lg:p-7 justify-center'
            : 'p-2 min-[375px]:p-2.5 sm:p-4 md:p-5'
        }`}
      >
        <div className="flex items-start justify-between gap-1.5 mb-1 sm:mb-2">
          <h3
            className={`font-mulish font-bold leading-snug tracking-tight ${
              wide
                ? 'text-xs min-[375px]:text-sm sm:text-lg md:text-xl lg:text-[22px]'
                : 'text-[10.5px] min-[375px]:text-xs sm:text-base md:text-[17px] lg:text-[19px]'
            } ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}
            style={{ fontFamily: '"Mulish", sans-serif' }}
          >
            {course.title}
          </h3>
        </div>

        <p
          className={`font-mulish leading-relaxed mb-2 sm:mb-3.5 ${
            wide
              ? 'text-[10.5px] min-[375px]:text-xs sm:text-sm md:text-[15px]'
              : 'text-[9.5px] min-[375px]:text-[11px] sm:text-xs md:text-sm'
          } ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}
          style={{ fontFamily: '"Mulish", sans-serif' }}
        >
          {course.description}
        </p>

        {/* Udemy-style metadata chips */}
        <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-2.5 sm:mb-4">
          {course.isFree && (
            <span
              className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded text-[8px] min-[375px]:text-[9px] sm:text-[11px] font-bold uppercase tracking-wide ${
                isDarkMode
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              Free Course
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded border text-[8px] min-[375px]:text-[9px] sm:text-[11px] font-semibold ${
              isDarkMode
                ? 'border-white/15 bg-white/[0.04] text-gray-200'
                : 'border-black/10 bg-[#FAF9F2] text-[#1F2937]'
            }`}
          >
            <PlayCircle className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'}`} />
            <span>{course.level}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded border text-[8px] min-[375px]:text-[9px] sm:text-[11px] font-semibold ${
              isDarkMode
                ? 'border-white/15 bg-white/[0.04] text-gray-200'
                : 'border-black/10 bg-[#FAF9F2] text-[#1F2937]'
            }`}
          >
            <Clock className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0 ${isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'}`} />
            <span>{course.duration}</span>
          </span>
          <span
            className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold ${
              isDarkMode
                ? 'border-gold/25 bg-gold/10 text-[#f0fe4f]'
                : 'border-[#A30000]/20 bg-[#A30000]/5 text-[#A30000]'
            }`}
          >
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>Certified</span>
          </span>
        </div>

        <div className={wide ? 'mt-auto sm:mt-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5' : 'mt-auto flex flex-col gap-2 sm:gap-2.5'}>
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-mulish font-bold tracking-tight ${
                wide
                  ? 'text-base min-[375px]:text-lg sm:text-xl md:text-2xl'
                  : 'text-sm min-[375px]:text-base sm:text-lg md:text-xl'
              } ${
                course.isFree
                  ? isDarkMode
                    ? 'text-emerald-400'
                    : 'text-[#15803d]'
                  : isDarkMode
                    ? 'text-[#f0fe4f]'
                    : 'text-[#A30000]'
              }`}
              style={{ fontFamily: '"Mulish", sans-serif' }}
            >
              {course.fee}
            </span>
          </div>
          <a
            href={enrollHref}
            onClick={handleCourseEnrollClick}
            className={`inline-flex items-center justify-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl font-normal transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-sm font-['Nunito'] cursor-pointer ${
              wide
                ? 'w-full sm:w-auto sm:min-w-[200px] py-1.5 sm:py-2.5 px-3 sm:px-6 text-[10px] min-[375px]:text-xs sm:text-sm md:text-base'
                : 'w-full py-1.5 sm:py-2.5 px-2 sm:px-4 text-[10px] min-[375px]:text-[11px] sm:text-sm md:text-[15px]'
            } ${
              isDarkMode
                ? 'bg-white text-black hover:bg-[#f0fe4f] hover:text-black'
                : 'bg-gradient-to-r from-black to-[#FF0000] text-white hover:opacity-90'
            }`}
          >
            <span>{course.ctaLabel}</span>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`w-full min-h-[calc(100vh-120px)] pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-14 sm:pb-18 md:pb-24 px-3 min-[375px]:px-4 sm:px-6 md:px-10 lg:px-14 xl:px-8 overflow-x-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-transparent text-white' : 'bg-white text-black'
      }`}
    >
      {/* Intro Section */}
      <section aria-label="Introduction to Astrofied Academy" className="w-full max-w-[1040px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="w-full"
        >
          <p
            className={`w-full text-[13.5px] min-[375px]:text-[14.5px] sm:text-[15.5px] md:text-[16.5px] lg:text-[17.5px] xl:text-[18.5px] 2xl:text-[19px] leading-[1.75] sm:leading-[1.82] text-justify font-mulish font-normal ${
              isDarkMode ? 'text-gray-200' : 'text-[#17202A]'
            }`}
            style={{ fontFamily: '"Mulish", sans-serif' }}
          >
            Welcome to{' '}
            <span
              className={`font-mulish font-medium bg-clip-text text-transparent bg-gradient-to-r ${
                isDarkMode
                  ? 'from-red-500 to-[#f0fe4f]'
                  : 'from-[#2b0000] via-[#A30000] to-[#e11d1d]'
              }`}
            >
              Astrofied Academy
            </span>
            , a learning space built right into Astrofied to help anyone learn astrology in a simple, clear, and honest way. Whether you are a complete beginner or someone who already knows the basics, we assure high-quality education, patient teaching, and proper guidance designed to take you step by step toward becoming a full and confident astrologer. Every topic is explained in easy, everyday language so you can truly understand how astrology works without ever feeling lost or confused. To make getting started easy and stress-free, we offer one completely free astrology course alongside our paid courses. You can join the free class first, treat it like a demo to experience our teaching style, and then move ahead to our paid courses whenever you feel ready. On top of that, we provide a certificate for every single course you complete, recognising your hard work and progress at each stage of your journey as you grow into a skilled astrologer.
          </p>
        </motion.div>
      </section>

      {/* Courses Section — Always 2 cards per row across all screens */}
      <section id="courses" aria-label="Our Courses" className="w-full max-w-[1040px] mx-auto mt-10 sm:mt-14 md:mt-16 lg:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-6 sm:mb-8 md:mb-10"
        >
          <h2
            className={`text-2xl min-[375px]:text-[1.7rem] sm:text-3xl md:text-4xl lg:text-[42px] font-mulish font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#A30000]'
            }`}
            style={{ fontFamily: '"Mulish", sans-serif' }}
          >
            Our Courses
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-5 md:gap-6 lg:gap-7 items-stretch">
          {gridCourses.map((course, idx) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group flex flex-col h-full rounded-xl sm:rounded-2xl overflow-hidden border transition-all duration-300 ${
                isDarkMode
                  ? 'bg-white/[0.04] border-gold/25 hover:border-gold/60 shadow-lg hover:shadow-gold/10'
                  : 'bg-[#FAF8EC] border-[#A30000]/20 hover:border-[#A30000]/50 shadow-sm hover:shadow-xl'
              }`}
            >
              <div className="relative w-full aspect-video overflow-hidden bg-black shrink-0">
                <ProtectedCanvasImage
                  src={course.image}
                  alt={course.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={getAcademyCourseCoverStyle(course, isDarkMode)}
                  loading="lazy"
                />
                {course.isFree && (
                  <span className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 z-10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#389e28] text-white text-[8px] min-[375px]:text-[9.5px] sm:text-xs font-bold uppercase tracking-wide shadow-md">
                    FREE
                  </span>
                )}
              </div>
              {renderCardBody(course, false)}
            </motion.article>
          ))}

          {featuredCourse && (
            <motion.article
              key={featuredCourse.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className={`col-span-2 group flex flex-col sm:flex-row rounded-xl sm:rounded-2xl overflow-hidden border transition-all duration-300 ${
                isDarkMode
                  ? 'bg-white/[0.04] border-gold/25 hover:border-gold/60 shadow-lg hover:shadow-gold/10'
                  : 'bg-[#FAF8EC] border-[#A30000]/20 hover:border-[#A30000]/50 shadow-sm hover:shadow-xl'
              }`}
            >
              <div className="w-full sm:w-[46%] lg:w-[44%] aspect-video overflow-hidden bg-black shrink-0 sm:self-center">
                <ProtectedCanvasImage
                  src={featuredCourse.image}
                  alt={featuredCourse.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={getAcademyCourseCoverStyle(featuredCourse, isDarkMode)}
                  loading="lazy"
                />
              </div>
              {renderCardBody(featuredCourse, true)}
            </motion.article>
          )}
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" aria-label="Faculty" className="w-full max-w-[1040px] mx-auto mt-12 sm:mt-16 md:mt-20 lg:mt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-6 sm:mb-8 md:mb-10"
        >
          <h2
            className={`text-2xl min-[375px]:text-[1.7rem] sm:text-3xl md:text-4xl lg:text-[42px] font-mulish font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#A30000]'
            }`}
            style={{ fontFamily: '"Mulish", sans-serif' }}
          >
            Faculty
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`relative overflow-clip rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:p-8 lg:p-10 transition-colors duration-500 ${
            isDarkMode
              ? 'bg-white/[0.03] border-[#f0fe4f]/30 shadow-2xl'
              : 'bg-[#FAF8EC] border-[#A30000]/20 shadow-md'
          }`}
        >
          {/* Subtle Ambient Corner Glow */}
          <div
            className={`pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-20 ${
              isDarkMode ? 'bg-[#f0fe4f]' : 'bg-[#A30000]'
            }`}
          />

          <div className="relative z-10 flex flex-col gap-5 sm:gap-6 md:gap-7">
            {/* Top-Left Corner: Round-Bordered Portrait + Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 md:gap-7">
              <div className="flex flex-row items-center gap-3.5 sm:gap-6 md:gap-7 w-full sm:w-auto">
                <div
                  className={`w-20 h-20 min-[375px]:w-24 min-[375px]:h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden p-1 sm:p-1.5 bg-white border-2 sm:border-[3px] shadow-xl shrink-0 ${
                    isDarkMode
                      ? 'border-[#f0fe4f]/85 shadow-black/50'
                      : 'border-[#A30000]/80 shadow-[#A30000]/15'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    <ProtectedCanvasImage
                      src={facultyPortraitImg}
                      alt="Shri Prasanta Chakraborty"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Mobile Title beside portrait */}
                <div className="sm:hidden min-w-0 flex-1 space-y-1">
                  <h3
                    className={`font-mulish font-bold text-base min-[375px]:text-lg leading-tight ${
                      isDarkMode ? 'text-white' : 'text-[#A30000]'
                    }`}
                    style={{ fontFamily: '"Mulish", sans-serif' }}
                  >
                    Shri Prasanta Chakraborty
                  </h3>
                  <p
                    className={`font-mulish text-[11px] min-[375px]:text-xs font-medium leading-snug ${
                      isDarkMode ? 'text-[#f0fe4f]/90' : 'text-[#17202A]/75'
                    }`}
                    style={{ fontFamily: '"Mulish", sans-serif' }}
                  >
                    Astrology Practitioner, Educator &amp; Researcher
                  </p>
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-2.5 sm:space-y-3">
                <div className="hidden sm:block">
                  <h3
                    className={`font-mulish font-bold text-xl md:text-2xl lg:text-[26px] leading-tight ${
                      isDarkMode ? 'text-white' : 'text-[#A30000]'
                    }`}
                    style={{ fontFamily: '"Mulish", sans-serif' }}
                  >
                    Shri Prasanta Chakraborty
                  </h3>
                  <p
                    className={`font-mulish text-sm md:text-[15px] font-medium mt-1 ${
                      isDarkMode ? 'text-[#f0fe4f]/90' : 'text-[#17202A]/75'
                    }`}
                    style={{ fontFamily: '"Mulish", sans-serif' }}
                  >
                    Astrology Practitioner, Educator &amp; Researcher
                  </p>
                </div>

                {/* Specialisation Badges */}
                <div className="flex flex-wrap justify-start gap-1.5 sm:gap-2">
                  {FACULTY_DISCIPLINES.map((item) => (
                    <span
                      key={item}
                      className={`font-mulish px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold border transition-colors ${
                        isDarkMode
                          ? 'bg-white/[0.05] border-[#f0fe4f]/30 text-gray-200'
                          : 'bg-white/90 border-[#A30000]/20 text-[#A30000]'
                      }`}
                      style={{ fontFamily: '"Mulish", sans-serif' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Divider */}
            <div
              className={`h-px w-full ${
                isDarkMode
                  ? 'bg-gradient-to-r from-[#f0fe4f]/40 via-white/15 to-transparent'
                  : 'bg-gradient-to-r from-[#A30000]/30 via-[#A30000]/10 to-transparent'
              }`}
            />

            {/* Full-Width Editorial Biography in Mulish */}
            <div
              className={`w-full space-y-4 sm:space-y-5 text-[13px] min-[375px]:text-[13.5px] sm:text-[15px] md:text-[15.5px] lg:text-[16px] leading-[1.78] sm:leading-[1.82] text-justify font-mulish font-normal ${
                isDarkMode ? 'text-gray-200' : 'text-[#17202A]'
              }`}
              style={{ fontFamily: '"Mulish", sans-serif' }}
            >
              <p
                className={`pl-3.5 sm:pl-4 border-l-2 sm:border-l-[3px] ${
                  isDarkMode ? 'border-[#f0fe4f]' : 'border-[#A30000]'
                }`}
              >
                A dedicated and research-oriented Vedic Astrology practitioner, educator and researcher with extensive knowledge of multiple traditional and contemporary astrological systems. Specialised in the systematic study, interpretation and practical application of Vedic (Parashari) Astrology, KP Astrology, Jaimini Astrology, Bhrigu Nandi Nadi, Nakshatra Nadi and Numerology.
              </p>

              <p>
                Committed to establishing a structured and analytical approach to astrological education, integrating classical astrological principles with systematic research, logical interpretation and practical chart analysis. Focused on developing comprehensive learning methodologies that enable students to understand complex astrological concepts and apply them confidently in real-life horoscope analysis and predictive practices.
              </p>

              <p>
                Possesses a multidisciplinary understanding of planetary significations, house analysis, divisional charts, planetary combinations, principles of KP astrology, concept of signlord, starlord &amp; sublord, planetary and house significators, cuspal sub-lord theory, Tenanted and untenanted planets, timing of events, promise and denial of events, delay and fulfilment of an event, ruling planets, detailed Prashna kundali analysis, KP Horary analysis, Chara Karakas, Arudha concepts, Jaimini Dashas, Rashi Drishti and advanced predictive principles, Planetary combinations, directional relationships, significator analysis and event-oriented predictive methods, Nakshatra-based interpretations, predictive techniques and numerical vibrations. Dedicated to exploring the interconnections between different schools of astrology and developing a holistic approach towards accurate and meaningful predictions.
              </p>

              <p>
                Strong academic philosophy centred on conceptual clarity, independent thinking, practical demonstrations and research-based learning. Passionate about mentoring aspiring astrologers, developing professional expertise and promoting the scientific, systematic and disciplined study of traditional astrological knowledge.
              </p>

              <div
                className={`rounded-xl sm:rounded-2xl p-3.5 sm:p-4 md:p-5 border ${
                  isDarkMode
                    ? 'bg-white/[0.04] border-white/10 text-gray-100'
                    : 'bg-white/75 border-[#A30000]/15 text-[#111827]'
                }`}
              >
                <p>
                  Dedicated to the continuous development of advanced astrology programmes, professional training modules, educational initiatives and research-oriented learning opportunities through{' '}
                  <span
                    className={`font-mulish font-semibold ${
                      isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                    }`}
                  >
                    Astrofied Academy
                  </span>
                  , with the vision of nurturing knowledgeable, skilled and professionally competent astrology practitioners.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Terms and Conditions Section */}
      <section
        id="terms-and-conditions"
        aria-label="Terms and Conditions"
        className="w-full max-w-[1040px] mx-auto mt-12 sm:mt-16 md:mt-20 lg:mt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-6 sm:mb-8 md:mb-10"
        >
          <h2
            className={`text-2xl min-[375px]:text-[1.7rem] sm:text-3xl md:text-4xl lg:text-[42px] font-mulish font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#A30000]'
            }`}
            style={{ fontFamily: '"Mulish", sans-serif' }}
          >
            Terms and Conditions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:p-8 lg:p-10 transition-colors duration-500 ${
            isDarkMode
              ? 'bg-white/[0.03] border-[#f0fe4f]/30 shadow-2xl'
              : 'bg-[#FAF8EC] border-[#A30000]/20 shadow-md'
          }`}
        >
          <div className="space-y-4 sm:space-y-5 font-mulish" style={{ fontFamily: '"Mulish", sans-serif' }}>
            {ACADEMY_TERMS.map((item) => (
              <div
                key={item.title}
                className={`rounded-xl sm:rounded-2xl border p-3.5 sm:p-5 transition-colors ${
                  isDarkMode
                    ? 'bg-white/[0.03] border-white/10 hover:border-[#f0fe4f]/35'
                    : 'bg-white/75 border-[#A30000]/15 hover:border-[#A30000]/35'
                }`}
              >
                <h3
                  className={`font-mulish font-bold text-sm sm:text-base md:text-[17px] mb-1.5 ${
                    isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs min-[375px]:text-[13px] sm:text-[14.5px] md:text-[15.5px] leading-relaxed sm:leading-[1.7] ${
                    isDarkMode ? 'text-gray-200' : 'text-[#1F2937]'
                  }`}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
