import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { searchResult } from '../api';
import universityLogo from '../assets/university-logo.png';
import watermarkLogo from '../assets/watermark-logo.png';

const Home = () => {
    const [rollNumber, setRollNumber] = useState('');
    const [semester, setSemester] = useState('1');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaText, setCaptchaText] = useState('');
    const [captchaResult, setCaptchaResult] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const generateCaptcha = () => {
        const n1 = Math.floor(Math.random() * 9) + 1;
        const n2 = Math.floor(Math.random() * 9) + 1;
        setCaptchaText(`${n1} + ${n2}`);
        setCaptchaResult((n1 + n2).toString());
    };

    React.useEffect(() => {
        generateCaptcha();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        setError('');

        if (!rollNumber.trim()) {
            setError('Register Number is required.');
            return;
        }

        // Trim input to prevent space-related failures
        if (captchaInput.trim() !== captchaResult) {
            setError('Incorrect answer. Please try again.');
            generateCaptcha();
            setCaptchaInput('');
            return;
        }

        setLoading(true);
        try {
            const res = await searchResult(rollNumber.trim(), semester);
            sessionStorage.setItem('savedResult', JSON.stringify(res.data));
            navigate('/result', { state: { result: res.data } });
        } catch (err) {
            console.error("Search Error:", err);
            setError(err.response?.data?.message || 'No record found for this Register Number.');
            generateCaptcha();
            setCaptchaInput('');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative font-sans bg-slate-900 min-h-screen">
            <style>
                {`
                    @keyframes fadeUp {
                        from { opacity: 0; transform: translateY(40px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    @keyframes float {
                        0% { transform: translateY(0); }
                        50% { transform: translateY(-12px); }
                        100% { transform: translateY(0); }
                    }
                    html { scroll-behavior: smooth; }
                `}
            </style>

            {/* VIDEO BACKGROUND */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <iframe
                    src="https://www.youtube.com/embed/IFfc3ev_5dg?autoplay=1&mute=1&loop=1&playlist=IFfc3ev_5dg&controls=0&showinfo=0&modestbranding=1"
                    className="w-[177vw] h-[100vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-[1.3]"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                ></iframe>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/75 -z-10"></div>
            </div>

            {/* NAVBAR */}
            <div className="fixed top-0 w-full z-50 flex justify-between items-center px-[20px] md:px-[60px] py-[15px] bg-black/60 backdrop-blur-[12px] text-white">
                <div className="flex items-center gap-[12px]">
                    <img
                        src={universityLogo}
                        alt="Takshashila Logo"
                        className="h-[50px] md:h-[65px] w-auto block"
                    />
                </div>
                <div className="hidden md:flex items-center">
                    <a href="#" className="ml-[30px] no-underline text-white text-[14px] transition-colors duration-300 hover:text-[#f15a29]">Home</a>
                    <a href="#result" className="ml-[30px] no-underline text-white text-[14px] transition-colors duration-300 hover:text-[#f15a29]">Results</a>
                    <a href="#" className="ml-[30px] no-underline text-white text-[14px] transition-colors duration-300 hover:text-[#f15a29]">Contact</a>
                </div>
            </div>

            {/* HERO SECTION */}
            <section className="relative z-10 h-screen flex justify-center items-center text-center text-white">
                <div className="max-w-[800px] p-[20px] flex flex-col items-center">
                    <img
                        src={universityLogo}
                        alt="Takshashila Logo"
                        className="h-[80px] md:h-[120px] w-auto mb-[25px] opacity-0"
                        style={{ filter: 'drop-shadow(0 0 25px rgba(241,90,41,0.7))', animation: 'float 4s ease-in-out infinite, fadeUp 1s ease forwards' }}
                    />
                    <h1 className="text-[32px] md:text-[48px] font-[800] opacity-0" style={{ animation: 'fadeUp 1.3s ease forwards' }}>
                        Student Result Portal
                    </h1>
                    <p className="mt-[15px] text-[18px] opacity-90" style={{ animation: 'fadeUp 1.6s ease forwards' }}>
                        Access your semester results securely and instantly
                    </p>
                    <a
                        href="#result"
                        className="mt-[30px] inline-block px-[40px] py-[15px] border-none rounded-[40px] bg-[#f15a29] text-white font-[600] cursor-pointer transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_15px_35px_rgba(241,90,41,0.6)] opacity-0"
                        style={{ animation: 'fadeUp 2s ease forwards' }}
                    >
                        View Result
                    </a>
                </div>
            </section>

            {/* RESULT SEARCH SECTION */}
            <section id="result" className="relative z-10 bg-white min-h-screen py-16 px-6 rounded-t-3xl md:rounded-t-[40px] shadow-2xl border-t-[6px] border-slate-100">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">

                    {/* Left Typography */}
                    <div className="lg:col-span-3 relative h-full flex flex-col justify-center">
                        {/* Background Watermark */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none opacity-[0.10]">
                            <img
                                src={universityLogo}
                                alt="University Watermark"
                                className="w-[650px] h-[650px] max-w-none object-contain"
                            />
                        </div>

                        <div className="relative z-10">
                            <img
                                src={watermarkLogo}
                                alt="Takshashila Logo"
                                className="h-48 lg:h-56 w-auto mb-10 object-contain drop-shadow-md"
                            />
                            <p className="text-[#f15a29] text-lg lg:text-xl font-black tracking-[0.25em] mb-3 uppercase drop-shadow-sm">
                                Examination Management System
                            </p>
                            <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tighter">
                                Access Your Official<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-400">Academic Records Securely</span>
                            </h2>
                            <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-xl font-medium">
                                Log in using your registered Student ID to view and download your authenticated semester results.<br />
                                All documents are digitally verified and securely generated by the university examination department.
                            </p>

                            <div className="space-y-4 text-sm bg-white/60 border border-slate-200/60 rounded-3xl p-6 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
                                {[
                                    ['ROLL NO', 'Your NetID format (e.g. 21CS001)'],
                                    ['CAPTCHA', 'Security verification required'],
                                    ['DOWNLOADS', 'PDF export available after login'],
                                ].map(([title, desc]) => (
                                    <div key={title} className="flex gap-4 items-center">
                                        <span className="text-[#f15a29] text-xs font-black min-w-[80px] text-right uppercase tracking-wider">{title}</span>
                                        <span className="text-slate-500 font-medium">{desc}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Login Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="lg:col-span-2 relative"
                    >
                        {/* Decorative background blur */}
                        <div className="absolute -inset-6 bg-[#f15a29]/10 rounded-[3rem] -z-10 blur-2xl"></div>

                        <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden border border-white/60 relative">
                            <div className="bg-slate-900 px-8 py-8 relative overflow-hidden rounded-t-[2.5rem]">
                                <h3 className="text-white font-extrabold text-xl relative z-10 tracking-wider">Portal Login</h3>
                                <p className="text-slate-400 text-sm mt-2 relative z-10 font-medium">Verify your student identity to continue</p>
                            </div>

                            <form onSubmit={handleSearch} className="p-6 space-y-5">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex gap-3 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-red-600 text-sm"
                                    >
                                        <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                                        <span className="font-medium">{error}</span>
                                    </motion.div>
                                )}

                                {/* NetID */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                    className="space-y-2"
                                >
                                    <label className="block text-xs font-bold text-[#f15a29] tracking-widest uppercase">
                                        NetID / Roll Number
                                    </label>
                                    <input
                                        type="text"
                                        value={rollNumber}
                                        onChange={e => setRollNumber(e.target.value)}
                                        placeholder="e.g. 21CS001"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 text-slate-900 text-sm focus:border-[#f15a29] focus:bg-white focus:shadow-[0_0_0_4px_rgba(241,90,41,0.1)] transition-all outline-none font-semibold placeholder:text-slate-300"
                                        required
                                    />
                                </motion.div>

                                {/* Semester */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3, duration: 0.4 }}
                                    className="space-y-2"
                                >
                                    <label className="block text-xs font-bold text-[#f15a29] tracking-widest uppercase">
                                        Semester Selection
                                    </label>
                                    <select
                                        value={semester}
                                        onChange={e => setSemester(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 text-slate-900 text-sm focus:border-[#f15a29] focus:bg-white focus:shadow-[0_0_0_4px_rgba(241,90,41,0.1)] transition-all outline-none font-semibold cursor-pointer"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                                            <option key={s} value={s}>Semester {s}</option>
                                        ))}
                                    </select>
                                </motion.div>

                                {/* Captcha */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4, duration: 0.4 }}
                                    className="space-y-2"
                                >
                                    <label className="block text-xs font-bold text-[#f15a29] tracking-widest uppercase">
                                        Security Check
                                    </label>
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            value={captchaInput}
                                            onChange={e => setCaptchaInput(e.target.value)}
                                            placeholder="Answer"
                                            className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 text-slate-900 text-sm focus:border-[#f15a29] focus:bg-white focus:shadow-[0_0_0_4px_rgba(241,90,41,0.1)] transition-all outline-none font-semibold placeholder:text-slate-300"
                                            required
                                        />
                                        <div className="flex items-center justify-center bg-orange-50/50 border-2 border-orange-100/50 rounded-xl px-5 select-none shrink-0 pointer-events-none">
                                            <span className="font-mono font-bold text-[#f15a29] text-lg tracking-wider">
                                                {captchaText}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={generateCaptcha}
                                        className="w-full text-right text-[10px] font-bold text-slate-400 hover:text-[#f15a29] uppercase tracking-wider transition-colors mt-2"
                                    >
                                        Generate new math problem
                                    </button>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5, duration: 0.4 }}
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#f15a29] hover:bg-[#d94a1d] text-white font-extrabold tracking-widest py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(241,90,41,0.25)] hover:shadow-[0_12px_25px_rgba(241,90,41,0.35)] hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:pointer-events-none mt-6 uppercase"
                                >
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                                    {loading ? 'Retrieving Records...' : 'Access Marksheet'}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
