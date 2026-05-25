import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpRight, Code } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import ProjectModal from './ProjectModal';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = ['All', 'Immersive Interfaces', 'AI Architectures', 'Web Platforms'];

  // Match projects dynamically based on search and selected active tags
  const filteredProjects = PROJECTS_DATA.filter((p) => {
    const matchesFilter = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });

  return (
    <section
      id="portfolio"
      className="py-24 bg-slate-900/40 border-t border-slate-900 text-slate-900 dark:text-white relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-cyber-pink" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-pink font-bold">
              04 // SECURED DATA ARCHIVES
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Selected Installations
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-xl mx-auto">
            Deep dive into built applications representing multi-node quantum visualization dashboards, machine-learning proxies, and client interfaces.
          </p>
        </div>

        {/* Inputs and Sliders Grid */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between mb-12">
          
          {/* Categories Tab Layout */}
          <div className="flex flex-wrap gap-2">
            {filters.map((flt) => (
              <button
                key={flt}
                onClick={() => setActiveFilter(flt)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wide transition-all border cursor-pointer ${
                  activeFilter === flt
                    ? 'bg-slate-900 dark:bg-slate-950 border-cyber-cyan text-cyber-cyan hover:border-cyber-cyan shadow-neon-cyan/20'
                    : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white hover:border-slate-350 dark:hover:border-slate-700'
                }`}
              >
                {flt === 'All' ? 'ALL_LOGS' : flt.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Search box layouts */}
          <div className="relative max-w-sm w-full">
            <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Query logs (eg: React, express)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-850 dark:text-white placeholder-slate-400 font-sans text-xs sm:text-sm focus:outline-none focus:border-cyber-pink transition-all focus:ring-1 focus:ring-cyber-pink/20"
            />
          </div>

        </div>

        {/* Dynamic Project Cards Matrix */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, index) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedProject(p)}
                className="group relative rounded-2xl bg-white dark:bg-slate-950 overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-neon-cyan/10 hover:border-cyber-cyan/35 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-950">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent z-10" />
                  
                  {/* Category badging */}
                  <span className="absolute top-4 left-4 z-20 font-mono text-[9px] font-bold text-cyber-cyan uppercase tracking-widest px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-800">
                    {p.category}
                  </span>

                  {/* Launch action hover effect */}
                  <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 z-10 flex items-center justify-center transition-opacity duration-300">
                    <span className="w-12 h-12 rounded-full bg-cyber-pink/15 border border-cyber-pink text-cyber-pink flex items-center justify-center shadow-neon-pink">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover grayscale opacity-95 group-hover:scale-105 group-hover:brightness-105 group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Tech bullet overlays */}
                  <div className="absolute bottom-4 left-6 z-20 flex flex-wrap gap-1">
                    {p.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="font-mono text-[8.5px] text-white bg-slate-950/70 border border-slate-800 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                    {p.tags.length > 3 && (
                      <span className="font-mono text-[8.5px] text-cyber-cyan bg-slate-950/70 border border-slate-800 px-1.5 py-0.5 rounded">
                        +{p.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 text-left space-y-3">
                  <h3 className="font-display font-black text-lg tracking-wide text-slate-800 dark:text-white group-hover:text-cyber-cyan transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 font-sans text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                    {p.description}
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center text-slate-400 font-mono text-[9px] uppercase tracking-widest">
                    <span>ROLE: {p.role}</span>
                    <span className="text-cyber-pink group-hover:translate-x-1 transition-transform">
                      DECRYPT LOGS &gt;
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty logs panel error */}
        {filteredProjects.length === 0 && (
          <div className="py-12 px-6 rounded-2xl bg-slate-900/30 border border-dashed border-slate-800/80 text-center max-w-sm mx-auto space-y-3">
            <Code size={24} className="mx-auto text-cyber-pink animate-pulse" />
            <div className="font-mono text-xs uppercase tracking-widest text-slate-400">ZERO ARCHIVES RETURNED</div>
            <p className="font-sans text-xs text-slate-500">
              No index entries match your active query. Adjust search coordinates and try again.
            </p>
          </div>
        )}

        {/* Modal rendering */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
