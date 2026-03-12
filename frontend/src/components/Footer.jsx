import React from 'react';
import logo from '../assets/university-logo.png';

const Footer = () => {
    return (
        <footer className="border-t border-slate-100 bg-white py-10 print:hidden">
            <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <img src={logo} alt="Takshashila University" className="h-8 w-auto grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                        &copy; {new Date().getFullYear()} Examination Cell — Official Portal
                    </p>
                </div>
                <div className="flex items-center gap-8 text-[11px] text-slate-400 font-medium">
                    <a href="#" className="hover:text-slate-700 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-slate-700 transition-colors">Help</a>
                    <a href="#" className="hover:text-slate-700 transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
