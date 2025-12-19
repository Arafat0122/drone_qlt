import React from 'react';

const Repair = () => {
    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Visual/Text Side */}
                    <div>
                        <span className="text-red-500 font-bold tracking-[0.4em] uppercase text-[10px]">Technical Maintenance</span>
                        <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mt-4 leading-[0.9]">
                            Repair <br /><span className="text-zinc-700">Center</span>
                        </h1>
                        <p className="text-zinc-400 mt-8 text-lg leading-relaxed uppercase italic">
                            Crashes happen to the best of us. Our certified engineers use only <span className="text-white font-bold">Original Factory Parts</span> to get your gear back in the sky.
                        </p>

                        <div className="mt-12 space-y-6">
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-black text-blue-500">01</div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em]">Free Diagnostic Assessment</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-black text-blue-500">02</div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em]">Genuine Component Swaps</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-black text-blue-500">03</div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em]">48-Hour Rapid Turnaround</p>
                            </div>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="bg-white/[0.03] border border-white/10 p-10 rounded-[40px] relative">
                        <div className="absolute -top-6 -right-6 bg-blue-600 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                            Book Service
                        </div>

                        <form className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Drone Model</label>
                                <input type="text" placeholder="e.g. SX-1 Cinematic" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Full Name</label>
                                    <input type="text" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Phone</label>
                                    <input type="text" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Issue Description</label>
                                <textarea rows="4" placeholder="Describe what happened..." className="w-full bg-black/40 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500 resize-none"></textarea>
                            </div>
                            <button className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
                                Submit Repair Ticket
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Repair;