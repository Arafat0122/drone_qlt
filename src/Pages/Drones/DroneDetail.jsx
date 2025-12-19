import React from 'react';
import { useParams, Link } from 'react-router-dom';
import droneData from '../../assets/drones.json';

const DroneDetail = () => {
    const { id } = useParams();
    const drone = droneData.find(d => d.id === id);

    if (!drone) return <div className="min-h-screen flex items-center justify-center text-white">Drone Not Found</div>;

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <Link to="/drones" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors uppercase text-[10px] font-bold tracking-[0.2em]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Hangar
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Visual Side */}
                    <div className="relative">
                        <div className="sticky top-32">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/10 blur-[120px] rounded-full" />
                            <img
                                src={drone.image}
                                alt={drone.name}
                                className="relative z-10 w-full animate-float"
                            />
                        </div>
                    </div>

                    {/* Info Side */}
                    <div className="space-y-12">
                        <div>
                            <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs">{drone.series}</span>
                            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mt-4 leading-none">
                                {drone.name}
                            </h1>
                            <p className="text-zinc-400 text-lg mt-8 leading-relaxed max-w-xl">
                                {drone.description}
                            </p>
                        </div>

                        {/* Technical Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            {Object.entries(drone.specs).map(([key, value]) => (
                                <div key={key} className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl">
                                    <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2">{key}</span>
                                    <span className="text-xl font-bold uppercase tracking-tight">{value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Features */}
                        <div>
                            <h4 className="text-xs font-bold tracking-[0.3em] uppercase mb-6 text-zinc-500">Core Systems</h4>
                            <ul className="space-y-4">
                                {drone.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-4 text-zinc-300">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full" />
                                        <span className="text-sm font-medium uppercase tracking-wide">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Purchase Bar */}
                        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center gap-8">
                            <div>
                                <span className="block text-[10px] text-zinc-500 uppercase font-black tracking-widest">Total Investment</span>
                                <span className="text-4xl font-bold tracking-tighter text-blue-400">{drone.price.toLocaleString()} {drone.currency}</span>
                            </div>
                            <button className="w-full sm:w-auto px-12 py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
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