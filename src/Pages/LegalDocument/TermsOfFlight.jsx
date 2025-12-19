import React, { useEffect } from 'react';

const TermsOfFlight = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const regulations = [
        {
            code: "DCAA-REG-01",
            title: "Operator Licensing",
            desc: "All pilots must be registered with the Dubai Civil Aviation Authority. Commercial operations require a valid UAE GCAA Remote Pilot License (RPL)."
        },
        {
            code: "GCAA-ZONE-02",
            title: "No-Fly Zones",
            desc: "Operations within 5km of Dubai International (DXB) and Al Maktoum (DWC) airports are strictly prohibited. Always cross-reference the 'UAE Drone Fly' mobile app before takeoff."
        },
        {
            code: "DATA-PROV-03",
            title: "Privacy & Surveillance",
            desc: "Unauthorized filming of private residences, government buildings, or restricted industrial sites is a violation of UAE Federal Law. Respect the privacy of the public at all times."
        },
        {
            code: "ALT-LIMIT-04",
            title: "Altitude & LOS",
            desc: "Maximum flight altitude is capped at 400ft (120m) Above Ground Level. Visual Line of Sight (VLOS) must be maintained throughout the entire mission duration."
        }
    ];

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div>
                        <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px]">Region: Dubai, UAE (GCAA Compliant)</span>
                        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-2">
                            Terms of <span className="text-zinc-700">Flight</span>
                        </h1>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Status</p>
                        <p className="text-green-500 text-xs font-black uppercase tracking-tighter shadow-[0_0_10px_rgba(34,197,94,0.3)]">Operational / Certified</p>
                    </div>
                </div>

                {/* Regulatory Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {regulations.map((reg) => (
                        <div key={reg.code} className="bg-white/[0.02] border border-white/5 p-8 rounded-[2rem] hover:bg-white/[0.04] hover:border-blue-500/40 transition-all duration-500 group">
                            <div className="flex justify-between items-start mb-6">
                                <span className="bg-blue-600/10 text-blue-500 text-[10px] font-black px-3 py-1 rounded-full border border-blue-500/20">
                                    {reg.code}
                                </span>
                                <div className="w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-blue-500 transition-colors shadow-[0_0_8px_transparent] group-hover:shadow-blue-500/50" />
                            </div>
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-3 italic">{reg.title}</h3>
                            <p className="text-zinc-500 text-sm leading-relaxed uppercase tracking-wide">
                                {reg.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* UAE Specific Disclaimer */}
                <div className="mt-12 bg-zinc-950 border border-zinc-900 rounded-3xl p-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-[1px] bg-blue-600" />
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-blue-500">Legal Declaration</h4>
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-loose uppercase tracking-[0.05em]">
                        By operating Drone QLT hardware within the United Arab Emirates, the user agrees to abide by the Federal Decree-Law No. 20 of 2023 regarding Civil Aviation. Failure to comply with DCAA permit requirements may result in severe legal penalties, including fines of up to AED 100,000 or equipment confiscation.
                    </p>
                </div>

                {/* CTA */}
                <div className="mt-16 flex justify-center">
                    <button className="px-10 py-4 bg-white text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                        Download Pilot Logbook (PDF)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TermsOfFlight;