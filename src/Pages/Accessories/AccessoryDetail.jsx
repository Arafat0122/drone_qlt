import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import accData from '../../assets/accessories.json';
import { getCurrencyData } from '../../Common/Currency/Currency';

const AccessoryDetail = () => {
    const { id } = useParams();
    const item = accData.find(a => a.id === id);

    // --- State Management ---
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
    const [currency, setCurrency] = useState({ code: 'BDT', rate: 1, symbol: '৳' });

    // --- Currency Integration ---
    useEffect(() => {
        const initCurrency = async () => {
            const data = await getCurrencyData();
            setCurrency(data);
        };
        initCurrency();
    }, []);

    if (!item) return (
        <div className="min-h-screen flex flex-col items-center justify-center text-white font-black italic tracking-[0.5em] gap-6">
            GEAR NOT FOUND
            <Link to="/accessories" className="text-[10px] text-blue-500 underline tracking-widest uppercase">Return to Supplies</Link>
        </div>
    );

    // --- Price Calculation ---
    const rawPrice = typeof item.price === 'string'
        ? Number(item.price.replace(/[^0-9.-]+/g, ""))
        : item.price;
    const convertedPrice = (rawPrice * currency.rate).toLocaleString(undefined, {
        maximumFractionDigits: 0
    });

    // --- Zoom Handler ---
    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.pageX - left) / width) * 100;
        const y = ((e.pageY - top - window.scrollY) / height) * 100;
        setZoomPos({ x, y, show: true });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <Link to="/accessories" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 uppercase text-[10px] font-bold tracking-widest transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Supplies
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Futuristic Image Container with Zoom */}
                    <div className="relative group cursor-crosshair">
                        <div className="sticky top-32 overflow-hidden rounded-[40px] bg-white/[0.02] border border-white/5">
                            {/* Background Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

                            <div
                                className="relative z-10 w-full aspect-square flex items-center justify-center p-12 overflow-hidden"
                                onMouseMove={handleMouseMove}
                                onMouseLeave={() => setZoomPos(prev => ({ ...prev, show: false }))}
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{
                                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                                        transform: zoomPos.show ? 'scale(2.5)' : 'scale(1)'
                                    }}
                                    className="w-full h-full object-contain transition-transform duration-200 ease-out"
                                />

                                {/* Interactive Scanner Overlay */}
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

                            {/* Instruction Badge */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[8px] font-black uppercase tracking-[0.3em] text-zinc-500 group-hover:opacity-0 transition-opacity">
                                Inspect Component Optics
                            </div>
                        </div>
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col">
                        <div className="mb-10">
                            <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs">
                                {item.category} // {currency.code}
                            </span>
                            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-4">{item.name}</h1>
                            <p className="text-zinc-400 text-lg mt-6 leading-relaxed uppercase italic font-medium">{item.description}</p>
                        </div>

                        {/* Compatibility Tags */}
                        {item.compatibility && (
                            <div className="mb-10">
                                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Confirmed Compatibility</h4>
                                <div className="flex flex-wrap gap-2">
                                    {item.compatibility.map((drone, i) => (
                                        <span key={i} className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold rounded-lg uppercase tracking-tighter">
                                            {drone}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Spec Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            {Object.entries(item.specs).map(([key, value]) => (
                                <div key={key} className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-blue-500/20 transition-colors">
                                    <span className="block text-[8px] text-zinc-500 uppercase font-bold tracking-widest mb-1">{key}</span>
                                    <span className="text-sm font-bold uppercase">{value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Action Area */}
                        <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between">
                            <div>
                                <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest">Investment Value</span>
                                <span className="text-4xl font-black text-white">
                                    {convertedPrice} <span className="text-sm text-blue-500 ml-1 font-bold">{currency.symbol}</span>
                                </span>
                            </div>
                            <button className="bg-blue-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all active:scale-95 shadow-[0_10px_30px_rgba(37,99,235,0.2)]">
                                Add to Kit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccessoryDetail;