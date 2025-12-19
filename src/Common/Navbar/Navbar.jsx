import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // 1. Handle Scroll (No change here, this is safe)
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            setScrolled(prev => (prev !== isScrolled ? isScrolled : prev));
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // 2. HELPER FUNCTION: This is the key. 
    // We call this on every link click to ensure the menu closes.
    const closeMenu = () => {
        if (isOpen) setIsOpen(false);
    };

    const navLinkStyles = ({ isActive }) =>
        `transition-all duration-300 ${
            isActive ? "text-white" : "text-zinc-400 hover:text-white"
        }`;

    return (
        <nav
            className={`fixed top-0 w-full z-[100] transition-all duration-500 px-6 md:px-12 ${
                scrolled
                    ? 'py-4 bg-black/40 backdrop-blur-md border-b border-white/5 shadow-2xl'
                    : 'py-8 bg-gradient-to-b from-black/80 to-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" onClick={closeMenu} className="text-xl md:text-2xl font-extrabold tracking-tighter uppercase text-white group">
                    DRONE <span className={`${scrolled ? 'text-blue-500' : 'text-zinc-500'} transition-colors duration-500`}>QLT</span>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-10 text-[11px] font-bold tracking-[0.2em] uppercase">
                    <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
                    <li><NavLink to="/drones" className={navLinkStyles}>Drones</NavLink></li>
                    <li><NavLink to="/accessories" className={navLinkStyles}>Accessories</NavLink></li>
                    <li><NavLink to="/repair" className={navLinkStyles}>Repair</NavLink></li>
                    <li><NavLink to="/support" className={navLinkStyles}>Support</NavLink></li>
                </ul>

                {/* Action Icons */}
                <div className="flex items-center gap-4 md:gap-6">
                    <button className="text-zinc-400 hover:text-white transition-all transform hover:scale-110">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </button>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-zinc-400 hover:text-white transition-colors focus:outline-none"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-black/95 z-[-1] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
                isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-full invisible'
            }`}>
                <ul className="text-center space-y-8 text-lg font-bold tracking-[0.3em] text-zinc-400 uppercase">
                    {/* Added onClick={closeMenu} to every mobile link */}
                    <li><NavLink to="/" onClick={closeMenu} className={navLinkStyles}>Home</NavLink></li>
                    <li><NavLink to="/drones" onClick={closeMenu} className={navLinkStyles}>Drones</NavLink></li>
                    <li><NavLink to="/accessories" onClick={closeMenu} className={navLinkStyles}>Accessories</NavLink></li>
                    <li><NavLink to="/repair" onClick={closeMenu} className={navLinkStyles}>Repair</NavLink></li>
                    <li><NavLink to="/support" onClick={closeMenu} className={navLinkStyles}>Support</NavLink></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;