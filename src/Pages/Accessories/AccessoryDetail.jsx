import React from 'react';
import { useParams, Link } from 'react-router-dom';
import accData from '../../assets/accessories.json';

const AccessoryDetail = () => {
    const { id } = useParams();
    const item = accData.find(a => a.id === id);

    if (!item) return <div className="min-h-screen flex items-center justify-center text-white font-black italic">GEAR NOT FOUND</div>;

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <Link to="/accessories" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 uppercase text-[10px] font-bold tracking-widest">
                    ← Back to Supplies
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Image */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-[40px] p-12 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-blue-600/5 blur-[100px]" />
                        <img src={item.image} alt={item.name} className="relative z-10 w-full max-w-sm object-contain" />
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col">
                        <div className="mb-10">
                            <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs">{item.category}</span>
                            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-4">{item.name}</h1>
                            <p className="text-zinc-400 text-lg mt-6 leading-relaxed uppercase italic font-medium">{item.description}</p>
                        </div>

                        {/* Compatibility Tags */}
                        {item.compatibility && (
                            <div className="mb-10">
                                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Confirmed Compatibility</h4>
                                <div className="flex flex-wrap gap-2">
                                    {item.compatibility.map((drone, i) => (
                                        <span key={i} className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold rounded-lg">
                                            {drone}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Spec Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            {Object.entries(item.specs).map(([key, value]) => (
                                <div key={key} className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <span className="block text-[8px] text-zinc-500 uppercase font-bold tracking-widest mb-1">{key}</span>
                                    <span className="text-sm font-bold uppercase">{value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Action Area */}
                        <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between">
                            <div>
                                <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest">Retail Price</span>
                                <span className="text-4xl font-black text-white">{item.price.toLocaleString()} {item.currency}</span>
                            </div>
                            <button className="bg-blue-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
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