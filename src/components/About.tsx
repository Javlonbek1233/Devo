import { motion } from 'motion/react';
import { User, Mail, MapPin, Activity, Award, GraduationCap, ShieldCheck, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const infoItems = [
    { label: 'Role', value: PERSONAL_INFO.title, icon: <User size={16} /> },
    { label: 'Primary Terminal', value: PERSONAL_INFO.email, icon: <Mail size={16} /> },
    { label: 'Geo Coordinate', value: PERSONAL_INFO.location, icon: <MapPin size={16} /> },
    { label: 'Network Integration', value: 'Active / Consultation', icon: <Activity size={16} /> },
    { label: 'Specialization', value: 'Full-Stack & Intelligent Systems', icon: <Cpu size={16} /> }
  ];

  return (
    <section
      id="about"
      className="py-24 bg-slate-900/40 border-y border-slate-900 text-slate-900 dark:text-white relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-cyber-pink" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-pink font-bold">
              01 // DECRYPTING BIOMETRICS
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            About Aria Vance
          </h2>
        </div>

        {/* Visual Content Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column A: Futuristic Glowing Cyber Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-80 h-96">
              {/* Outer boundary lines */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyber-cyan via-cyber-pink to-cyber-purple opacity-30 blur-sm group-hover:opacity-75 transition duration-500" />
              <div className="absolute inset-0 rounded-2xl bg-slate-950 p-2 border border-slate-800">
                <div className="w-full h-full rounded-xl bg-slate-900 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Decorative Cyber Grid overlay on vector */}
                  <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-950/80 z-10" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.04)_1px,transparent_1px)] bg-[size:100%_12px] opacity-40 z-10 pointer-events-none animate-pulse" />
                  
                  {/* High Quality Technological Abstract Avatar */}
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                    alt="Aria Vance Portrait"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* Corner brackets */}
                  <span className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan z-20" />
                  <span className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan z-20" />
                  <span className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyber-pink z-20" />
                  <span className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyber-pink z-20" />

                  {/* Code Overlay Indicator */}
                  <div className="absolute bottom-6 left-6 z-20 font-mono text-[9px] text-white/95 bg-slate-950/90 border border-slate-800/80 px-2.5 py-1.5 rounded-md flex items-center gap-1.5 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>COGNITIVE_GRID: APPROVED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Professional Matrix Details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-left">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-cyber-cyan">
                Lead Architect & Mindful Creative
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                {PERSONAL_INFO.longBio}
              </p>
            </div>

            {/* Matrix details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {infoItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/55 border border-slate-100 dark:border-slate-850 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 text-cyber-cyan flex items-center justify-center border border-cyber-cyan/20">
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                      {item.label}
                    </div>
                    <div className="font-sans text-xs sm:text-sm font-semibold text-slate-700 dark:text-white">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Accents / Core Belief banners */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl border border-dashed border-slate-250 dark:border-slate-800 text-center">
                <div className="inline-flex text-cyber-cyan justify-center mb-1">
                  <Award size={18} />
                </div>
                <div className="font-display font-extrabold text-sm dark:text-white">Clean Architecture</div>
                <div className="font-mono text-[8px] text-slate-400">SOLID PATTERNS</div>
              </div>

              <div className="p-3 rounded-xl border border-dashed border-slate-250 dark:border-slate-800 text-center">
                <div className="inline-flex text-cyber-pink justify-center mb-1">
                  <GraduationCap size={18} />
                </div>
                <div className="font-display font-extrabold text-sm dark:text-white">HCI Science</div>
                <div className="font-mono text-[8px] text-slate-400">USER EXPERIENCE</div>
              </div>

              <div className="p-3 rounded-xl border border-dashed border-slate-250 dark:border-slate-800 text-center">
                <div className="inline-flex text-cyber-yellow justify-center mb-1">
                  <ShieldCheck size={18} />
                </div>
                <div className="font-display font-extrabold text-sm dark:text-white">Security-First</div>
                <div className="font-mono text-[8px] text-slate-400">PROXY WRAPPERS</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
