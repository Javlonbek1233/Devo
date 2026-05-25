import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Server, Cpu, Zap, ShieldAlert, BadgeInfo } from 'lucide-react';
import { SKILLS_DATA } from '../data';
import { Skill } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Frontend' | 'Backend' | 'AI & Data' | 'Tools & DevOps'>('All');

  const categories = ['All', 'Frontend', 'Backend', 'AI & Data', 'Tools & DevOps'] as const;

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    if (selectedCategory === 'All') return true;
    return skill.category === selectedCategory;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Frontend':
        return 'bg-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.7)]';
      case 'Backend':
        return 'bg-cyber-pink shadow-[0_0_10px_rgba(255,0,127,0.7)]';
      case 'AI & Data':
        return 'bg-cyber-purple shadow-[0_0_10px_rgba(192,0,255,0.7)]';
      case 'Tools & DevOps':
        return 'bg-cyber-yellow shadow-[0_0_10px_rgba(255,238,0,0.7)]';
      default:
        return 'bg-slate-400';
    }
  };

  const getCategoryThemeColor = (category: string) => {
    switch (category) {
      case 'Frontend':
        return 'text-cyber-cyan';
      case 'Backend':
        return 'text-cyber-pink';
      case 'AI & Data':
        return 'text-cyber-purple';
      case 'Tools & DevOps':
        return 'text-cyber-yellow';
      default:
        return 'text-slate-400';
    }
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
        return <Code2 size={16} />;
      case 'Backend':
        return <Server size={16} />;
      case 'AI & Data':
        return <Cpu size={16} />;
      case 'Tools & DevOps':
        return <Zap size={16} />;
      default:
        return <BadgeInfo size={16} />;
    }
  };

  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 text-white relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-cyber-purple/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-12 w-72 h-72 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-cyber-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-cyan font-bold">
              02 // STRUCTURAL SKILLS MATRIX
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Advanced Core Capabilities
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-xl mx-auto">
            Interactive metrics charting multi-tiered competencies in responsive product layout design and server scalability.
          </p>
        </div>

        {/* Filter categories tabs links */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedCategory(lvl)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                selectedCategory === lvl
                  ? 'bg-slate-900 border-cyber-cyan text-cyber-cyan shadow-neon-cyan/25'
                  : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {lvl === 'All' ? 'ALL CORES_({SK})' : lvl}
            </button>
          ))}
        </div>

        {/* Dynamic skills progress bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
              className="space-y-2 p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700/60 transition-colors group text-left"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className={`w-7 h-7 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center ${getCategoryThemeColor(skill.category)}`}>
                    {getIcon(skill.category)}
                  </div>
                  <div>
                    <span className="block font-display font-bold text-sm tracking-wide text-white group-hover:text-cyber-cyan transition-colors">
                      {skill.name}
                    </span>
                    <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <div className="font-mono text-xs font-bold text-slate-300">
                  <span className={`${getCategoryThemeColor(skill.category)}`}>{skill.level}</span>
                  <span className="text-slate-500"> / 100</span>
                </div>
              </div>

              {/* Progress track */}
              <div className="relative w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className={`absolute top-0 left-0 h-full rounded-full ${getCategoryColor(skill.category)}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini HUD Tech Key footer */}
        <div className="mt-16 p-4 rounded-xl bg-slate-900/30 border border-slate-800/50 flex flex-wrap gap-6 items-center justify-around text-slate-400 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyber-cyan shadow-neon-cyan" />
            <span>Frontend Platform Core</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyber-pink shadow-neon-pink" />
            <span>Backend Integration APIs</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyber-purple shadow-neon-purple" />
            <span>AI Models & Vector Grounding</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyber-yellow shadow-neon-yellow" />
            <span>DevOps Pipeline Systems</span>
          </div>
        </div>

      </div>
    </section>
  );
}
