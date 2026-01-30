
import React from 'react';

export const Hero: React.FC = () => {
  const socials = [
    { 
      name: 'GitHub', 
      url: 'https://github.com/shivansh07adi-cloud',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/shivansh-kumar-a342993a3/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#fcfcfc] overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-zinc-200/30 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] bg-zinc-100/50 blur-[150px] rounded-full" />
      </div>

      {/* --- HERO CONTENT --- */}
      
      <div className="relative z-10 flex flex-col items-center justify-center select-none text-center px-4">
        {/* Top Text Layer */}
        <h1 className="text-[22vw] lg:text-[18rem] font-black text-zinc-900 uppercase tracking-tighter leading-[0.8]">
          SHIVANSH
        </h1>

        {/* Bottom Text Layer */}
        <h1 className="text-[22vw] lg:text-[18rem] font-black text-zinc-900 uppercase tracking-tighter leading-[0.8] relative z-30">
          KUMAR
        </h1>

        {/* Subtitle */}
        <div className="mt-12 flex flex-col md:flex-row items-center gap-4 md:gap-6 animate-fade-in max-w-4xl">
          <div className="hidden md:block w-12 h-[1px] bg-zinc-200 shrink-0" />
          <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-zinc-400 leading-relaxed">
            fRONT END DEVELOPER / ml OPS eNGINEER / AI APP BUILDER / BOT MAKER / FULL STACK / VIBE CODER
          </p>
          <div className="hidden md:block w-12 h-[1px] bg-zinc-200 shrink-0" />
        </div>
      </div>

      {/* --- UI FRAME ELEMENTS --- */}
      
      {/* Sidebar - Right: Status */}
      <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-12 z-30">
        <span className="vertical-text text-[9px] font-black uppercase tracking-[0.6em] text-zinc-300">
          Portfolio Version 2.0
        </span>
        <div className="w-[1px] h-20 bg-zinc-200" />
        <span className="vertical-text text-[9px] font-black uppercase tracking-[0.6em] text-zinc-900">
          Available Now
        </span>
      </div>

      {/* Sidebar - Left: Social Buttons (IMPRESSIVE WITH LOGOS) */}
      <div className="absolute left-8 md:left-12 bottom-12 md:bottom-20 flex flex-col gap-5 z-30">
        {socials.map((social) => (
          <a 
            key={social.name} 
            href={social.url} 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center w-11 h-11 md:w-14 md:h-14 rounded-full border border-zinc-200 bg-white/50 backdrop-blur-md transition-all duration-700 hover:w-44 hover:bg-zinc-950 hover:border-zinc-950 shadow-sm overflow-hidden"
          >
            {/* Logo Container */}
            <div className="flex items-center justify-center w-11 h-11 md:w-14 md:h-14 shrink-0 transition-all duration-500 group-hover:text-white text-zinc-900">
              {social.icon}
            </div>
            
            {/* Full Name Label */}
            <div className="flex-1 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100 pr-6">
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white whitespace-nowrap">
                {social.name}
              </span>
            </div>
            
            {/* Hover Background Layer */}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 to-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 -z-10" />
          </a>
        ))}
      </div>

      {/* Top Bar Label */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.8em] text-zinc-300">Developer & Designer</span>
        <div className="w-12 h-[1px] bg-zinc-200" />
      </div>

      {/* Main CTA */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 group">
        <button 
          onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-4 hover:scale-105 transition-transform"
        >
          <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-900 group-hover:border-zinc-900 transition-all">
             <svg className="w-4 h-4 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          <span className="text-[9px] font-black uppercase tracking-[0.5em] text-zinc-400 group-hover:text-zinc-900 transition-colors">Discover</span>
        </button>
      </div>

    </div>
  );
};
