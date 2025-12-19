import React from 'react';

const reviews = [
    {
        id: 1,
        initials: "AS",
        name: "Ariful S.",
        role: "Verified Buyer",
        text: "The SX-1 cinematic is a beast. The 3-axis gimbal makes the footage look like it was shot on a million-dollar rig. Best drone store in BD!",
        model: "SX-1",
        date: "2 days ago",
        featured: false
    },
    {
        id: 2,
        initials: "RH",
        name: "Rakibul Hasan",
        role: "Professional Pilot",
        text: "I bought the V168 for practice. The GPS and auto-return work flawlessly even in windy conditions. Highly recommend Drone Qlt for their service warranty.",
        model: "V168",
        date: "1 week ago",
        featured: true // Highlighted card
    },
    {
        id: 3,
        initials: "TN",
        name: "Tanvir N.",
        role: "Hobbyist",
        text: "Amazing build quality. I was skeptical about the range but the SX-1 actually hit 3km without any signal drop. Quick delivery too!",
        model: "SX-1",
        date: "5 days ago",
        featured: false
    }
];

const Testimonials = () => {
    return (
        <section id="reviews" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto z-10 overflow-hidden font-sans">

            {/* Header with Social Proof */}
            <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-16 gap-8">
                <div className="text-center lg:text-left">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-blue-500 uppercase">Testimonials</span>
                    <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter uppercase italic mt-2 text-white leading-none">
                        Trusted by <br /> <span className="text-zinc-600">The Pilots</span>
                    </h2>
                </div>

                {/* Rating & Avatar Stack */}
                <div className="flex flex-col sm:flex-row items-center gap-6 bg-white/[0.03] p-6 rounded-3xl border border-white/5 backdrop-blur-md">
                    <div className="flex -space-x-3">
                        {[1, 2, 3].map((i) => (
                            <img
                                key={i}
                                className="w-12 h-12 rounded-full border-4 border-[#050505] object-cover"
                                src={`https://i.pravatar.cc/100?u=${i}`}
                                alt="Pilot Avatar"
                            />
                        ))}
                        <div className="w-12 h-12 rounded-full border-4 border-[#050505] bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white">
                            +500
                        </div>
                    </div>

                    <div className="text-center sm:text-left">
                        <div className="flex justify-center sm:justify-start text-blue-500 mb-1">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold">4.9/5 Average Rating</p>
                    </div>
                </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review) => (
                    <div
                        key={review.id}
                        className={`group p-8 rounded-[32px] border transition-all duration-500 flex flex-col justify-between
              ${review.featured
                                ? 'border-blue-500/20 bg-blue-500/[0.03] relative overflow-hidden'
                                : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10'
                            } backdrop-blur-sm`}
                    >
                        {review.featured && (
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-700" />
                        )}

                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs
                  ${review.featured ? 'bg-white text-black' : 'bg-blue-500/20 text-blue-500'}`}>
                                    {review.initials}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm tracking-tight text-white">{review.name}</h4>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{review.role}</p>
                                </div>
                            </div>

                            <p className={`text-sm leading-relaxed mb-8 ${review.featured ? 'text-zinc-200' : 'text-zinc-400'}`}>
                                "{review.text}"
                            </p>
                        </div>

                        <div className="pt-6 border-t border-white/5 flex justify-between items-center text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
                            <span className={review.featured ? 'text-blue-400' : ''}>Model: {review.model}</span>
                            <span>{review.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;