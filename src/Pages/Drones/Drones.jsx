import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import droneData from '../../assets/drones.json';
import { getCurrencyData } from '../../Common/Currency/Currency';

const Drones = () => {
    // --- State Management ---
    const [filter, setFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [currency, setCurrency] = useState({ code: 'BDT', rate: 1, symbol: '৳' });
    const itemsPerPage = 9;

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

    // --- Navigation & Filtering Handlers ---
    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1);
    };

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage]);

    const categories = ['All', ...new Set(droneData.map(d => d.category))];

    const filteredDrones = useMemo(() => {
        return filter === 'All'
            ? droneData
            : droneData.filter(d => d.category === filter);
    }, [filter]);

    // --- Pagination Logic ---
    const totalPages = Math.ceil(filteredDrones.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedDrones = filteredDrones.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-[10px]">
                            {currency.code !== 'BDT'
                                ? `Global Logistics Active // Prices in ${currency.code}`
                                : "Premium Inventory"}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-2">
                            The <span className="text-zinc-700">Hangar</span>
                        </h1>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleFilterChange(cat)}
                                className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all border ${filter === cat
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.2)]'
                                        : 'bg-transparent border-white/10 text-zinc-500 hover:border-white/30'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Drones Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
                    {paginatedDrones.map((drone) => {

                        // --- Dynamic Price Conversion ---
                        // 1. Convert "18,500 BDT" -> 18500
                        const basePrice = typeof drone.price === 'string'
                            ? parseInt(drone.price.replace(/[^0-9]/g, ''))
                            : drone.price;

                        // 2. Multiply by live rate
                        const convertedValue = (basePrice * currency.rate).toLocaleString(undefined, {
                            maximumFractionDigits: 0
                        });

                        return (
                            <Link
                                to={`/drones/${drone.id}`}
                                key={drone.id}
                                className="group relative bg-white/[0.02] border border-white/5 rounded-[32px] p-8 overflow-hidden hover:border-blue-500/30 transition-all duration-500"
                            >
                                {/* Visual Area */}
                                <div className="relative h-64 mb-6 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full group-hover:bg-blue-500/10 transition-all" />
                                    <img
                                        src={drone.image}
                                        alt={drone.name}
                                        className="relative z-10 w-full h-full object-contain group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700"
                                    />
                                </div>

                                {/* Content Area */}
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">{drone.series}</span>
                                            <h3 className="text-2xl font-black italic uppercase tracking-tighter">{drone.name}</h3>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-[9px] text-zinc-500 uppercase font-bold tracking-tighter">Est. Investment</span>
                                            <span className="text-lg font-bold text-white whitespace-nowrap">
                                                {convertedValue} <span className="text-blue-500 text-[10px] ml-1">{currency.code}</span>
                                            </span>
                                        </div>
                                    </div>

                                    <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 mb-8 uppercase tracking-wide">
                                        {drone.description}
                                    </p>

                                    <div className="flex justify-between items-center pt-6 border-t border-white/5">
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                                            {drone.specs.battery} Flight Time
                                        </span>
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                            <svg className="w-4 h-4 text-black group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="mt-20 flex justify-center items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-4 rounded-2xl border border-white/5 text-zinc-500 hover:text-white hover:bg-white/5 disabled:opacity-10 disabled:cursor-not-allowed transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div className="flex gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-12 h-12 rounded-2xl text-[10px] font-black transition-all border ${currentPage === i + 1
                                            ? 'bg-white text-black border-white'
                                            : 'bg-transparent border-white/10 text-zinc-500 hover:border-white/30'
                                        }`}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="p-4 rounded-2xl border border-white/5 text-zinc-500 hover:text-white hover:bg-white/5 disabled:opacity-10 disabled:cursor-not-allowed transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Drones;