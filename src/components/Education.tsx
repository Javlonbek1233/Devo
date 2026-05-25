import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar, Landmark } from 'lucide-react';
import { EDUCATION_DATA } from '../data';

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-slate-50 dark:bg-slate-900/40 text-slate-900 dark:text-white relative overflow-hidden"
    >
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyber-pink/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-cyber-cyan" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-cyan font-bold">
              06 // ACADEMIC PROFILE
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Education & Academic Honors
          </h2>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200/50 dark:border-slate-800 flex flex-col justify-between hover:scale-[1.01] hover:shadow-neon-cyan/5 hover:border-cyber-cyan/30 transition-all group"
            >
              <div className="space-y-6">
                
                {/* Degree Tag Block */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center border border-slate-200/10 shadow-sm">
                    <GraduationCap size={24} className="text-cyber-cyan group-hover:text-cyber-pink transition-colors" />
                  </div>
                  <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-55 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    ACCREDITED
                  </span>
                </div>

                {/* Body metadata */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-cyber-pink font-bold flex items-center gap-1">
                      <Landmark size={12} />
                      {edu.institution}
                    </span>
                    <span className="text-slate-500">//</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-lg tracking-wide text-slate-800 dark:text-white group-hover:text-cyber-cyan transition-colors">
                    {edu.degree}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-405 text-xs sm:text-sm leading-relaxed font-sans font-light">
                    {edu.description}
                  </p>
                </div>

                {/* Achievements block */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-900">
                  <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                    ACADEMIC NOTIFICATIONS_
                  </span>
                  <ul className="space-y-2.5">
                    {edu.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex gap-2.5 items-start text-xs font-sans text-slate-650 dark:text-slate-400">
                        <Award size={14} className="text-cyber-pink flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Decorative design footer node */}
              <div className="mt-6 font-mono text-[8px] text-slate-400">
                CLASS: {edu.period.slice(-4)} // INDEXED DATA VERIFIED
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
