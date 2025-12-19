import React, { useEffect } from 'react';

const PrivacyProtocol = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const sections = [
        {
            id: "01",
            title: "Data Acquisition",
            content: "We collect telemetry data, flight logs, and encrypted user credentials to ensure seamless neural synchronization between the operator and the aircraft."
        },
        {
            id: "02",
            title: "Encryption Standards",
            content: "All intercepted signal data is processed via AES-256 bit end-to-end encryption. Your flight coordinates and biometric identifiers remain localized to your hardware unless cloud-sync is manually authorized."
        },
        {
            id: "03",
            title: "Third-Party Interlink",
            content: "We do not sell user data to external conglomerates. Data sharing is limited to essential logistics partners required for hardware maintenance and global support fulfillment."
        },
        {
            id: "04",
            title: "User Sovereignty",
            content: "You maintain total control over your digital footprint. At any moment, you may request a complete 'Data Wipe' of all cloud-stored flight history and personal profiles."
        }
    ];

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="mb-20 border-l-4 border-blue-600 pl-8">
                    <span className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px]">Security Clearance: Level 1</span>
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-2">
                        Privacy <span className="text-zinc-700">Protocol</span>
                    </h1>
                    <p className="text-zinc-500 mt-6 text-sm tracking-widest uppercase">Last Updated: December 2025</p>
                </div>

                {/* Protocol Grid */}
                <div className="grid gap-8">
                    {sections.map((section) => (
                        <div
                            key={section.id}
                            className="group relative bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:border-blue-500/30 transition-all duration-500"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="text-blue-600 font-black text-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                                    {section.id}
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">
                                        {section.title}
                                    </h2>
                                    <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                                        {section.content}
                                    </p>
                                </div>
                            </div>

                            {/* Decorative line for tech feel */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))}
                </div>

                {/* Footer Note */}
                <div className="mt-20 p-8 rounded-3xl bg-blue-600/10 border border-blue-500/20 text-center">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Secure Contact</h3>
                    <p className="text-zinc-300 text-xs md:text-sm">
                        For protocol inquiries or data retrieval, reach out to our secure node:
                        <span className="text-white ml-2 underline cursor-pointer">security@droneqlt.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyProtocol;