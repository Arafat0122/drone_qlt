import React from 'react';
import { Link } from 'react-router-dom';

const drones = [
    {
        id: 1,
        series: "Series Alpha",
        name: "V168 DRONE",
        price: "18,500 BDT",
        image: "https://static.wixstatic.com/media/adf412_0bc48a257fd541aca0377f65206d6bde~mv2.png/v1/fill/w_560,h_596,al_c,lg_1,q_85,enc_avif,quality_auto/adf412_0bc48a257fd541aca0377f65206d6bde~mv2.png",
        features: ["Full HD Resolution Optics", "2.5 KM Flight Range", "500M Altitude | GPS Enabled"],
        statLabel: "Battery Life",
        statValue: "30 MINS",
        statUnit: "/charge",
        buttonText: "ADD TO CART",
        isPro: false
    },
    {
        id: 2,
        series: "Pro Series",
        name: "SX-1 Cinematic",
        price: "23,500 BDT",
        image: "https://rokbucket.rokomari.io/ProductNew20190903/1104X1581/New_Drone_S151-Non_Brand-4df9c-431362.png",
        features: ["4K Cinematic Grade Camera", "3.5 KM Extended Range", "3-Axis Mechanical Gimbal"],
        statLabel: "Altitude Peak",
        statValue: "650 METERS",
        statUnit: "",
        buttonText: "BUY NOW",
        isPro: true
    }
];

const Fleet = () => {
    return (
        <section id="drones" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto z-10 font-sans">

            {/* Header Section */}
            <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase italic text-white leading-none">
                        Active <span className="text-blue-500">Fleet</span>
                    </h2>
                    <p className="text-zinc-500 mt-6 max-w-md mx-auto md:mx-0 text-sm md:text-base tracking-wide uppercase font-medium">
                        Current Inventory: Ready for Deployment.
                    </p>
                </div>

                {/* Link to /drones Page */}
                <Link
                    to="/drones"
                    className="group flex items-center gap-4 text-[11px] font-black tracking-[0.3em] uppercase text-zinc-400 hover:text-white transition-all"
                >
                    View Full Catalog
                    <div className="w-12 h-[1px] bg-zinc-800 group-hover:w-16 group-hover:bg-blue-500 transition-all duration-500" />
                </Link>
            </div>

            {/* Drones Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-12">
                {drones.map((drone) => (
                    <div
                        key={drone.id}
                        className={`group relative p-8 pt-24 md:pt-32 rounded-[40px] border transition-all duration-500 overflow-visible
              ${drone.isPro
                                ? 'border-white/10 bg-zinc-900/40 hover:border-blue-400/40'
                                : 'border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent hover:border-blue-500/30'
                            } backdrop-blur-3xl`}
                    >
                        {/* Hover Glow Effect */}
                        <div className={`absolute -top-24 -right-24 w-64 h-64 blur-[80px] transition-all duration-700 opacity-20 group-hover:opacity-40
              ${drone.isPro ? 'bg-blue-600' : 'bg-blue-400'}`}
                        />

                        {/* Drone Image */}
                        <div className="absolute -top-16 md:-top-24 right-4 md:right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 z-20 transition-transform duration-700 group-hover:-translate-y-6 group-hover:scale-110 group-hover:rotate-3">
                            <img
                                src={drone.image}
                                alt={drone.name}
                                className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(59,130,246,0.4)]"
                            />
                        </div>

                        {/* Card Content */}
                        <div className="relative z-10">
                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-500">In Stock</span>
                                </div>
                                <span className={`text-[10px] font-bold tracking-[0.3em] uppercase ${drone.isPro ? 'text-blue-400' : 'text-blue-500'}`}>
                                    {drone.series}
                                </span>
                                <h3 className={`text-3xl md:text-4xl font-black italic tracking-tighter mt-1 uppercase 
                  ${drone.isPro ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500' : 'text-white'}`}>
                                    {drone.name}
                                </h3>
                            </div>

                            <div className="mb-8">
                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Unit Price</div>
                                <div className={`text-3xl font-bold tracking-tighter ${drone.isPro ? 'text-blue-400' : 'text-white'}`}>
                                    {drone.price}
                                </div>
                            </div>

                            {/* Features List */}
                            <ul className="space-y-4 mb-12">
                                {drone.features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-3 text-sm text-zinc-300">
                                        <span className={`w-1.5 h-1.5 rounded-full ${drone.isPro ? 'bg-blue-400' : 'bg-blue-500'}`} />
                                        {feature}
                                    </li>
                                ))}
                                <li className="flex items-center gap-3 text-sm text-zinc-400 font-medium italic">
                                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    Includes 1 Year Service Warranty
                                </li>
                            </ul>

                            {/* Footer / CTA */}
                            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-8 gap-6 sm:gap-0">
                                <div className="flex flex-col items-center sm:items-start">
                                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">{drone.statLabel}</span>
                                    <span className="text-xl font-bold text-white uppercase tracking-tight">
                                        {drone.statValue}
                                        {drone.statUnit && <span className="text-xs font-normal text-zinc-500 ml-1">{drone.statUnit}</span>}
                                    </span>
                                </div>

                                <button
                                    className={`w-full sm:w-auto px-10 py-4 text-xs font-bold rounded-2xl transition-all active:scale-95 tracking-widest
                    ${drone.isPro
                                            ? 'bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:bg-blue-500'
                                            : 'bg-white text-black hover:bg-blue-500 hover:text-white'
                                        }`}
                                >
                                    {drone.buttonText}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Fleet;