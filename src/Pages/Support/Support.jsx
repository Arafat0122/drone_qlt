import React from 'react';

const Support = () => {
    const supportCategories = [
        { title: "Firmware Updates", desc: "Get the latest flight stability patches.", icon: "⚡" },
        { title: "User Manuals", desc: "PDF guides for every drone in our hangar.", icon: "📖" },
        { title: "Warranty Policy", desc: "Learn about our 1-year 'No-Hassle' coverage.", icon: "🛡️" },
        { title: "Flight Safety", desc: "Legal regulations and flight zone maps.", icon: "📍" }
    ];

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Hero */}
                <div className="text-center mb-20">
                    <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px]">Neural Sync</span>
                    <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mt-4">
                        Support <span className="text-zinc-700">Hub</span>
                    </h1>
                    <p className="text-zinc-500 mt-6 max-w-2xl mx-auto uppercase text-sm tracking-wide">
                        Everything you need to keep your fleet in the air. From digital manuals to global flight regulations.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-3xl mx-auto mb-20">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="SEARCH ERROR CODES OR DRONE MODELS..."
                            className="w-full bg-white/5 border border-white/10 py-6 px-10 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold tracking-widest text-xs uppercase"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-600 px-6 py-3 rounded-xl font-black text-[10px] uppercase">Search</button>
                    </div>
                </div>

                {/* Support Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {supportCategories.map((cat, i) => (
                        <div key={i} className="bg-white/[0.02] border border-white/5 p-8 rounded-[32px] hover:bg-white/[0.04] transition-all cursor-pointer group">
                            <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">{cat.icon}</div>
                            <h3 className="text-xl font-black italic uppercase mb-2 tracking-tighter">{cat.title}</h3>
                            <p className="text-zinc-500 text-[11px] uppercase leading-relaxed font-medium">{cat.desc}</p>
                        </div>
                    ))}
                </div>

                {/* FAQ Section Preview */}
                <div className="mt-32">
                    <h2 className="text-2xl font-black uppercase italic mb-10 tracking-widest">Common Questions</h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map(q => (
                            <div key={q} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex justify-between items-center group cursor-pointer">
                                <span className="font-bold uppercase tracking-tight text-zinc-300 group-hover:text-white transition-colors">
                                    {q === 1 && "My drone is drifting to the left during hover?"}
                                    {q === 2 && "How do I update the SX-1 Cinematic firmware?"}
                                    {q === 3 && "What is the legal altitude limit in Bangladesh?"}
                                </span>
                                <span className="text-blue-500">+</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;