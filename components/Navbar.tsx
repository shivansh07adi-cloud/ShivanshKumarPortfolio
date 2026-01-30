
import React from 'react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { label: 'Work', id: 'work' },
    { label: 'Service', id: 'service' },
    { label: 'Experience', id: 'experience' },
    { label: 'Certs', id: 'certs' },
    { label: 'Awards', id: 'achievements' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-6 md:px-12 flex items-center justify-between pointer-events-none">
      {/* Brand & Open to Work Badge */}
      <div className="flex items-center gap-6 pointer-events-auto">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xl font-black tracking-tighter uppercase transition-transform hover:scale-110 active:scale-95"
        >
          S.K
        </button>

        {/* --- ATTRACTIVE OPEN TO WORK BADGE --- */}
        <div className="relative group">
          <div className="flex items-center gap-2.5 px-4 py-2 bg-white/40 backdrop-blur-xl border border-zinc-200/50 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-500 hover:bg-white/80 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] group-hover:-translate-y-0.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-900 whitespace-nowrap">
              Open to Work
            </span>
          </div>
          {/* Subtle glow effect behind the badge */}
          <div className="absolute inset-0 bg-green-400/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-8 pointer-events-auto bg-white/80 backdrop-blur-xl border border-zinc-100 px-8 py-4 rounded-full shadow-sm">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`text-[10px] font-black uppercase tracking-[0.4em] transition-all hover:text-black ${
              activeSection === item.id ? 'text-black' : 'text-zinc-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="pointer-events-auto">
        <button 
          onClick={() => scrollTo('contact')}
          className="bg-zinc-900 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95"
        >
          Contact
        </button>
      </div>
    </nav>
  );
};
