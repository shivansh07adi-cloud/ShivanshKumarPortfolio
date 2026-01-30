
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Real Project', 'Exploration'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="py-32 px-8 md:px-12 bg-white">
      
      {/* Header */}
      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1.5px] bg-zinc-900" />
            <span className="text-xs font-black uppercase tracking-[0.5em] text-zinc-400">Selected</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-zinc-900 tracking-tighter uppercase leading-[0.9]">
            Works <br />
            <span className="text-outline">2023-25</span>
          </h2>
        </div>
        
        <div className="flex flex-wrap gap-4 text-[10px] font-black uppercase tracking-widest">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-full border transition-all ${
                filter === cat 
                  ? 'bg-zinc-900 border-zinc-900 text-white' 
                  : 'bg-transparent border-zinc-100 text-zinc-400 hover:border-zinc-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid - Staggered approach */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {filteredProjects.map((project, index) => (
          <div 
            key={project.id} 
            className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl bg-zinc-50 border border-zinc-100 mb-8 transition-transform duration-500 hover:-translate-y-3">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              <div className="absolute top-8 left-8 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                <span className="px-5 py-2 bg-white/90 backdrop-blur-xl text-[9px] font-black uppercase tracking-wider rounded-full text-zinc-900 shadow-xl">
                  {project.category}
                </span>
              </div>

              <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/10 transition-colors pointer-events-none" />
            </div>

            <div className="flex items-start justify-between px-2">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">0{index + 1}</span>
                   <div className="w-8 h-[1px] bg-zinc-100" />
                </div>
                <h4 className="text-3xl font-black text-zinc-900 tracking-tighter uppercase group-hover:text-zinc-400 transition-colors">
                  {project.title}
                </h4>
                <div className="flex gap-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.2em]">#{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="w-14 h-14 rounded-full border border-zinc-100 flex items-center justify-center group-hover:bg-zinc-900 group-hover:border-zinc-900 transition-all duration-500">
                <svg className="w-5 h-5 group-hover:text-white transition-colors -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-40 text-center">
        <a href="#" className="inline-block px-12 py-6 bg-zinc-900 text-white rounded-full text-xs font-black uppercase tracking-[0.4em] hover:bg-black transition-all hover:scale-105 shadow-2xl shadow-zinc-200">
          Load More Works
        </a>
      </div>
    </div>
  );
};
