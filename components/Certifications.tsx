import React from 'react';
import { CERTIFICATIONS } from '../constants';

export const Certifications: React.FC = () => {
  return (
    <div className="py-32 px-8 md:px-12 bg-[#fafafa]">
      <div className="relative mb-20">
        <h2 className="absolute -top-12 left-0 text-7xl md:text-9xl font-black text-outline opacity-[0.04] pointer-events-none uppercase tracking-tighter">
          Verified
        </h2>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-[1.5px] bg-zinc-900" />
          <h3 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter uppercase">
            Certifications
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <div 
            key={cert.id} 
            className="group relative p-8 bg-white border border-zinc-100 rounded-[32px] hover:border-zinc-900 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.05)]"
          >
            <div className="mb-6 w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center group-hover:bg-zinc-900 transition-colors duration-500">
              <svg className="w-6 h-6 text-zinc-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="text-lg font-black text-zinc-900 uppercase tracking-tight mb-2 group-hover:text-zinc-600 leading-tight">
              {cert.title}
            </h4>
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-auto">
              {cert.issuer}
            </p>
            
            <div className="absolute top-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
               <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};