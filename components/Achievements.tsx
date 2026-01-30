import React from 'react';
import { ACHIEVEMENTS } from '../constants';

export const Achievements: React.FC = () => {
  return (
    <div className="py-32 px-8 md:px-12 bg-white">
      <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
        <div>
          <h3 className="text-xs font-black text-zinc-400 tracking-[0.5em] uppercase mb-4">
            Recognition
          </h3>
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1.5px] bg-zinc-900" />
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase">
              Achievements
            </h2>
          </div>
        </div>
        <p className="text-zinc-400 max-w-sm font-medium text-lg leading-relaxed">
          National level recognition in competitive mathematics, physics, and software engineering.
        </p>
      </div>

      <div className="space-y-0">
        {ACHIEVEMENTS.map((ach) => (
          <div key={ach.id} className="group py-16 border-t border-zinc-100 flex flex-col md:flex-row md:items-center justify-between transition-all hover:bg-zinc-50/50 hover:px-8 first:border-t-0">
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-20">
              <span className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.5em] group-hover:text-zinc-900 transition-colors">
                {ach.id.padStart(2, '0')}
              </span>
              <div className="space-y-3">
                <h4 className="text-3xl md:text-5xl font-black text-zinc-900 uppercase tracking-tighter group-hover:translate-x-2 transition-transform duration-500">
                  {ach.title}
                </h4>
                <p className="text-zinc-500 font-medium text-lg max-w-2xl">{ach.detail}</p>
              </div>
            </div>
            
            {ach.year && (
              <div className="mt-8 md:mt-0 flex flex-col items-end">
                <div className="px-6 py-2 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-lg shadow-zinc-200">
                  {ach.year}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};