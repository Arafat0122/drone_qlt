import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import accData from '../../assets/accessories.json';

const Accessories = () => {
    const [filter, setFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const categories = ['All', ...new Set(accData.map(a => a.category))];

    // FIX: Combined update handler to avoid cascading renders
    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1);
    };

    // Keep this effect: it synchronizes with the browser's scroll position (external system)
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
                    <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-[10px]">Gear Up</span>
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mt-2">
                        Essential <span className="text-zinc-700">Add-ons</span>
                    </h1>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleFilterChange(cat)} // Use the new handler
                            className={`px-8 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${filter === cat
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                : 'bg-white/5 text-zinc-500 hover:bg-white/10'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {currentItems.map((item) => (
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
                                <span className="font-black text-white">{item.price.toLocaleString()} {item.currency}</span>
                                <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">
                                    Stock: {item.stock}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-16 flex justify-center gap-2">
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`w-10 h-10 rounded-xl text-[10px] font-black transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-white/5 text-zinc-500'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Accessories;