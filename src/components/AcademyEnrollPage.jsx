import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Laptop,
  Lock,
  PlayCircle,
  Send,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ProtectedCanvasImage from './ProtectedCanvasImage';
import {
  ACADEMY_COURSE_CARDS,
  ACADEMY_ENROLLMENT_SCRIPT_URL,
  INDIAN_STATES_AND_UTS,
  findAcademyCourseBySlug,
  getAcademyCourseCoverStyle
} from '../data/academyCatalog';

const MIN_DOB = '1901-01-01';

const getTodayLocalISO = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const calculateAgeFromDOB = (dobString) => {
  if (!dobString || !/^\d{4}-\d{2}-\d{2}$/.test(dobString)) return '';
  const [y, m, d] = dobString.split('-').map(Number);
  const birthDate = new Date(y, m - 1, d);
  if (Number.isNaN(birthDate.getTime())) return '';

  const today = new Date();
  if (
    birthDate.getFullYear() !== y ||
    birthDate.getMonth() !== m - 1 ||
    birthDate.getDate() !== d
  ) {
    return '';
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  return age >= 0 ? String(age) : '';
};

const hasSequentialRun = (digits, runLength = 6) => {
  const asc = '01234567890123456789';
  const desc = '98765432109876543210';
  for (let i = 0; i <= digits.length - runLength; i += 1) {
    const slice = digits.slice(i, i + runLength);
    if (asc.includes(slice) || desc.includes(slice)) return true;
  }
  return false;
};

const validateNameStrict = (raw, label) => {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return `${label} is required.`;
  if (!/^[A-Za-z\s]+$/.test(trimmed)) {
    return `${label} must contain letters only (no numbers, commas, or special characters).`;
  }
  if (trimmed.replace(/\s+/g, '').length < 2) {
    return `${label} must be at least 2 characters.`;
  }
  return '';
};

const validateMobileStrict = (raw) => {
  const digits = String(raw || '').trim();
  if (!digits) return 'Mobile number is required.';
  if (!/^\d{10}$/.test(digits)) return 'Mobile number must be exactly 10 digits.';
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
  }
  if (/^(\d)\1{9}$/.test(digits)) {
    return 'Mobile number cannot consist of all identical digits.';
  }
  if (/(\d)\1{4,}/.test(digits)) {
    return 'Mobile number cannot contain 5 or more consecutive identical digits.';
  }
  if (/^(\d{2})\1{4}$/.test(digits)) {
    return 'Please enter a genuine 10-digit mobile number.';
  }
  if (hasSequentialRun(digits, 6)) {
    return 'Mobile number cannot contain consecutive sequential digit patterns.';
  }
  return '';
};

const validateEmailStrict = (raw) => {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return 'Email address is required.';
  if (
    trimmed.includes('..') ||
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)
  ) {
    return 'Please enter a valid email address (e.g. name@example.com).';
  }
  return '';
};

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  mobile: '',
  email: '',
  fatherName: '',
  motherName: '',
  gender: '',
  religion: '',
  dob: '',
  age: '',
  occupation: '',
  address: '',
  cityVillage: '',
  pincode: '',
  state: ''
};

export default function AcademyEnrollPage({ courseSlug }) {
  const { isDarkMode } = useTheme();
  const todayISO = useMemo(() => getTodayLocalISO(), []);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState(
    () => (findAcademyCourseBySlug(courseSlug) || ACADEMY_COURSE_CARDS[0]).slug
  );
  const course = useMemo(
    () => findAcademyCourseBySlug(selectedCourseSlug) || ACADEMY_COURSE_CARDS[0],
    [selectedCourseSlug]
  );

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error' | 'config', message: string }

  useEffect(() => {
    const matched = findAcademyCourseBySlug(courseSlug) || ACADEMY_COURSE_CARDS[0];
    setSelectedCourseSlug(matched.slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmitStatus(null);
  }, [courseSlug]);

  const handleCourseSelectChange = (nextSlug) => {
    const nextCourse = findAcademyCourseBySlug(nextSlug);
    if (!nextCourse) return;
    setSelectedCourseSlug(nextCourse.slug);
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', `/academy/${nextCourse.slug}`);
    }
  };

  const navigateToAcademyCourses = (e) => {
    if (e) e.preventDefault();
    window.history.pushState({}, '', '/academy#courses');
    window.dispatchEvent(new PopStateEvent('popstate'));
    setTimeout(() => {
      const target = document.getElementById('courses');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 80);
  };

  const validateSingleField = (name, value, nextState = formData) => {
    switch (name) {
      case 'firstName':
        return validateNameStrict(value, 'First Name');
      case 'lastName':
        return validateNameStrict(value, 'Last Name');
      case 'mobile':
        return validateMobileStrict(value);
      case 'email':
        return validateEmailStrict(value);
      case 'fatherName':
        return String(value || '').trim().length < 2
          ? "Father's Name is required."
          : '';
      case 'motherName':
        return String(value || '').trim().length < 2
          ? "Mother's Name is required."
          : '';
      case 'gender':
        return value === 'Male' || value === 'Female'
          ? ''
          : 'Please select Gender (Male or Female).';
      case 'religion':
        return String(value || '').trim().length < 2
          ? 'Religion is required.'
          : '';
      case 'dob': {
        if (!value) return 'Date of Birth is required.';
        if (value < MIN_DOB || value > todayISO) {
          return `Date of Birth must be between 01-01-1901 and today (${todayISO}).`;
        }
        if (!calculateAgeFromDOB(value)) {
          return 'Please select a valid Date of Birth.';
        }
        return '';
      }
      case 'age': {
        const computed = calculateAgeFromDOB(nextState.dob);
        return computed ? '' : 'Age will auto-fill once a valid Date of Birth is selected.';
      }
      case 'occupation':
        return String(value || '').trim().length < 2
          ? 'Occupation is required.'
          : '';
      case 'address':
        return String(value || '').trim().length < 4
          ? 'Full residential Address is required.'
          : '';
      case 'cityVillage':
        return String(value || '').trim().length < 2
          ? 'City/Village is required.'
          : '';
      case 'pincode': {
        const pin = String(value || '').trim();
        if (!pin) return 'Pincode is required.';
        if (!/^[1-9]\d{5}$/.test(pin)) {
          return 'Please enter a valid 6-digit Indian Pincode.';
        }
        return '';
      }
      case 'state':
        return INDIAN_STATES_AND_UTS.includes(value)
          ? ''
          : 'Please select your State or Union Territory.';
      default:
        return '';
    }
  };

  const handleFieldChange = (name, rawValue) => {
    let nextValue = rawValue;
    if (name === 'mobile') {
      nextValue = String(rawValue || '').replace(/\D/g, '').slice(0, 10);
    } else if (name === 'pincode') {
      nextValue = String(rawValue || '').replace(/\D/g, '').slice(0, 6);
    }

    const updated = { ...formData, [name]: nextValue };

    if (name === 'dob') {
      updated.age =
        nextValue >= MIN_DOB && nextValue <= todayISO
          ? calculateAgeFromDOB(nextValue)
          : '';
    }

    setFormData(updated);

    if (touched[name] || errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateSingleField(name, nextValue, updated),
        ...(name === 'dob'
          ? { age: validateSingleField('age', updated.age, updated) }
          : {})
      }));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateSingleField(name, formData[name], formData)
    }));
  };

  const validateAllFields = () => {
    const fieldKeys = Object.keys(INITIAL_FORM);
    const nextErrors = {};
    const nextTouched = {};

    fieldKeys.forEach((key) => {
      nextTouched[key] = true;
      const err = validateSingleField(key, formData[key], formData);
      if (err) nextErrors[key] = err;
    });

    setTouched(nextTouched);
    setErrors(nextErrors);
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validateAllFields();
    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`enroll-field-${firstErrorField}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    const scriptUrl = String(ACADEMY_ENROLLMENT_SCRIPT_URL || '').trim();
    if (!scriptUrl) {
      setSubmitStatus({
        type: 'config',
        message:
          'All form details are validated, but your Google Apps Script Web App URL has not been added yet. Paste your deployed /exec URL into ACADEMY_ENROLLMENT_SCRIPT_URL in src/data/academyCatalog.js to connect your Google Sheet.'
      });
      return;
    }

    setIsSubmitting(true);

    const payload = {
      'First Name': formData.firstName.trim(),
      'Last Name': formData.lastName.trim(),
      'Mobile': formData.mobile.trim(),
      'Email': formData.email.trim(),
      'Father': formData.fatherName.trim(),
      'Mother': formData.motherName.trim(),
      'Gender': formData.gender,
      'Religion': formData.religion.trim(),
      'DOB': formData.dob,
      'Age': String(formData.age),
      'Occupation': formData.occupation.trim(),
      'Address': formData.address.trim(),
      'City/Village': formData.cityVillage.trim(),
      'Pincode': formData.pincode.trim(),
      'State': formData.state,
      'Course': course.title,
      'Fee': course.fee,
      'Submitted At': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };

    try {
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });

      setSubmitStatus({
        type: 'success',
        message: `Thank you, ${formData.firstName.trim()}! Your enrollment application for ${course.title} has been submitted successfully.`
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_err) {
      setSubmitStatus({
        type: 'error',
        message:
          'Unable to send enrollment details right now. Please check your internet connection or try again in a moment.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigateToAcademyHome = (e) => {
    if (e) e.preventDefault();
    window.history.pushState({}, '', '/academy');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const labelClass = `block font-mulish text-xs sm:text-[13px] font-bold mb-1.5 tracking-wide ${
    isDarkMode ? 'text-gray-200' : 'text-[#1f2937]'
  }`;

  const inputBaseClass = (hasError, isReadOnly = false) =>
    `w-full font-mulish rounded-xl border px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm outline-none transition-all duration-200 ${
      isReadOnly ? 'cursor-not-allowed opacity-90' : ''
    } ${
      hasError
        ? isDarkMode
          ? 'bg-[#1a1014] border-red-400/80 text-white focus:border-red-400'
          : 'bg-red-50/70 border-red-500 text-[#111827] focus:border-red-600'
        : isDarkMode
          ? `${
              isReadOnly ? 'bg-white/[0.03]' : 'bg-[#090d14]'
            } border-gold/25 text-white placeholder:text-gray-500 focus:border-[#f0fe4f] focus:ring-2 focus:ring-[#f0fe4f]/15`
          : `${
              isReadOnly ? 'bg-[#f5f3e7]' : 'bg-white'
            } border-[#e5dfd0] text-[#111827] placeholder:text-gray-400 focus:border-[#A30000] focus:ring-2 focus:ring-[#A30000]/12`
    }`;

  const sectionTitleClass = `font-mulish text-sm sm:text-base font-extrabold uppercase tracking-wider mb-4 pb-2 border-b ${
    isDarkMode
      ? 'text-[#f0fe4f] border-gold/20'
      : 'text-[#A30000] border-[#e7dfd1]'
  }`;

  return (
    <section
      className={`min-h-screen w-full pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-24 px-3 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#06090f]' : 'bg-white'
      }`}
      style={{ fontFamily: '"Mulish", sans-serif' }}
    >
      <div className="max-w-7xl mx-auto">
        {submitStatus?.type !== 'success' && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <a
              href="/academy#courses"
              onClick={navigateToAcademyCourses}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isDarkMode
                  ? 'border-gold/25 bg-white/[0.04] text-gray-200 hover:border-[#f0fe4f]/60 hover:text-[#f0fe4f]'
                  : 'border-[#e5dfd0] bg-[#FAF8EC] text-[#111827] hover:border-[#A30000]/50 hover:text-[#A30000]'
              }`}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to Courses</span>
            </a>

            <div
              className={`text-[11px] sm:text-xs font-medium flex items-center gap-1.5 ${
                isDarkMode ? 'text-gray-400' : 'text-[#6b7280]'
              }`}
            >
              <span>Astrofied Academy</span>
              <span>/</span>
              <span className={isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000] font-semibold'}>
                Course Enrollment
              </span>
            </div>
          </div>
        )}

        {/* Success Confirmation View */}
        {submitStatus?.type === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`max-w-xl mx-auto my-6 sm:my-12 rounded-2xl sm:rounded-3xl border p-7 sm:p-11 text-center shadow-lg ${
              isDarkMode
                ? 'bg-[#0b0e14]/90 border-emerald-400/35'
                : 'bg-[#FAF8EC] border-[#A30000]/20'
            }`}
          >
            {/* Animated Tick */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 flex items-center justify-center">
              <motion.span
                initial={{ scale: 0.6, opacity: 0.5 }}
                animate={{ scale: [0.85, 1.25, 1], opacity: [0.45, 0.12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                className={`absolute inset-0 rounded-full ${
                  isDarkMode ? 'bg-emerald-400/30' : 'bg-emerald-500/25'
                }`}
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-sm ${
                  isDarkMode
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/40'
                    : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                }`}
              >
                <svg
                  viewBox="0 0 52 52"
                  className="w-9 h-9 sm:w-11 sm:h-11"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="26"
                    cy="26"
                    r="23"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                  <motion.path
                    d="M15 27 L22.5 34.5 L37.5 18.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.32, ease: 'easeOut' }}
                  />
                </svg>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className={`font-mulish text-xl sm:text-3xl font-extrabold mb-3 ${
                isDarkMode ? 'text-white' : 'text-[#A30000]'
              }`}
            >
              Done!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.35 }}
              className={`font-mulish text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-7 ${
                isDarkMode ? 'text-gray-300' : 'text-[#374151]'
              }`}
            >
              Your enrollment details for{' '}
              <strong className={isDarkMode ? 'text-white' : 'text-[#111827]'}>
                {course.title}
              </strong>{' '}
              have been submitted. Our team will contact you within the next 24 hours regarding payment of fees.
            </motion.p>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.45 }}
              onClick={navigateToAcademyHome}
              className={`w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-md cursor-pointer ${
                isDarkMode
                  ? 'bg-[#f0fe4f] text-[#05080f] hover:bg-[#f6ff70]'
                  : 'text-white hover:brightness-105'
              }`}
              style={
                !isDarkMode
                  ? { background: 'linear-gradient(135deg, #FF0000 0%, #A30000 100%)' }
                  : undefined
              }
            >
              OK, Understood
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN: Customized Course Spotlight Card */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`lg:col-span-5 lg:sticky lg:top-28 rounded-2xl sm:rounded-3xl border overflow-hidden shadow-md ${
                isDarkMode
                  ? 'bg-[#0b0e14]/90 border-gold/25'
                  : 'bg-[#FAF8EC] border-[#A30000]/20'
              }`}
            >
              {/* Course Banner Image */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-black/10">
                <ProtectedCanvasImage
                  src={course.image}
                  alt={course.alt}
                  className="w-full h-full object-cover"
                  style={{ width: '100%', height: '100%', ...getAcademyCourseCoverStyle(course, isDarkMode) }}
                />
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md shadow-sm ${
                      isDarkMode
                        ? 'bg-black/75 text-[#f0fe4f] border border-[#f0fe4f]/30'
                        : 'bg-white/95 text-[#A30000] border border-[#A30000]/20'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{course.themeBadge}</span>
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-7">
                <p
                  className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-1.5 ${
                    isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                  }`}
                >
                  {course.shortLabel}
                </p>

                <h1
                  className={`font-mulish text-lg sm:text-2xl font-extrabold leading-snug mb-2.5 ${
                    isDarkMode ? 'text-white' : 'text-[#111827]'
                  }`}
                >
                  {course.title}
                </h1>

                <p
                  className={`font-mulish text-xs sm:text-sm leading-relaxed mb-4 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#374151]'
                  }`}
                >
                  {course.enrollTagline}
                </p>

                {/* Fee & Key Meta Bar */}
                <div
                  className={`rounded-xl border p-3.5 sm:p-4 mb-5 flex flex-wrap items-center justify-between gap-3 ${
                    isDarkMode
                      ? 'bg-white/[0.04] border-gold/20'
                      : 'bg-white border-[#e5dfd0]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold ${
                        isDarkMode ? 'text-gray-400' : 'text-[#6b7280]'
                      }`}
                    >
                      Course Fee
                    </p>
                    <p
                      className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                        course.isFree
                          ? isDarkMode
                            ? 'text-emerald-400'
                            : 'text-[#15803d]'
                          : isDarkMode
                            ? 'text-[#f0fe4f]'
                            : 'text-[#A30000]'
                      }`}
                    >
                      {course.fee}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs font-medium">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                        isDarkMode ? 'bg-white/[0.07] text-gray-200' : 'bg-[#FAF8EC] text-[#111827]'
                      }`}
                    >
                      <PlayCircle className="w-3.5 h-3.5 text-[#A30000] dark:text-[#f0fe4f]" />
                      {course.level}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                        isDarkMode ? 'bg-white/[0.07] text-gray-200' : 'bg-[#FAF8EC] text-[#111827]'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 text-[#A30000] dark:text-[#f0fe4f]" />
                      {course.duration}
                    </span>
                  </div>
                </div>

                {/* Course Highlights */}
                <div className="mb-5">
                  <h2
                    className={`text-xs sm:text-sm font-bold uppercase tracking-wider mb-2.5 ${
                      isDarkMode ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    Course Highlights
                  </h2>
                  <ul className="space-y-2">
                    {course.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed ${
                          isDarkMode ? 'text-gray-300' : 'text-[#374151]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery Pills */}
                <div
                  className={`pt-4 border-t grid grid-cols-3 gap-2 text-center ${
                    isDarkMode ? 'border-gold/15' : 'border-[#e5dfd0]'
                  }`}
                >
                  <div className="p-2 rounded-lg">
                    <Laptop
                      className={`w-4 h-4 mx-auto mb-1 ${
                        isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                      }`}
                    />
                    <span className={`block text-[10px] sm:text-[11px] font-semibold ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      Google Meet
                    </span>
                  </div>
                  <div className="p-2 rounded-lg">
                    <Globe
                      className={`w-4 h-4 mx-auto mb-1 ${
                        isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                      }`}
                    />
                    <span className={`block text-[10px] sm:text-[11px] font-semibold ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      EN / BN / HI
                    </span>
                  </div>
                  <div className="p-2 rounded-lg">
                    <Award
                      className={`w-4 h-4 mx-auto mb-1 ${
                        isDarkMode ? 'text-[#f0fe4f]' : 'text-[#A30000]'
                      }`}
                    />
                    <span className={`block text-[10px] sm:text-[11px] font-semibold ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      Certificate
                    </span>
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* RIGHT COLUMN: Full Enrollment Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className={`lg:col-span-7 rounded-2xl sm:rounded-3xl border p-4 sm:p-7 md:p-9 shadow-md ${
                isDarkMode
                  ? 'bg-[#0b0e14]/90 border-gold/25'
                  : 'bg-[#FAF8EC] border-[#A30000]/20'
              }`}
            >
              <div className="mb-6 sm:mb-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h2
                    className={`font-mulish text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-[#A30000]'
                    }`}
                  >
                    Student Enrollment Form
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-full ${
                      isDarkMode
                        ? 'bg-white/[0.06] text-gray-300'
                        : 'bg-white border border-[#e5dfd0] text-[#4b5563]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    All fields marked * are required
                  </span>
                </div>
                <p
                  className={`font-mulish text-xs sm:text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-[#4b5563]'
                  }`}
                >
                  Applying for{' '}
                  <strong className={isDarkMode ? 'text-white' : 'text-[#111827]'}>
                    {course.title}
                  </strong>{' '}
                  ({course.fee}). Please enter accurate student details for official registration and certificate issuance.
                </p>
              </div>

              {submitStatus && submitStatus.type !== 'success' && (
                <div
                  role="alert"
                  className={`mb-6 rounded-xl border p-3.5 sm:p-4 flex items-start gap-3 text-xs sm:text-sm ${
                    submitStatus.type === 'config'
                      ? isDarkMode
                        ? 'bg-amber-500/10 border-amber-400/40 text-amber-200'
                        : 'bg-amber-50 border-amber-400 text-amber-900'
                      : isDarkMode
                        ? 'bg-red-500/10 border-red-400/40 text-red-200'
                        : 'bg-red-50 border-red-400 text-red-900'
                  }`}
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* SECTION 0: COURSE SELECTION */}
                <div>
                  <h3 className={sectionTitleClass}>Course Selection</h3>
                  <div>
                    <label htmlFor="enroll-field-course" className={labelClass}>
                      Select Course <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="enroll-field-course"
                      required
                      value={course.slug}
                      onChange={(e) => handleCourseSelectChange(e.target.value)}
                      className={inputBaseClass(false)}
                    >
                      {ACADEMY_COURSE_CARDS.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.title} ({item.fee})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* SECTION 1: PERSONAL DETAILS */}
                <div>
                  <h3 className={sectionTitleClass}>Personal & Contact Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* First Name */}
                    <div>
                      <label htmlFor="enroll-field-firstName" className={labelClass}>
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        placeholder="e.g. Aarav"
                        value={formData.firstName}
                        onChange={(e) => handleFieldChange('firstName', e.target.value)}
                        onBlur={() => handleBlur('firstName')}
                        className={inputBaseClass(Boolean(errors.firstName))}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label htmlFor="enroll-field-lastName" className={labelClass}>
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        placeholder="e.g. Sharma"
                        value={formData.lastName}
                        onChange={(e) => handleFieldChange('lastName', e.target.value)}
                        onBlur={() => handleBlur('lastName')}
                        className={inputBaseClass(Boolean(errors.lastName))}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.lastName}
                        </p>
                      )}
                    </div>

                    {/* Mobile */}
                    <div>
                      <label htmlFor="enroll-field-mobile" className={labelClass}>
                        Mobile (10 Digits) <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        autoComplete="tel-national"
                        placeholder="e.g. 9830123456"
                        value={formData.mobile}
                        onChange={(e) => handleFieldChange('mobile', e.target.value)}
                        onBlur={() => handleBlur('mobile')}
                        className={inputBaseClass(Boolean(errors.mobile))}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="enroll-field-email" className={labelClass}>
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="e.g. student@example.com"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <label htmlFor="enroll-field-dob" className={labelClass}>
                        Date of Birth <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-dob"
                        type="date"
                        required
                        min={MIN_DOB}
                        max={todayISO}
                        value={formData.dob}
                        onChange={(e) => handleFieldChange('dob', e.target.value)}
                        onBlur={() => handleBlur('dob')}
                        style={{ colorScheme: isDarkMode ? 'dark' : 'light' }}
                        className={inputBaseClass(Boolean(errors.dob))}
                      />
                      {errors.dob && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.dob}
                        </p>
                      )}
                    </div>

                    {/* Age (Auto-filled) */}
                    <div>
                      <label htmlFor="enroll-field-age" className={labelClass}>
                        Age (Years) <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-age"
                        type="text"
                        readOnly
                        required
                        placeholder="Auto-filled from Date of Birth"
                        value={formData.age}
                        className={inputBaseClass(Boolean(errors.age), true)}
                      />
                      {errors.age ? (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.age}
                        </p>
                      ) : (
                        <p
                          className={`mt-1 text-[10.5px] sm:text-[11px] ${
                            isDarkMode ? 'text-gray-400' : 'text-[#6b7280]'
                          }`}
                        >
                          Automatically calculated from your Date of Birth
                        </p>
                      )}
                    </div>

                    {/* Gender Dropdown */}
                    <div>
                      <label htmlFor="enroll-field-gender" className={labelClass}>
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="enroll-field-gender"
                        required
                        value={formData.gender}
                        onChange={(e) => handleFieldChange('gender', e.target.value)}
                        onBlur={() => handleBlur('gender')}
                        className={inputBaseClass(Boolean(errors.gender))}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                      {errors.gender && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.gender}
                        </p>
                      )}
                    </div>

                    {/* Religion */}
                    <div>
                      <label htmlFor="enroll-field-religion" className={labelClass}>
                        Religion <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-religion"
                        type="text"
                        required
                        placeholder="Enter Religion"
                        value={formData.religion}
                        onChange={(e) => handleFieldChange('religion', e.target.value)}
                        onBlur={() => handleBlur('religion')}
                        className={inputBaseClass(Boolean(errors.religion))}
                      />
                      {errors.religion && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.religion}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 2: FAMILY & OCCUPATION */}
                <div>
                  <h3 className={sectionTitleClass}>Family & Background</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Father's Name */}
                    <div>
                      <label htmlFor="enroll-field-fatherName" className={labelClass}>
                        Father&apos;s Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-fatherName"
                        type="text"
                        required
                        placeholder="Enter Father's Name"
                        value={formData.fatherName}
                        onChange={(e) => handleFieldChange('fatherName', e.target.value)}
                        onBlur={() => handleBlur('fatherName')}
                        className={inputBaseClass(Boolean(errors.fatherName))}
                      />
                      {errors.fatherName && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.fatherName}
                        </p>
                      )}
                    </div>

                    {/* Mother's Name */}
                    <div>
                      <label htmlFor="enroll-field-motherName" className={labelClass}>
                        Mother&apos;s Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-motherName"
                        type="text"
                        required
                        placeholder="Enter Mother's Name"
                        value={formData.motherName}
                        onChange={(e) => handleFieldChange('motherName', e.target.value)}
                        onBlur={() => handleBlur('motherName')}
                        className={inputBaseClass(Boolean(errors.motherName))}
                      />
                      {errors.motherName && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.motherName}
                        </p>
                      )}
                    </div>

                    {/* Occupation */}
                    <div className="sm:col-span-2">
                      <label htmlFor="enroll-field-occupation" className={labelClass}>
                        Occupation <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-occupation"
                        type="text"
                        required
                        placeholder="e.g. Student, Software Engineer, Business, Homemaker"
                        value={formData.occupation}
                        onChange={(e) => handleFieldChange('occupation', e.target.value)}
                        onBlur={() => handleBlur('occupation')}
                        className={inputBaseClass(Boolean(errors.occupation))}
                      />
                      {errors.occupation && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.occupation}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 3: ADDRESS DETAILS */}
                <div>
                  <h3 className={sectionTitleClass}>Residential Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Address */}
                    <div className="sm:col-span-2">
                      <label htmlFor="enroll-field-address" className={labelClass}>
                        Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-address"
                        type="text"
                        required
                        autoComplete="street-address"
                        placeholder="House / Flat No., Street, Locality, Landmark"
                        value={formData.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        onBlur={() => handleBlur('address')}
                        className={inputBaseClass(Boolean(errors.address))}
                      />
                      {errors.address && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* City/Village */}
                    <div>
                      <label htmlFor="enroll-field-cityVillage" className={labelClass}>
                        City/Village <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-cityVillage"
                        type="text"
                        required
                        autoComplete="address-level2"
                        placeholder="Enter City or Village"
                        value={formData.cityVillage}
                        onChange={(e) => handleFieldChange('cityVillage', e.target.value)}
                        onBlur={() => handleBlur('cityVillage')}
                        className={inputBaseClass(Boolean(errors.cityVillage))}
                      />
                      {errors.cityVillage && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.cityVillage}
                        </p>
                      )}
                    </div>

                    {/* Pincode */}
                    <div>
                      <label htmlFor="enroll-field-pincode" className={labelClass}>
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-field-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        autoComplete="postal-code"
                        placeholder="6-digit Pincode"
                        value={formData.pincode}
                        onChange={(e) => handleFieldChange('pincode', e.target.value)}
                        onBlur={() => handleBlur('pincode')}
                        className={inputBaseClass(Boolean(errors.pincode))}
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.pincode}
                        </p>
                      )}
                    </div>

                    {/* State Dropdown */}
                    <div className="sm:col-span-2">
                      <label htmlFor="enroll-field-state" className={labelClass}>
                        State / Union Territory <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="enroll-field-state"
                        required
                        value={formData.state}
                        onChange={(e) => handleFieldChange('state', e.target.value)}
                        onBlur={() => handleBlur('state')}
                        className={inputBaseClass(Boolean(errors.state))}
                      >
                        <option value="">Select State / Union Territory</option>
                        {INDIAN_STATES_AND_UTS.map((stateName) => (
                          <option key={stateName} value={stateName}>
                            {stateName}
                          </option>
                        ))}
                      </select>
                      {errors.state && (
                        <p className="mt-1 text-[11px] sm:text-xs text-red-500 font-medium">
                          {errors.state}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p
                    className={`flex items-center gap-1.5 text-[11px] sm:text-xs ${
                      isDarkMode ? 'text-gray-400' : 'text-[#6b7280]'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Your details are submitted securely for course admission.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm sm:text-base font-bold transition-all duration-300 shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      isDarkMode
                        ? 'bg-[#f0fe4f] text-[#05080f] hover:bg-[#f6ff70]'
                        : 'text-white hover:brightness-105'
                    }`}
                    style={
                      !isDarkMode
                        ? { background: 'linear-gradient(135deg, #FF0000 0%, #A30000 100%)' }
                        : undefined
                    }
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>
                      {isSubmitting
                        ? 'Submitting Enrollment...'
                        : course.isFree
                          ? 'Complete Free Enrollment'
                          : `Submit Enrollment (${course.fee})`}
                    </span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
