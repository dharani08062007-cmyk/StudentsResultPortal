import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/university-logo.png';

const Navbar = () => {
    const location = useLocation();

    if (location.pathname === '/') {
        return null;
    }

    return (
        <>
            <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 print:hidden">
                <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-4 group">
                        <img
                            src={logo}
                            alt="Takshashila University"
                            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
                        />
                        <div className="hidden lg:flex items-center gap-3">
                            <span className="text-slate-200 text-xs">|</span>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Student Portal</span>
                        </div>
                    </Link>
                    <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                        <Link to="/" className="text-slate-900 transition-colors">Home</Link>
                        <a href="https://takshashilauniv.ac.in/academics/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 transition-colors">Academics</a>
                        <a href="https://takshashilauniv.ac.in/contact-us/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 transition-colors">Support</a>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
