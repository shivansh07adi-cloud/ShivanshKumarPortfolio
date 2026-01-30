
import React, { useState } from 'react';
import { SERVICES } from '../constants';

export const Services: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="py-24 px-8 md:px-12 bg-white relative">
      {/* Title */}
      <div className="relative mb-16">
        <h2 className="absolute -top-12 left-0 text-7xl md:text-9xl font-black text-outline opacity-10 pointer-events-none uppercase">
          Service
        </h2>
        <h3 className="text-4xl font-black text-zinc-900 tracking-tight uppercase relative">
          /SERVICE & SKILLS
        </h3>
      </div>

      {/* List */}
      <div className="divide-y divide-gray-100">
        {SERVICES.map((service) => (
          <div 
            key={service.id}
            onMouseEnter={() => setHoveredId(service.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group py-10 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all hover:px-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-8">
                <h4 className="text-3xl md:text-5xl font-bold text-zinc-900 group-hover:text-zinc-500 transition-colors uppercase">
                  {service.title}
                </h4>
              </div>
              
              <div className={`mt-4 max-w-2xl transition-all duration-300 overflow-hidden ${
                hoveredId === service.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <p className="text-gray-500 font-medium leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-12 mt-6 md:mt-0">
               <div className={`hidden lg:block transition-all duration-500 transform ${
                hoveredId === service.id ? 'scale-100 opacity-100 translate-x-0' : 'scale-75 opacity-0 translate-x-12'
              }`}>
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-64 h-40 object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-zinc-900 group-hover:border-zinc-900 transition-all">
                <svg className="w-6 h-6 group-hover:text-white transition-colors rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
