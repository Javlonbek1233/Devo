import { motion } from 'motion/react';
import { Briefcase, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data';

export default function ExperienceTimeline() {
  return (
    <section
      id="timeline"
      className="py-24 bg-slate-950 text-white relative overflow-hidden text-left"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-96 h-96 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-cyber-purple" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">
              05 // TEMPORAL CHRONOLOGY
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Professional Experience
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-xl mx-auto">
            A comprehensive history documenting specialized technical leadership, interface architectures, and full-stack system engineering.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative mt-12 max-w-4xl mx-auto">
          {/* Central spine visual track */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-cyber-cyan via-cyber-pink to-cyber-purple/20 md:-translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCE_DATA.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline bullet node */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-8 h-8 rounded-full border border-slate-700 bg-slate-950 flex items-center justify-center -translate-x-1/2 z-20 hover:scale-110 hover:border-cyber-cyan transition-transform cursor-pointer">
                    <span className={`w-2.5 h-2.5 rounded-full ${exp.current ? 'bg-cyber-cyan shadow-neon-cyan animate-pulse' : 'bg-slate-600'}`} />
                  </div>

                  {/* Spacer Column for matching balance */}
                  <div className="hidden md:block w-1/2" />

                  {/* Narrative details block */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md space-y-4 hover:border-slate-700/60 hover:shadow-neon-cyan/5 transition-all group"
                    >
                      {/* Job Header */}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          <span className="text-cyber-cyan font-bold flex items-center gap-1">
                            <Briefcase size={12} />
                            {exp.company}
                          </span>
                          <span className="text-slate-500">//</span>
                          <span className="text-slate-400 flex items-center gap-1">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                        </div>
                        
                        <h3 className="font-display font-black text-lg tracking-wide group-hover:text-cyber-cyan transition-colors">
                          {exp.role}
                        </h3>
                      </div>

                      {/* Responsibilities list */}
                      <ul className="space-y-2.5 text-xs text-slate-400 font-sans leading-relaxed">
                        {exp.description.map((desc, dIdx) => (
                          <li key={dIdx} className="flex gap-2.5 items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyber-pink mt-1.5 flex-shrink-0" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technical tags */}
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[9px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
