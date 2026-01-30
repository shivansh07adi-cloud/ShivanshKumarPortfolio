
import React from 'react';

export const Footer: React.FC = () => {
  const socials = [
    { name: 'GitHub', url: 'https://github.com/shivansh07adi-cloud' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/shivansh-kumar-a342993a3/' },
    { name: 'Instagram', url: 'https://www.instagram.com/' }
  ];

  return (
    <footer className="relative bg-zinc-950 text-white rounded-[40px] md:rounded-[80px] overflow-hidden mx-4 mb-4 mt-20">
      {/* Decorative Poster Lines */}
      <div className="absolute top-0 left-10 w-[1px] h-full bg-white/5 hidden md:block" />
      <div className="absolute top-0 right-10 w-[1px] h-full bg-white/5 hidden md:block" />
      <div className="absolute top-20 left-0 w-full h-[1px] bg-white/5 hidden md:block" />

      <div className="relative z-10 py-32 md:py-48 px-8 md:px-24">
        
        {/* Top Header Label */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-24">
          <div className="flex items-center gap-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
              Active & Seeking Opportunities
            </span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
            Based in India / Working Globally
          </div>
        </div>

        {/* Poster Headline */}
        <div className="mb-24">
          <h2 className="text-[14vw] md:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase flex flex-col">
            <span className="text-white">Ready to</span>
            <span className="text-zinc-800 drop-shadow-[0_0_1px_rgba(255,255,255,0.3)] hover:text-white transition-colors duration-700">Build The</span>
            <span className="text-white italic">Future?</span>
          </h2>
        </div>

        {/* Action & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          <div className="max-w-md">
            <p className="text-zinc-400 text-lg md:text-xl font-medium leading-relaxed mb-8">
              A passionate Computer Science student crafting immersive digital experiences through clean code and minimalist design. Let's create something extraordinary together.
            </p>
            <div className="flex flex-wrap gap-4">
              {['Frontend', 'AI', 'Cloud', 'Logic'].map(skill => (
                <span key={skill} className="px-4 py-1.5 rounded-full border border-white/10 text-[9px] font-black uppercase tracking-widest text-zinc-500">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-12">
            <a 
              href="mailto:shivansh07adi@gmail.com"
              className="group relative inline-flex items-center gap-6 bg-white text-black px-12 py-8 rounded-full text-xl font-black uppercase tracking-tighter hover:scale-[1.02] active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] overflow-hidden"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="relative z-10 w-12 h-12 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Bottom Bar Details */}
        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex gap-8 md:gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
            {socials.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors relative group"
              >
                {social.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-700">
            © {new Date().getFullYear()} Shivansh Kumar — Crafted with Vibe
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors group"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              ↑
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
