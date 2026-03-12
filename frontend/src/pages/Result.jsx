import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/university-logo.png';
import watermark from '../assets/watermark-logo.png';
import './ResultPrint.css';

const grade_colors = {
    'A+': 'text-emerald-700 bg-emerald-50 border border-emerald-100',
    'S': 'text-emerald-700 bg-emerald-50 border border-emerald-100',
    'A': 'text-emerald-700 bg-emerald-50 border border-emerald-100',
    'B+': 'text-blue-700 bg-blue-50 border border-blue-100',
    'B': 'text-blue-700 bg-blue-50 border border-blue-100',
    'C': 'text-amber-700 bg-amber-50 border border-amber-100',
    'F': 'text-red-700 bg-red-50 border border-red-100',
};

const Result = () => {
    const location = useLocation();
    const navigate = useNavigate();

    let resultData = location.state?.result;

    if (!resultData) {
        try {
            const saved = sessionStorage.getItem('savedResult');
            if (saved) resultData = JSON.parse(saved);
        } catch (e) {
            console.error("Could not parse saved result")
        }
    }

    if (!resultData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto">
                        <span className="text-2xl">📋</span>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Session Expired</h2>
                        <p className="text-slate-500 text-sm mt-1">Please search again from the portal.</p>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-slate-900 text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all"
                    >
                        Back to Portal
                    </button>
                </div>
            </div>
        );
    }

    const { studentId: student, subjects, semester, totalMarks, percentage, cgpa, status } = resultData;

    return (
        <div className="min-h-screen bg-slate-50 py-10 print:py-0 print:bg-white print:min-h-0 print:h-auto print:overflow-visible font-sans">

            {/* Action Bar */}
            <div className="max-w-4xl mx-auto px-6 flex justify-between items-center mb-6 print:hidden">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    New Search
                </button>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 text-sm font-medium text-slate-600 border border-slate-300 bg-white px-4 py-2 rounded-lg hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <Printer className="h-4 w-4" />
                        Print
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 text-sm font-semibold text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-slate-800 transition-all shadow-sm"
                    >
                        <Download className="h-4 w-4" />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Marksheet Container */}
            <div className="px-4 print:px-0 flex justify-center print:block mx-auto print:bg-white print-fit-content">
                <motion.div
                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                    animate={{
                        opacity: [0, 1, 1],
                        y: [60, -10, 0],
                        scale: [0.9, 1.03, 1]
                    }}
                    transition={{
                        duration: 0.8,
                        ease: "ease",
                        times: [0, 0.6, 1]
                    }}
                    className="relative w-full max-w-[900px] bg-white print:max-w-none print:w-full print:mx-auto print:p-0 [color-adjust:exact] print:[color-adjust:exact] [-webkit-print-color-adjust:exact] motion-container"
                >
                    <div className="print:px-6 pt-12 pb-8 px-10 relative flex flex-col min-h-[1200px] border border-slate-100 shadow-2xl print:shadow-none print:border-none print:min-h-0 print:h-auto print:pt-6 print:pb-4">

                        {/* Huge faint watermark in center - Hidden in print as requested */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0 opacity-[0.08] print:hidden">
                            <img
                                src={watermark}
                                alt="University Watermark"
                                className="w-[85%] max-w-[650px] object-contain select-none opacity-100"
                            />
                        </div>

                        <div className="relative z-10 w-full flex-grow flex flex-col">

                            {/* Top row: Logo, University Info, Pass badge */}
                            <div className="flex justify-between items-start mb-6 print:mb-4">
                                <div className="flex items-center gap-5 print:gap-3">
                                    <img src={logo} alt="Seal" className="h-[72px] w-[72px] object-contain print:h-12 print:w-12" />
                                    <div className="flex flex-col pt-1">
                                        <div className="flex items-center gap-3 print:gap-2">
                                            <h2 className="text-[17px] font-black tracking-widest text-[#d94b38] print:text-[16px]">TAKSHASHILA <span className="text-slate-500">UNIVERSITY</span></h2>
                                            <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-[0.1em] mt-0.5 print:text-[8px] print:rounded-full print:px-3 print:bg-blue-500/10 print:text-blue-600 print:border print:border-blue-200">Verified</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] mt-1.5 font-bold print:text-[9px] print:mt-1 print:text-slate-400">Examination Cell — Official Transcript</p>
                                    </div>
                                </div>

                                <div className="flex items-center pt-2">
                                    <div className={`flex items-center gap-2.5 px-6 py-2 rounded-xl border-2 print:px-4 print:py-1.5 print:gap-1.5 ${status === 'Pass' ? 'bg-[#eefcf4] border-[#c0ebd1] text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                                        <div className={`w-2.5 h-2.5 rounded-full print:w-2 print:h-2 ${status === 'Pass' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`}></div>
                                        <span className="font-bold tracking-widest uppercase text-[15px] print:text-[12px]">{status}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Title Section */}
                            <div className="mb-6 mt-2 ml-1 print:mb-3 print:mt-1">
                                <h1 className="text-[40px] leading-none font-black text-[#1a202c] tracking-tight print:text-2xl">
                                    Semester {semester} Result
                                </h1>
                                <div className="flex items-center gap-2 mt-3 ml-1 print:mt-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 print:w-1 print:h-1"></div>
                                    <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.15em] print:text-[8px]">Academic Year {student.academicYear}</p>
                                </div>
                            </div>

                            {/* Student Data Row (Grid) */}
                            <div className="-mx-10 px-10 print:-mx-0 print:px-0 border-t border-b border-slate-200 mb-6 print:mb-6 bg-transparent print:border-slate-100 print:border-t print:border-b student-data-row">
                                <div className="flex">
                                    <div className="w-32 h-[140px] print:w-24 print:h-[100px] shrink-0 border-r border-slate-200 bg-slate-50/40 flex items-center justify-center p-2.5 print:p-1.5 print:bg-white print:border-r-slate-100 print-student-photo">
                                        <img
                                            src={student.photo || `https://ui-avatars.com/api/?name=${student.name}&background=f8fafc&color=94a3b8&size=200`}
                                            alt="Student"
                                            className="w-full h-full object-cover rounded shadow-sm border border-slate-200/50 bg-white/80 backdrop-blur-sm print:shadow-none print:border-none print:bg-transparent print:backdrop-filter-none"
                                        />
                                    </div>
                                    <div className="flex-grow grid grid-cols-4 divide-x divide-slate-200 print:divide-slate-100">
                                        <div className="p-6 print:p-5 flex flex-col justify-center">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[10px] print:mb-1.5 print:text-slate-400">Student Name</p>
                                            <p className="text-[15px] font-black text-slate-900 capitalize print:text-[14px] print:text-slate-900">{student.name}</p>
                                        </div>
                                        <div className="p-6 print:p-5 flex flex-col justify-center">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[10px] print:mb-1.5 print:text-slate-400">Roll Number</p>
                                            <p className="text-[15px] font-black text-slate-900 print:text-[14px] print:text-slate-900">{student.rollNumber}</p>
                                        </div>
                                        <div className="p-6 print:p-5 flex flex-col justify-center">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[10px] print:mb-1.5 print:text-slate-400">Programme</p>
                                            <p className="text-[12px] font-black text-slate-900 lowercase print:text-[12px] print:text-slate-900">{student.course}</p>
                                        </div>
                                        <div className="p-6 print:p-5 flex flex-col justify-center">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[10px] print:mb-1.5 print:text-slate-400">Examination</p>
                                            <p className="text-[15px] font-black text-slate-900 capitalize print:text-[14px] print:text-slate-900">Semester {semester}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Subject Table */}
                            <div className="-mx-10 px-10 print:-mx-6 print:px-6 w-full mb-6 print:mb-3 relative">
                                {/* Pseudoelement to make table header background full width */}
                                <div className="absolute top-0 left-0 right-0 h-[45px] print:h-[28px] bg-[#f8fafc]/80 border-b border-slate-200 z-0"></div>
                                <table className="w-full text-sm relative z-10 print:text-slate-900">
                                    <thead>
                                        <tr className="text-left border-b border-slate-200 print:border-slate-300">
                                            <th className="py-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 w-[35%] print:py-3 print:px-6 print:text-[11px] print:text-slate-500">Subject</th>
                                            <th className="py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center w-[15%] print:py-3 print:text-[11px] print:text-slate-500">Internal</th>
                                            <th className="py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center w-[15%] print:py-3 print:text-[11px] print:text-slate-500">External</th>
                                            <th className="py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center w-[15%] print:py-3 print:text-[11px] print:text-slate-500">Total</th>
                                            <th className="py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center w-[20%] print:py-3 print:text-[11px] print:text-slate-500">Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100/50 border-b border-slate-200 print:border-slate-100">
                                        {subjects.map((sub, i) => (
                                            <tr key={i} className="hover:bg-slate-50/30 transition-colors bg-transparent border-b border-slate-100/50 last:border-none print:bg-white">
                                                <td className="py-4 px-6 relative z-10 print:py-4 print:px-6">
                                                    <p className="font-bold text-slate-900 text-[13px] mb-1 capitalize print:text-sm print:mb-0.5 print:text-slate-900">{sub.subjectName}</p>
                                                    <p className="text-[10px] text-slate-400 font-mono tracking-wider lowercase print:text-xs print:text-slate-400">{sub.subjectCode}</p>
                                                </td>
                                                <td className="py-4 px-4 text-center text-slate-600 text-[13px] relative z-10 print:py-4 print:text-sm print:text-slate-600">{sub.internalMarks}</td>
                                                <td className="py-4 px-4 text-center text-slate-600 text-[13px] relative z-10 print:py-4 print:text-sm print:text-slate-600">{sub.externalMarks}</td>
                                                <td className="py-4 px-4 text-center text-slate-900 font-black text-[14px] relative z-10 print:py-4 print:text-[15px] print:text-slate-900">{sub.total}</td>
                                                <td className="py-4 px-4 text-center relative z-10 print:py-4">
                                                    <span className={`inline-flex items-center justify-center px-4 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider print:text-[12px] print:rounded-md print:bg-slate-50 print:border print:border-slate-200 ${grade_colors[sub.grade] || 'text-slate-600'}`}>
                                                        {sub.grade}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Summary Scores Row */}
                            <div className="-mx-10 px-10 print:-mx-6 print:px-6 border-b border-slate-200 mb-8 pb-8 pt-6 print:mb-6 print:pb-8 print:pt-4 print:border-slate-100 print:border-b">
                                <div className="grid grid-cols-4 print:divide-x print:divide-slate-100">
                                    <div className="px-6 border-r border-slate-200 print:px-6 print:border-none">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[11px] print:mb-2 print:text-slate-400">Total Marks</p>
                                        <p className="text-[28px] leading-none font-black text-slate-900 print:text-3xl print:text-slate-900">{totalMarks}</p>
                                    </div>
                                    <div className="px-6 border-r border-slate-200 print:px-6 print:border-none">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[11px] print:mb-2 print:text-slate-400">Percentage</p>
                                        <p className="text-[28px] leading-none font-black text-slate-900 print:text-3xl print:text-slate-900">{percentage}%</p>
                                    </div>
                                    <div className="px-6 border-r border-slate-200 print:px-6 print:border-none">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[11px] print:mb-2 print:text-slate-400">CGPA</p>
                                        <p className="text-[28px] leading-none font-black text-slate-900 print:text-3xl print:text-slate-900">{cgpa.toFixed(1)}</p>
                                    </div>
                                    <div className="px-6 print:px-6">
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] mb-2 print:text-[11px] print:mb-2 print:text-slate-400">Result Status</p>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full print:block ${status === 'Pass' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                            <p className={`text-[28px] leading-none font-black capitalize tracking-tight print:text-3xl print:text-slate-900`}>{status}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-grow"></div>

                            {/* Digital Verification & Signatures */}
                            <div className="-mx-10 px-10 print:-mx-6 print:px-6 mb-8 pt-4 border-b border-slate-200 pb-8 print:mb-6 print:pb-8 print:pt-4 print:border-slate-100">
                                <div className="flex justify-between items-end">
                                    <div className="space-y-4 max-w-[320px] print:space-y-2 print:max-w-[280px]">
                                        <p className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-500 print:text-[7px]">Digital Verification</p>
                                        <div className="flex items-start gap-5 print:gap-3">
                                            <div className="p-1.5 bg-white/70 backdrop-blur-sm border border-slate-200 rounded-lg shadow-sm shrink-0 print:p-1 print-qr-container print:bg-white print:shadow-none">
                                                <img
                                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://takshashilauniv.ac.in/verify/${student.rollNumber}/${semester}`}
                                                    alt="Verification QR"
                                                    className="w-[60px] h-[60px] object-contain print-qr-code mix-blend-multiply print:mix-blend-normal"
                                                />
                                            </div>
                                            <div className="space-y-1 pt-1.5 print:pt-0.5 print:space-y-0.5">
                                                <p className="text-[11px] text-[#1a202c] font-black tracking-tight print:text-[9px]">University Portal Verification</p>
                                                <p className="text-[10px] text-slate-500 leading-[1.4] print:text-[8px] print:leading-tight">
                                                    Scan this code to verify the authenticity of this transcript on the official Takshashila University portal.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end text-right">
                                        <div className="w-[200px] border-b-2 border-slate-900 pb-1 mb-2.5 flex justify-end sign-box print:border-slate-200">
                                            <span className="font-serif italic text-slate-400 text-sm select-none pr-1 print:text-[10px]">Authorized Signatory</span>
                                        </div>
                                        <p className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-900 print:text-[9px]">Controller of Examinations</p>
                                        <p className="text-[9px] text-slate-500 mt-1 uppercase tracking-wider print:text-[7px] print:mt-0.5">Takshashila University, Tindivanam Taluk, Ongur, Tamil Nadu 604305</p>
                                    </div>
                                </div>
                            </div>

                            {/* Pre-Footer Information */}
                            <div className="-mx-10 px-10 print:-mx-6 print:px-6 flex justify-between items-center text-[10px] text-slate-500 pb-6 mb-2 print:pb-2 print:mb-0 print:text-[7px]">
                                <p>This is a digitally generated statement. Signature verification pending.</p>
                                <p className="font-mono tracking-widest uppercase">REF: TU-{semester}SEM-{student.rollNumber}-2026</p>
                            </div>

                            {/* Absolute bottom footer */}
                            <div className="-mx-10 px-10 print:-mx-0 print:px-0 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-[0.15em] pt-6 border-t border-slate-200 print:pt-6 print:text-[10px] print:border-slate-100 footer-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 border border-slate-300 rounded-full flex items-center justify-center print:w-5 print:h-5">
                                        <img src={logo} alt="TU" className="w-[18px] h-[18px] print:w-[12px] print:h-[12px] object-contain grayscale opacity-60" />
                                    </div>
                                    <span className="text-slate-400 tracking-[0.2em]">TAKSHASHILA UNIVERSITY</span>
                                </div>
                                <div className="translate-x-4">
                                    <p className="tracking-[0.1em]">© 2026 EXAMINATION CELL — OFFICIAL PORTAL</p>
                                </div>
                                <div className="flex items-center gap-6 print:gap-4">
                                    <span className="cursor-pointer hover:text-slate-800 transition-colors">Privacy</span>
                                    <span className="cursor-pointer hover:text-slate-800 transition-colors">Help</span>
                                    <span className="cursor-pointer hover:text-slate-800 transition-colors">Contact</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Result;
