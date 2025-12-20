import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const socialData = [
        { icon: Youtube, label: 'Youtube', link: 'https://www.youtube.com/@CodesRaft' },
        { icon: Facebook, label: 'Facebook', link: 'https://web.facebook.com/codesraft' },
        { icon: Instagram, label: 'Instagram', link: '#' },
        { icon: Linkedin, label: 'Linkedin', link: 'https://www.linkedin.com/company/codesraft' }
    ];

    return (
        <footer className="relative mt-20 pt-20 pb-10 px-6 border-t border-white/5 overflow-hidden bg-[#050505]">
            {/* Mega Background Text - Responsive sizing using viewport units */}
            <div className="absolute -bottom-10 md:-bottom-20 left-1/2 -translate-x-1/2 text-[18vw] font-black text-white/[0.03] tracking-tighter select-none z-0 uppercase italic whitespace-nowrap">
                DroneQlt
            </div>

            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">

                {/* Brand Column */}
                <div className="space-y-6">
                    <div className="text-2xl font-extrabold tracking-tighter uppercase text-white">
                        Drone <span className="text-blue-500">Qlt</span>
                    </div>
                    <p className="text-zinc-500 text-[10px] md:text-xs leading-loose tracking-[0.2em] uppercase max-w-[250px]">
                        Redefining the vertical horizon through neural flight technology and cinematic precision.
                    </p>
                    <div className="flex items-center gap-3">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">
                            Fleet Status: Operational
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <div>
                    <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-zinc-300">Navigation</h4>
                    <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                        {[
                            { name: 'Fleet', path: '/drones' },
                            { name: 'Accessories', path: '/accessories' },
                            { name: 'Repair', path: '/repair' },
                            { name: 'Global Support', path: '/support' }
                        ].map((item) => (
                            <li key={item.name} className="group">
                                <Link
                                    to={item.path}
                                    className="hover:text-blue-500 flex items-center transition-all duration-300 group-hover:translate-x-1"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact/Base Station */}
                <div>
                    <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-zinc-300">Base Station</h4>
                    <ul className="space-y-6 text-sm text-zinc-500 font-medium">
                        <li className="flex items-start gap-3 group">
                            <svg className="w-4 h-4 mt-0.5 text-blue-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="group-hover:text-zinc-300 transition-colors">Dhaka, Bangladesh</span>
                        </li>
                        <li className="flex items-center gap-3 group">
                            <svg className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="group-hover:text-zinc-300 transition-colors">contact@droneqlt.com</span>
                        </li>
                    </ul>
                </div>

                {/* Newsletter & Socials */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-300">Join the Fleet</h4>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="ENTER EMAIL"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-[10px] font-bold tracking-widest focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.08] transition-all"
                            />
                            <button className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 text-white rounded-lg text-[10px] font-black hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-600/20">
                                SIGN UP
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        {socialData.map((social, idx) => {
                            const IconComponent = social.icon; // Define as a component
                            return (
                                <a
                                    key={idx}
                                    target='_blank'
                                    href={social.link}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center 
                                   hover:bg-blue-600 hover:border-blue-600 text-zinc-400 hover:text-white 
                                   cursor-pointer transition-all duration-500 group"
                                >
                                    <IconComponent
                                        size={18}
                                        strokeWidth={2}
                                        className="transition-transform group-hover:scale-110"
                                    />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase">
                <p className="text-center md:text-left">
                    © {currentYear} Drone Qlt Technology. <span className="hidden sm:inline">All Flight Rights Reserved.</span>
                </p>

                <p>
                    Developed by{' '}
                    <a href="https://codesraft.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-blue-500 transition-all duration-300 border-b border-transparent hover:border-blue-500 pb-0.5">
                        CodesRaft
                    </a>
                </p>

                <div className="flex gap-8 text-[10px] font-bold tracking-widest uppercase text-zinc-600">
                    <Link
                        to="/privacy-protocol"
                        className="hover:text-blue-500 transition-colors duration-300"
                    >
                        Privacy Protocol
                    </Link>

                    <Link
                        to="/terms-of-flight"
                        className="hover:text-blue-500 transition-colors duration-300"
                    >
                        Terms of Flight
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;