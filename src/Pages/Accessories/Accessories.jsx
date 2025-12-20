import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import accData from '../../assets/accessories.json';
import { getCurrencyData } from '../../Common/Currency/Currency';

const Accessories = () => {
    const [filter, setFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [currency, setCurrency] = useState({ code: 'BDT', rate: 1, symbol: '৳' });
    const itemsPerPage = 12;

    // --- Currency Sync ---
    useEffect(() => {
        const fetchCurrency = async () => {
            const data = await getCurrencyData();
            setCurrency(data);
        };
        fetchCurrency();
    }, []);

    const categories = ['All', ...new Set(accData.map(a => a.category))];

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1);
    };

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage]);

    const filteredItems = useMemo(() => {
        return filter === 'All' ? accData : accData.filter(a => a.category === filter);
    }, [filter]);

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const currentItems = filteredItems.slice((currentPage - 1) * itemsPerPage, (currentPage - 1) * itemsPerPage + itemsPerPage);

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-[10px]">
                        {currency.code !== 'BDT' ? `Region: ${currency.code} Active` : 'Gear Up'}
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-2">
                        Essential <span className="text-zinc-700">Add-ons</span>
                    </h1>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleFilterChange(cat)}
                            className={`px-8 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all border ${filter === cat
                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20'
                                : 'bg-transparent border-white/5 text-zinc-500 hover:bg-white/10 hover:border-white/20'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {currentItems.map((item) => {
                        // Price Conversion Logic
                        const rawPrice = typeof item.price === 'string'
                            ? Number(item.price.replace(/[^0-9.-]+/g, ""))
                            : item.price;
                        const convertedPrice = (rawPrice * currency.rate).toLocaleString(undefined, {
                            maximumFractionDigits: 0
                        });

                        return (
                            <Link
                                to={`/accessories/${item.id}`}
                                key={item.id}
                                className="group bg-white/[0.02] border border-white/5 rounded-3xl p-6 hover:border-blue-500/40 transition-all flex flex-col"
                            >
                                <div className="relative h-48 mb-6 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <span className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg text-[8px] font-bold text-blue-400 uppercase tracking-widest">
                                        {item.category}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold uppercase tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                                    {item.name}
                                </h3>

                                <p className="text-zinc-500 text-[11px] leading-relaxed line-clamp-2 mb-6 uppercase tracking-wide">
                                    {item.description}
                                </p>

                                <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
                                    <span className="font-black text-white">
                                        {convertedPrice} <span className="text-[10px] text-blue-500 ml-1">{currency.symbol}</span>
                                    </span>
                                    <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">
                                        Stock: {item.stock}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* --- Updated Pagination Design --- */}
                {totalPages > 1 && (
                    <div className="mt-20 flex justify-center items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="p-4 rounded-2xl border border-white/5 text-zinc-500 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div className="flex gap-2 bg-white/5 p-2 rounded-[24px] border border-white/5">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-12 h-12 rounded-2xl text-[10px] font-black transition-all border ${currentPage === i + 1
                                            ? 'bg-white text-black border-white shadow-xl'
                                            : 'bg-transparent border-transparent text-zinc-500 hover:text-white'
                                        }`}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="p-4 rounded-2xl border border-white/5 text-zinc-500 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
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

export default Accessories;