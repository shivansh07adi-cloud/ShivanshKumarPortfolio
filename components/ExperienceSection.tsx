
import React from 'react';
import { EXPERIENCES } from '../constants';

export const ExperienceSection: React.FC = () => {
  return (
    <div className="py-24 px-8 md:px-12 bg-zinc-900 text-white rounded-b-[40px]">
      {/* Title */}
      <div className="relative mb-16 flex items-end justify-between">
        <div>
          <h2 className="absolute -top-12 left-0 text-7xl md:text-9xl font-black text-white opacity-5 pointer-events-none uppercase">
            Experience
          </h2>
          <h3 className="text-4xl font-black tracking-tight uppercase relative">
            /EXPERIENCE
          </h3>
        </div>
        <div className="text-zinc-500 font-medium hidden sm:block">
          Active Student & Developer
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-zinc-800">
        {EXPERIENCES.map((exp) => (
          <div key={exp.id} className="group py-12 flex flex-col md:flex-row md:items-center justify-between hover:bg-zinc-800/50 transition-colors px-4 -mx-4 rounded-xl">
            <div className="space-y-2">
              <h4 className="text-2xl font-bold">{exp.company}</h4>
              <p className="text-zinc-500 font-medium">{exp.role}</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-8">
              <p className="text-zinc-500 font-medium tabular-nums">{exp.period}</p>
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-all">
                <svg className="w-4 h-4 rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
