import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import droneData from '../../assets/drones.json';
import { getCurrencyData } from '../../Common/Currency/Currency';

const DroneDetail = () => {
    const { id } = useParams();
    const drone = droneData.find(d => d.id === id);

    // --- State Management ---
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
    const [currency, setCurrency] = useState({ code: 'BDT', rate: 1, symbol: '৳' });

    // --- Currency Integration ---
    useEffect(() => {
        const initCurrency = async () => {
            try {
                const data = await getCurrencyData();
                setCurrency(data);
            } catch {
                console.error("Currency sync failed, defaulting to BDT");
            }
        };
        initCurrency();
    }, []);

    if (!drone) return (
        <div className="min-h-screen flex flex-col items-center justify-center text-white font-sans uppercase tracking-[0.5em] gap-8">
            Drone Not Found
            <Link to="/drones" className="text-[10px] text-blue-500 underline tracking-widest">Return to Hangar</Link>
        </div>
    );

    // --- Price Calculation Logic ---
    const basePrice = typeof drone.price === 'string'
        ? parseInt(drone.price.replace(/[^0-9]/g, ''))
        : drone.price;

    const convertedValue = (basePrice * currency.rate).toLocaleString(undefined, {
        maximumFractionDigits: 0
    });

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.pageX - left) / width) * 100;
        const y = ((e.pageY - top - window.scrollY) / height) * 100;
        setZoomPos({ x, y, show: true });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Back Link */}
                <Link to="/drones" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors uppercase text-[10px] font-bold tracking-[0.2em]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Hangar
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Visual Side: Futuristic Zoom Container */}
                    <div className="relative group cursor-crosshair">
                        <div className="sticky top-32 overflow-hidden rounded-[40px] bg-white/[0.02] border border-white/5">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

                            <div
                                className="relative z-10 w-full aspect-square flex items-center justify-center p-8 overflow-hidden"
                                onMouseMove={handleMouseMove}
                                onMouseLeave={() => setZoomPos(prev => ({ ...prev, show: false }))}
                            >
                                <img
                                    src={drone.image}
                                    alt={drone.name}
                                    style={{
                                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                                        transform: zoomPos.show ? 'scale(2.5)' : 'scale(1)'
                                    }}
                                    className="w-full h-full object-contain transition-transform duration-200 ease-out animate-float"
                                />

                                {zoomPos.show && (
                                    <div className="absolute inset-0 z-20 pointer-events-none border border-blue-500/20">
                                        <div
                                            className="absolute w-full h-[1px] bg-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                            style={{ top: `${zoomPos.y}%` }}
                                        />
                                        <div
                                            className="absolute h-full w-[1px] bg-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                            style={{ left: `${zoomPos.x}%` }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400 group-hover:opacity-0 transition-opacity">
                                Hover to Scan Optics
                            </div>
                        </div>
                    </div>

                    {/* Info Side */}
                    <div className="space-y-12">
                        <div>
                            <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs">
                                {drone.series} // {currency.code} ACTIVE
                            </span>
                            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mt-4 leading-none">
                                {drone.name}
                            </h1>
                            <p className="text-zinc-400 text-lg mt-8 leading-relaxed max-w-xl">
                                {drone.description}
                            </p>
                        </div>

                        {/* Technical Specs Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            {Object.entries(drone.specs).map(([key, value]) => (
                                <div key={key} className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl hover:border-blue-500/20 transition-colors">
                                    <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2">{key}</span>
                                    <span className="text-xl font-bold uppercase tracking-tight">{value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Purchase Section with Live Currency */}
                        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center gap-8">
                            <div>
                                <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest">Global Investment ({currency.code})</span>
                                <span className="text-4xl font-bold tracking-tighter text-blue-400">
                                    {convertedValue} <span className="text-sm text-zinc-600 ml-1">{currency.symbol}</span>
                                </span>
                            </div>
                            <button className="w-full sm:w-auto px-12 py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-[0_10px_40px_rgba(255,255,255,0.05)]">
                                Initialize Purchase
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DroneDetail;