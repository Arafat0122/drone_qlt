import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-32 md:py-0 bg-[#050505] font-sans">
      
      {/* 1. Background Visual Effects */}
      <div className="nebula-glow absolute inset-0 z-0 pointer-events-none"></div>
      <div className="platform-floor absolute bottom-[-5%] md:bottom-[-10%] w-full md:w-[1000px] h-[300px] md:h-[400px] z-0 opacity-50 pointer-events-none"></div>

      {/* 2. Main Hero Content */}
      <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
        
        {/* Text Content Area */}
        <div className="w-full md:max-w-xl space-y-6 text-center md:text-left">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none text-glow uppercase text-white">
            RISE <br /> <span className="text-zinc-400">ABOVE</span>
          </h1>
          
          <p className="text-zinc-400 text-base md:text-xl font-light mx-auto md:mx-0 max-w-sm md:max-w-md tracking-wide">
            Experience the Future of Aerial Photography with the Apex-1 series.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 md:gap-8 pt-4">
            <button 
              onClick={() => navigate('/drones')}
              className="w-full sm:w-auto btn-glow px-8 py-4 bg-white text-black font-bold rounded-full text-[10px] tracking-[0.2em] uppercase hover:bg-zinc-200 transition-all"
            >
              Explore Drones
            </button>
            
            <button className="flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] uppercase group text-white">
              <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                <svg className="w-3 h-3 fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M3 22v-20l18 10-18 10z"></path>
                </svg>
              </span>
              Watch Film
            </button>
          </div>
        </div>

        {/* Hero Image Area */}
        <div className="relative w-full max-w-md md:max-w-2xl flex justify-center items-center">
          {/* Subtle Blue Pulse behind image */}
          <div className="absolute w-48 h-48 md:w-64 md:h-64 bg-blue-500/20 blur-[80px] md:blur-[100px] animate-pulse"></div>
          
          <img 
            src="https://static.vecteezy.com/system/resources/previews/046/448/173/non_2x/a-white-drone-with-camera-free-png.png"
            alt="Futuristic Drone"
            className="animate-drone relative z-10 w-full h-auto filter drop-shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
          />
        </div>
      </div>

      {/* 3. Bottom Performance Stats */}
      <div className="absolute bottom-8 md:bottom-12 left-0 w-full md:left-12 flex flex-wrap justify-center md:justify-start gap-8 md:gap-16 px-6 text-white">
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em]">Speed</div>
          <div className="text-xl md:text-2xl font-extrabold tracking-tighter underline decoration-blue-500 decoration-2">
            120 KM/H
          </div>
        </div>
        
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em]">Endurance</div>
          <div className="text-xl md:text-2xl font-extrabold tracking-tighter italic text-blue-400">
            45 MINS
          </div>
        </div>
        
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em]">Vision</div>
          <div className="text-xl md:text-2xl font-extrabold tracking-tighter">
            8K RAW
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;