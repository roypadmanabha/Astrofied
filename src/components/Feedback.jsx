import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Send, CheckCircle, AlertCircle, ShieldCheck, RefreshCw, Search, ChevronDown } from 'lucide-react';
import emailjs from '@emailjs/browser';
emailjs.init('wOEMDGNTN7YJ4O9rb');

const countryCodes = [
    { code: '+93', flag: '🇦🇫', name: 'Afghanistan' },
    { code: '+355', flag: '🇦🇱', name: 'Albania' },
    { code: '+213', flag: '🇩🇿', name: 'Algeria' },
    { code: '+376', flag: '🇦🇩', name: 'Andorra' },
    { code: '+244', flag: '🇦🇴', name: 'Angola' },
    { code: '+1', flag: '🇦🇬', name: 'Antigua and Barbuda' },
    { code: '+54', flag: '🇦🇷', name: 'Argentina' },
    { code: '+374', flag: '🇦🇲', name: 'Armenia' },
    { code: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: '+43', flag: '🇦🇹', name: 'Austria' },
    { code: '+994', flag: '🇦🇿', name: 'Azerbaijan' },
    { code: '+1', flag: '🇧🇸', name: 'Bahamas' },
    { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
    { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
    { code: '+1', flag: '🇧🇧', name: 'Barbados' },
    { code: '+375', flag: '🇧🇾', name: 'Belarus' },
    { code: '+32', flag: '🇧🇪', name: 'Belgium' },
    { code: '+501', flag: '🇧🇿', name: 'Belize' },
    { code: '+229', flag: '🇧🇯', name: 'Benin' },
    { code: '+975', flag: '🇧🇹', name: 'Bhutan' },
    { code: '+591', flag: '🇧🇴', name: 'Bolivia' },
    { code: '+387', flag: '🇧🇦', name: 'Bosnia and Herzegovina' },
    { code: '+267', flag: '🇧🇼', name: 'Botswana' },
    { code: '+55', flag: '🇧🇷', name: 'Brazil' },
    { code: '+673', flag: '🇧🇳', name: 'Brunei' },
    { code: '+359', flag: '🇧🇬', name: 'Bulgaria' },
    { code: '+226', flag: '🇧🇫', name: 'Burkina Faso' },
    { code: '+257', flag: '🇧🇮', name: 'Burundi' },
    { code: '+855', flag: '🇰🇭', name: 'Cambodia' },
    { code: '+237', flag: '🇨🇲', name: 'Cameroon' },
    { code: '+1', flag: '🇨🇦', name: 'Canada' },
    { code: '+238', flag: '🇨🇻', name: 'Cape Verde' },
    { code: '+236', flag: '🇨🇫', name: 'Central African Republic' },
    { code: '+235', flag: '🇹🇩', name: 'Chad' },
    { code: '+56', flag: '🇨🇱', name: 'Chile' },
    { code: '+86', flag: '🇨🇳', name: 'China' },
    { code: '+57', flag: '🇨🇴', name: 'Colombia' },
    { code: '+269', flag: '🇰🇲', name: 'Comoros' },
    { code: '+242', flag: '🇨🇬', name: 'Congo' },
    { code: '+506', flag: '🇨🇷', name: 'Costa Rica' },
    { code: '+385', flag: '🇭🇷', name: 'Croatia' },
    { code: '+53', flag: '🇨🇺', name: 'Cuba' },
    { code: '+357', flag: '🇨🇾', name: 'Cyprus' },
    { code: '+420', flag: '🇨🇿', name: 'Czech Republic' },
    { code: '+45', flag: '🇩🇰', name: 'Denmark' },
    { code: '+253', flag: '🇩🇯', name: 'Djibouti' },
    { code: '+1', flag: '🇩🇲', name: 'Dominica' },
    { code: '+1', flag: '🇩🇴', name: 'Dominican Republic' },
    { code: '+593', flag: '🇪🇨', name: 'Ecuador' },
    { code: '+20', flag: '🇪🇬', name: 'Egypt' },
    { code: '+503', flag: '🇸🇻', name: 'El Salvador' },
    { code: '+240', flag: '🇬🇶', name: 'Equatorial Guinea' },
    { code: '+291', flag: '🇪🇷', name: 'Eritrea' },
    { code: '+372', flag: '🇪🇪', name: 'Estonia' },
    { code: '+251', flag: '🇪🇹', name: 'Ethiopia' },
    { code: '+679', flag: '🇫🇯', name: 'Fiji' },
    { code: '+358', flag: '🇫🇮', name: 'Finland' },
    { code: '+33', flag: '🇫🇷', name: 'France' },
    { code: '+241', flag: '🇬🇦', name: 'Gabon' },
    { code: '+220', flag: '🇬🇲', name: 'Gambia' },
    { code: '+995', flag: '🇬🇪', name: 'Georgia' },
    { code: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: '+233', flag: '🇬🇭', name: 'Ghana' },
    { code: '+30', flag: '🇬🇷', name: 'Greece' },
    { code: '+1', flag: '🇬🇩', name: 'Grenada' },
    { code: '+502', flag: '🇬🇹', name: 'Guatemala' },
    { code: '+224', flag: '🇬🇳', name: 'Guinea' },
    { code: '+245', flag: '🇬🇼', name: 'Guinea-Bissau' },
    { code: '+592', flag: '🇬🇾', name: 'Guyana' },
    { code: '+509', flag: '🇭🇹', name: 'Haiti' },
    { code: '+504', flag: '🇭🇳', name: 'Honduras' },
    { code: '+36', flag: '🇭🇺', name: 'Hungary' },
    { code: '+354', flag: '🇮🇸', name: 'Iceland' },
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
    { code: '+98', flag: '🇮🇷', name: 'Iran' },
    { code: '+964', flag: '🇮🇶', name: 'Iraq' },
    { code: '+353', flag: '🇮🇪', name: 'Ireland' },
    { code: '+972', flag: '🇮🇱', name: 'Israel' },
    { code: '+39', flag: '🇮🇹', name: 'Italy' },
    { code: '+1', flag: '🇯🇲', name: 'Jamaica' },
    { code: '+81', flag: '🇯🇵', name: 'Japan' },
    { code: '+962', flag: '🇯🇴', name: 'Jordan' },
    { code: '+7', flag: '🇰🇿', name: 'Kazakhstan' },
    { code: '+254', flag: '🇰🇪', name: 'Kenya' },
    { code: '+686', flag: '🇰🇮', name: 'Kiribati' },
    { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
    { code: '+996', flag: '🇰🇬', name: 'Kyrgyzstan' },
    { code: '+856', flag: '🇱🇦', name: 'Laos' },
    { code: '+371', flag: '🇱🇻', name: 'Latvia' },
    { code: '+961', flag: '🇱🇧', name: 'Lebanon' },
    { code: '+266', flag: '🇱🇸', name: 'Lesotho' },
    { code: '+231', flag: '🇱🇷', name: 'Liberia' },
    { code: '+218', flag: '🇱🇾', name: 'Libya' },
    { code: '+423', flag: '🇱🇮', name: 'Liechtenstein' },
    { code: '+370', flag: '🇱🇹', name: 'Lithuania' },
    { code: '+352', flag: '🇱🇺', name: 'Luxembourg' },
    { code: '+261', flag: '🇲🇬', name: 'Madagascar' },
    { code: '+265', flag: '🇲🇼', name: 'Malawi' },
    { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
    { code: '+960', flag: '🇲🇻', name: 'Maldives' },
    { code: '+223', flag: '🇲🇱', name: 'Mali' },
    { code: '+356', flag: '🇲🇹', name: 'Malta' },
    { code: '+692', flag: '🇲🇭', name: 'Marshall Islands' },
    { code: '+222', flag: '🇲🇷', name: 'Mauritania' },
    { code: '+230', flag: '🇲🇺', name: 'Mauritius' },
    { code: '+52', flag: '🇲🇽', name: 'Mexico' },
    { code: '+691', flag: '🇫🇲', name: 'Micronesia' },
    { code: '+373', flag: '🇲🇩', name: 'Moldova' },
    { code: '+377', flag: '🇲🇨', name: 'Monaco' },
    { code: '+976', flag: '🇲🇳', name: 'Mongolia' },
    { code: '+382', flag: '🇲🇪', name: 'Montenegro' },
    { code: '+212', flag: '🇲🇦', name: 'Morocco' },
    { code: '+258', flag: '🇲🇿', name: 'Mozambique' },
    { code: '+95', flag: '🇲🇲', name: 'Myanmar' },
    { code: '+264', flag: '🇳🇦', name: 'Namibia' },
    { code: '+674', flag: '🇳🇷', name: 'Nauru' },
    { code: '+976', flag: '🇳🇵', name: 'Nepal' },
    { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
    { code: '+64', flag: '🇳🇿', name: 'New Zealand' },
    { code: '+505', flag: '🇳🇮', name: 'Nicaragua' },
    { code: '+227', flag: '🇳🇪', name: 'Niger' },
    { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
    { code: '+47', flag: '🇳🇴', name: 'Norway' },
    { code: '+968', flag: '🇴🇲', name: 'Oman' },
    { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
    { code: '+680', flag: '🇵🇼', name: 'Palau' },
    { code: '+507', flag: '🇵🇦', name: 'Panama' },
    { code: '+675', flag: '🇵🇬', name: 'Papua New Guinea' },
    { code: '+595', flag: '🇵🇾', name: 'Paraguay' },
    { code: '+51', flag: '🇵🇪', name: 'Peru' },
    { code: '+63', flag: '🇵🇭', name: 'Philippines' },
    { code: '+48', flag: '🇵🇱', name: 'Poland' },
    { code: '+351', flag: '🇵🇹', name: 'Portugal' },
    { code: '+974', flag: '🇶🇦', name: 'Qatar' },
    { code: '+40', flag: '🇷🇴', name: 'Romania' },
    { code: '+7', flag: '🇷🇺', name: 'Russia' },
    { code: '+250', flag: '🇷🇼', name: 'Rwanda' },
    { code: '+1', flag: '🇰🇳', name: 'Saint Kitts and Nevis' },
    { code: '+1', flag: '🇱🇨', name: 'Saint Lucia' },
    { code: '+1', flag: '🇻🇨', name: 'Saint Vincent and the Grenadines' },
    { code: '+685', flag: '🇼🇸', name: 'Samoa' },
    { code: '+378', flag: '🇸🇲', name: 'San Marino' },
    { code: '+239', flag: '🇸🇹', name: 'Sao Tome and Principe' },
    { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
    { code: '+221', flag: '🇸🇳', name: 'Senegal' },
    { code: '+381', flag: '🇷🇸', name: 'Serbia' },
    { code: '+248', flag: '🇸🇨', name: 'Seychelles' },
    { code: '+232', flag: '🇸🇱', name: 'Sierra Leone' },
    { code: '+65', flag: '🇸🇬', name: 'Singapore' },
    { code: '+421', flag: '🇸🇰', name: 'Slovakia' },
    { code: '+386', flag: '🇸🇮', name: 'Slovenia' },
    { code: '+677', flag: '🇸🇧', name: 'Solomon Islands' },
    { code: '+252', flag: '🇸🇴', name: 'Somalia' },
    { code: '+27', flag: '🇿🇦', name: 'South Africa' },
    { code: '+82', flag: '🇰🇷', name: 'South Korea' },
    { code: '+211', flag: '🇸🇸', name: 'South Sudan' },
    { code: '+34', flag: '🇪🇸', name: 'Spain' },
    { code: '+94', flag: '🇱🇰', name: 'Sri Lanka' },
    { code: '+249', flag: '🇸🇩', name: 'Sudan' },
    { code: '+597', flag: '🇸🇷', name: 'Suriname' },
    { code: '+268', flag: '🇸🇿', name: 'Swaziland' },
    { code: '+46', flag: '🇸🇪', name: 'Sweden' },
    { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
    { code: '+963', flag: '🇸🇾', name: 'Syria' },
    { code: '+886', flag: '🇹🇼', name: 'Taiwan' },
    { code: '+992', flag: '🇹🇯', name: 'Tajikistan' },
    { code: '+255', flag: '🇹🇿', name: 'Tanzania' },
    { code: '+66', flag: '🇹🇭', name: 'Thailand' },
    { code: '+670', flag: '🇹🇱', name: 'Timor-Leste' },
    { code: '+228', flag: '🇹🇬', name: 'Togo' },
    { code: '+676', flag: '🇹🇴', name: 'Tonga' },
    { code: '+1', flag: '🇹🇹', name: 'Trinidad and Tobago' },
    { code: '+216', flag: '🇹🇳', name: 'Tunisia' },
    { code: '+90', flag: '🇹🇷', name: 'Turkey' },
    { code: '+993', flag: '🇹🇲', name: 'Turkmenistan' },
    { code: '+688', flag: '🇹🇻', name: 'Tuvalu' },
    { code: '+256', flag: '🇺🇬', name: 'Uganda' },
    { code: '+380', flag: '🇺🇦', name: 'Ukraine' },
    { code: '+971', flag: '🇦🇪', name: 'United Arab Emirates' },
    { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
    { code: '+1', flag: '🇺🇸', name: 'United States' },
    { code: '+598', flag: '🇺🇾', name: 'Uruguay' },
    { code: '+998', flag: '🇺🇿', name: 'Uzbekistan' },
    { code: '+678', flag: '🇻🇺', name: 'Vanuatu' },
    { code: '+58', flag: '🇻🇪', name: 'Venezuela' },
    { code: '+84', flag: '🇻🇳', name: 'Vietnam' },
    { code: '+967', flag: '🇾🇪', name: 'Yemen' },
    { code: '+260', flag: '🇿🇲', name: 'Zambia' },
    { code: '+263', flag: '🇿🇼', name: 'Zimbabwe' },
];

export default function Feedback() {
    const { isDarkMode } = useTheme();
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', mobile: '', countryCode: '+91', message: '' });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // idle, loading, success, error, duplicate, otp_sent, otp_error
    const [step, setStep] = useState('form'); // form, verify
    const [userOtp, setUserOtp] = useState(['', '', '', '', '', '']);
    const [generatedOtp, setGeneratedOtp] = useState('');
    const [isMobile, setIsMobile] = useState(false);
    const otpRefs = useRef([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef(null);



    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredCountryCodes = countryCodes.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.code.includes(searchQuery)
    );

    const validateField = (name, value) => {
        let error = "";
        const nameRegex = /^[A-Za-z]*$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        switch (name) {
            case 'firstName':
                if (!nameRegex.test(value)) error = "Alphabets only allowed";
                else if (value.length > 0 && value.length < 2) error = "Min 2 characters required";
                else if (value.length === 0) error = "Required";
                break;
            case 'lastName':
                if (!nameRegex.test(value)) error = "Alphabets only allowed";
                else if (value.length === 0) error = "Required";
                break;
            case 'email':
                if (value.length > 0 && !emailRegex.test(value)) error = "Invalid email format";
                else if (value.length === 0) error = "Required";
                break;
            case 'mobile':
                if (value.length > 0 && value.length < 10) error = "Exactly 10 digits required";
                else if (value.length === 0) error = "Required";
                break;
            case 'message':
                const messageRegex = /^[A-Za-z\s,.-]*$/;
                if (!messageRegex.test(value)) error = "Only alphabets, spaces and , . - allowed";
                else if (value.length === 0) error = "Required";
                break;
            default:
                break;
        }
        return error;
    };




    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'message' && value.length > 87) return;

        let processedValue = value;
        if (name === 'mobile') {
            processedValue = value.replace(/\D/g, '').slice(0, 10);
        } else if (name === 'firstName' || name === 'lastName') {
            const noSpaces = value.replace(/\s/g, '');
            processedValue = noSpaces.charAt(0).toUpperCase() + noSpaces.slice(1);
        } else if (name === 'message') {
            processedValue = value.charAt(0).toUpperCase() + value.slice(1);
        } else if (name === 'email') {
            processedValue = value.toLowerCase();
        }

        setFormData({ ...formData, [name]: processedValue });

        const error = validateField(name, processedValue);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const mobile = formData.mobile;
        const sequential = "1234567890";
        const reverseSequential = "0987654321";
        const altReverseSequential = "9876543210";
        const repetitive = /^(\d)\1{9}$/;

        if (mobile === sequential || mobile === reverseSequential || mobile === altReverseSequential || repetitive.test(mobile)) {
            setErrors(prev => ({ ...prev, mobile: "Invalid number pattern" }));
            return;
        }

        setStatus('loading');

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(otp);

        try {
            setStep('verify');
            setStatus('otp_sent');

            const expirationTime = new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const templateParams = {
                first_name: String(formData.firstName),
                passcode: String(otp),
                time: String(expirationTime),
                to_email: String(formData.email.trim()),
                to_name: String(`${formData.firstName} ${formData.lastName}`),
                user_name: String(formData.firstName),
                otp_code: String(otp),
                message: String(otp)
            };

            emailjs.send(
                'service_zq8xq7z',
                'template_737ii74',
                templateParams
            ).then((res) => {
                console.log("EmailJS Success:", res.status, res.text);
            }).catch((err) => {
                console.error("EmailJS Error:", err);
                alert("OTP Send Failed: " + JSON.stringify(err));
            });
        } catch (error) {
            console.error("Submission Error:", error);
            setStatus('error');
        }
    };

    const handleVerifyOtp = async (e) => {
        if (e) e.preventDefault();
        
        if (status === 'loading' || status === 'success') return;

        const enteredOtp = userOtp.join('');
        if (enteredOtp.length !== 6) return;

        if (enteredOtp !== generatedOtp) {
            setStatus('otp_error');
            // Refresh on spot with no delay as requested
            window.location.reload();
            return;
        }

        // Correct OTP sequence:
        // 1. Show success status immediately
        setStatus('success');

        try {
            // 2. Parallelly send to Google Sheets and send Auto-Reply
            const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwhzlC8sga75cOl2p5rfY0G34foFIFpXwNwN1GpHvQf5HHxjFaVHiX1qmM6R47bU63B/exec";
            
            const googleSheetPromise = fetch(GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    mobile: formData.mobile, // Only 10-digit number
                    message: formData.message
                }),
            });

            const emailJsPromise = emailjs.send(
                'service_zq8xq7z',
                'template_0r8nxcz',
                {
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    email: formData.email
                }
            );

            await Promise.all([googleSheetPromise, emailJsPromise]);
            console.log("Feedback stored in Google Sheets and auto-reply sent.");

            // Reset form after 3 seconds to show success state
            setTimeout(() => {
                setStep('form');
                setFormData({ firstName: '', lastName: '', email: '', mobile: '', countryCode: '+91', message: '' });
                setUserOtp(['', '', '', '', '', '']);
                setGeneratedOtp('');
                setStatus('idle');
            }, 3000);

        } catch (error) {
            console.error("Submission Error:", error);
        }
    };

    return (
        <section id="feedback" className={`py-10 sm:py-14 md:py-16 lg:py-18 xl:py-20 relative overflow-hidden ${isDarkMode ? 'bg-transparent' : 'bg-white'}`}>
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-x-8 lg:gap-x-12 xl:gap-x-16 gap-y-8 sm:gap-y-10 items-start lg:items-center justify-between">
                    <motion.div
                        initial={{ opacity: 0.8, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-full lg:w-5/12 lg:pt-8 text-center lg:text-left"
                    >
                        <h2
                            className={`text-3xl sm:text-5xl lg:text-7xl font-bold mb-4 sm:mb-8 font-mulish leading-[1.15] sm:leading-[1.1] transition-colors ${isDarkMode ? 'text-white' : 'text-[#A30000]'}`}
                        >
                            We Value <span className={isDarkMode ? 'text-white' : 'text-black'}>Your <br className="hidden lg:block" /> Feedback</span>
                        </h2>
                        <p className={`text-base sm:text-xl lg:text-2xl opacity-80 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-black'}`}>
                            Your insights help us improve and serve you better. Share your experience with <span className="brand-text">Astrofied</span>!
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0.8, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className={`w-full lg:w-6/12 rounded-2xl sm:rounded-3xl p-4 sm:p-7 lg:p-8 shadow-xl sm:shadow-2xl border relative ${isDarkMode ? 'border-white/20 !bg-transparent' : 'glass border-[#A30000]/20 !bg-[#f5f5dd]'
                            }`}
                    >
                        <AnimatePresence mode="wait">
                            {status === 'duplicate' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl bg-red-100 border border-red-200 text-red-700 flex items-center gap-3">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm font-medium">Feedback already sent with this email. Try another one.</span>
                                </motion.div>
                            )}
                            {status === 'otp_error' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl bg-red-100 border border-red-200 text-red-700 flex items-center gap-3">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm font-medium">Wrong OTP! Refreshing the page...</span>
                                </motion.div>
                            )}
                            {status === 'success' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl bg-green-100 border border-green-200 text-green-700 flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm font-medium">Thank you! Your verified feedback has been shared successfully.</span>
                                </motion.div>
                            )}
                            {status === 'otp_sent' && step === 'verify' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl bg-blue-100 border border-blue-200 text-blue-700 flex items-center gap-3">
                                    <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm font-medium">An OTP has been sent to {formData.email}. Please verify to proceed.</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {step === 'form' ? (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 sm:gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className={`text-[11px] sm:text-xs font-bold ml-1 uppercase tracking-wider ${isDarkMode ? 'text-white/70' : 'text-[#A30000]/70'}`}>Full Name</label>
                                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                                        <div className="flex flex-col gap-1">
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                                placeholder="First Name"
                                                className={`w-full px-3.5 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all ${isDarkMode
                                                    ? 'border-white/20 hover:border-white/35 text-white placeholder-white/40 focus:ring-gold/20 focus:border-gold'
                                                    : 'border-black/20 hover:border-black/35 text-gray-900 placeholder-stone-400 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                    } ${errors.firstName ? '!border-red-500' : ''}`}
                                            />
                                            {errors.firstName && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.firstName}</span>}
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                                placeholder="Last Name"
                                                className={`w-full px-3.5 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all ${isDarkMode
                                                    ? 'border-white/20 hover:border-white/35 text-white placeholder-white/40 focus:ring-gold/20 focus:border-gold'
                                                    : 'border-black/20 hover:border-black/35 text-gray-900 placeholder-stone-400 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                    } ${errors.lastName ? '!border-red-500' : ''}`}
                                            />
                                            {errors.lastName && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.lastName}</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className={`text-[11px] sm:text-xs font-bold ml-1 uppercase tracking-wider ${isDarkMode ? 'text-white/70' : 'text-[#A30000]/70'}`}>Email</label>
                                    <div className="flex flex-col gap-1">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your Mail Id"
                                            className={`w-full px-3.5 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all ${isDarkMode
                                                ? 'border-white/20 hover:border-white/35 text-white placeholder-white/40 focus:ring-gold/20 focus:border-gold'
                                                : 'border-black/20 hover:border-black/35 text-gray-900 placeholder-stone-400 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                } ${errors.email ? '!border-red-500' : ''}`}
                                        />
                                        {errors.email && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.email}</span>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className={`text-[11px] sm:text-xs font-bold ml-1 uppercase tracking-wider ${isDarkMode ? 'text-white/70' : 'text-[#A30000]/70'}`}>Phone Number</label>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex gap-2">
                                            <div className="relative" ref={dropdownRef}>
                                                <button
                                                    type="button"
                                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                                    className={`w-20 sm:w-28 px-2.5 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all flex items-center justify-between gap-1 sm:gap-2 ${isDarkMode
                                                        ? 'border-white/20 hover:border-white/35 text-white focus:ring-gold/20 focus:border-gold'
                                                        : 'border-black/20 hover:border-black/35 text-gray-900 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                        }`}
                                                >
                                                    <span className="truncate text-xs sm:text-sm font-semibold">{formData.countryCode}</span>
                                                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                                </button>

                                                <AnimatePresence>
                                                    {isDropdownOpen && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                            animate={{ opacity: 1, y: 5, scale: 1 }}
                                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                            className={`absolute left-0 top-full z-50 w-64 sm:w-72 rounded-2xl border shadow-2xl overflow-hidden backdrop-blur-xl ${isDarkMode
                                                                ? 'bg-[#1a1a1a] border-white/20 text-white'
                                                                : 'bg-white border-black/10 text-gray-900'
                                                                }`}
                                                        >
                                                            <div className={`p-3 border-b ${isDarkMode ? 'border-white/10' : 'border-black/5'}`}>
                                                                <div className="relative">
                                                                    <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`} />
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Search country..."
                                                                        value={searchQuery}
                                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                                        className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border-none focus:ring-1 focus:ring-gold outline-none ${isDarkMode
                                                                            ? 'bg-white/5 text-white placeholder-white/40'
                                                                            : 'bg-gray-100 text-gray-900 placeholder-gray-500'
                                                                            }`}
                                                                        onClick={(e) => e.stopPropagation()}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="max-h-60 overflow-y-auto custom-scrollbar">
                                                                {filteredCountryCodes.map((c) => (
                                                                    <button
                                                                        key={c.code + c.name}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setFormData({ ...formData, countryCode: c.code });
                                                                            setIsDropdownOpen(false);
                                                                            setSearchQuery('');
                                                                        }}
                                                                        className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-3 transition-colors ${isDarkMode
                                                                            ? 'hover:bg-white/10'
                                                                            : 'hover:bg-black/5'
                                                                            } ${formData.countryCode === c.code ? (isDarkMode ? 'bg-white/10 text-gold' : 'bg-black/5 text-[#A30000]') : ''}`}
                                                                    >
                                                                        <span className="text-lg">{c.flag}</span>
                                                                        <span className="flex-1 truncate">{c.name}</span>
                                                                        <span className={`text-xs font-bold ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>{c.code}</span>
                                                                    </button>
                                                                ))}
                                                                {filteredCountryCodes.length === 0 && (
                                                                    <div className="p-4 text-center text-sm text-gray-500">No results found</div>
                                                                )}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            <input
                                                type="tel"
                                                name="mobile"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                required
                                                maxLength={10}
                                                placeholder="Mobile Number"
                                                className={`flex-1 min-w-0 px-3.5 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all ${isDarkMode
                                                    ? 'border-white/20 hover:border-white/35 text-white placeholder-white/40 focus:ring-gold/20 focus:border-gold'
                                                    : 'border-black/20 hover:border-black/35 text-gray-900 placeholder-stone-400 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                    } ${errors.mobile ? '!border-red-500' : ''}`}
                                            />
                                        </div>
                                        {errors.mobile && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.mobile}</span>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className={`text-[11px] sm:text-xs font-bold ml-1 uppercase tracking-wider ${isDarkMode ? 'text-white/70' : 'text-[#A30000]/70'}`}>Comments</label>
                                    <div className="flex flex-col gap-1">
                                        <div className="relative">
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={3}
                                                maxLength={87}
                                                placeholder="Write your feedback..."
                                                className={`w-full px-3.5 sm:px-5 py-2.5 sm:py-3 pb-6 text-sm sm:text-base rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all overflow-hidden resize-none ${isDarkMode
                                                    ? 'border-white/20 hover:border-white/35 text-white placeholder-white/40 focus:ring-gold/20 focus:border-gold'
                                                    : 'border-black/20 hover:border-black/35 text-gray-900 placeholder-stone-400 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                    } ${errors.message ? '!border-red-500' : ''}`}
                                            ></textarea>
                                            <div className={`absolute bottom-2 right-3 text-[10px] font-bold ${isDarkMode ? 'text-white/50' : 'text-[#A30000]/60'}`}>
                                                {formData.message.length}/87
                                            </div>
                                        </div>
                                        {errors.message && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.message}</span>}
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={!Object.values(errors).some(e => e) ? { scale: 1.01 } : {}}
                                    whileTap={!Object.values(errors).some(e => e) ? { scale: 0.98 } : {}}
                                    disabled={status === 'loading' || Object.values(errors).some(e => e)}
                                    type="submit"
                                    className={`w-full py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base flex justify-center items-center gap-2 transition-all shadow-lg ${(status === 'loading' || Object.values(errors).some(e => e)) ? 'opacity-50 cursor-not-allowed grayscale' : ''
                                        } ${isDarkMode
                                            ? 'bg-white text-black border border-transparent hover:bg-[#f0fe4f] hover:text-black shadow-white/10 hover:shadow-gold/20'
                                            : 'bg-[#a30000] text-white border border-transparent hover:bg-white hover:text-[#a30000] hover:border-[#a30000] shadow-[#A30000]/30'
                                        }`}
                                >
                                    {status === 'loading' ? 'Processing...' : 'Send Feedback'}
                                    {status !== 'loading' && <Send className="w-4 h-4 sm:w-5 sm:h-5" />}
                                </motion.button>
                                <p className={`text-[10px] sm:text-xs text-center mt-1 leading-normal ${isDarkMode ? 'text-white/80' : 'text-black/80'}`}>
                                    Note: This form is exclusively for clients who have already consulted with Astrofied. It is not a general feedback form.
                                </p>
                            </form>
                        ) : (
                            <motion.form
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onSubmit={handleVerifyOtp}
                                className="flex flex-col gap-6"
                            >
                                <div className="text-center mb-2">
                                    <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Verify your Email</h3>
                                    <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-black/80'}`}>Enter the 6-digit code sent to your mail</p>
                                </div>

                                <div className="flex justify-center gap-1.5 sm:gap-3">
                                    {[0, 1, 2, 3, 4, 5].map((index) => (
                                        <input
                                            key={index}
                                            ref={(el) => (otpRefs.current[index] = el)}
                                            type="text"
                                            maxLength={1}
                                            value={userOtp[index]}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '').slice(-1);
                                                const newOtp = [...userOtp];
                                                newOtp[index] = val;
                                                setUserOtp(newOtp);
                                                
                                                if (val && index < 5) {
                                                    otpRefs.current[index + 1].focus();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Backspace' && !userOtp[index] && index > 0) {
                                                    otpRefs.current[index - 1].focus();
                                                }
                                            }}
                                            onPaste={(e) => {
                                                e.preventDefault();
                                                const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('');
                                                if (pastedData.length > 0) {
                                                    const newOtp = [...userOtp];
                                                    pastedData.forEach((char, i) => {
                                                        if (i < 6) newOtp[i] = char;
                                                    });
                                                    setUserOtp(newOtp);
                                                    const nextFocus = Math.min(pastedData.length, 5);
                                                    otpRefs.current[nextFocus]?.focus();
                                                }
                                            }}
                                            className={`w-9 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all ${isDarkMode
                                                ? 'border-white/20 hover:border-white/35 text-white focus:ring-gold/20 focus:border-gold'
                                                : 'border-black/20 hover:border-black/35 text-gray-900 focus:ring-[#A30000]/20 focus:border-[#A30000]'
                                                } ${status === 'otp_error' ? '!border-red-500' : ''}`}
                                        />
                                    ))}
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={userOtp.some(d => !d) || status === 'loading' || status === 'success' || status === 'otp_error'}
                                    className={`w-full py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed ${isDarkMode
                                        ? 'bg-white text-black hover:bg-[#f0fe4f] hover:text-black shadow-white/10 hover:shadow-gold/20'
                                        : 'bg-[#A30000] text-white hover:bg-white hover:text-[#A30000] shadow-[#A30000]/30'
                                        }`}
                                >
                                    {status === 'loading' ? 'Verifying...' : 'Verify OTP'}
                                    {status !== 'loading' && <CheckCircle className="w-5 h-5" />}
                                </motion.button>

                                <div className="text-center">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep('form');
                                            setUserOtp(['', '', '', '', '', '']);
                                            setStatus('idle');
                                        }}
                                        className={`text-sm font-bold flex items-center justify-center gap-2 transition-colors ${isDarkMode ? 'text-gold/60 hover:text-gold' : 'text-[#A30000]/60 hover:text-[#A30000]'
                                            }`}
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                        Back to Edit
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
