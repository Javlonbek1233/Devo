import { Laptop, Cpu, Palette, CheckCircle, Smartphone, Terminal } from 'lucide-react';
import { SERVICES_DATA } from '../data';

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return <Laptop size={24} className="text-cyber-cyan" />;
      case 'Cpu':
        return <Cpu size={24} className="text-cyber-pink" />;
      case 'Palette':
        return <Palette size={24} className="text-cyber-purple" />;
      default:
        return <Terminal size={24} className="text-cyber-cyan" />;
    }
  };

  const getCardStyle = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return 'hover:-translate-y-2 hover:border-cyber-cyan/40 hover:shadow-neon-cyan/15';
      case 'Cpu':
        return 'hover:-translate-y-2 hover:border-cyber-pink/40 hover:shadow-neon-pink/15';
      case 'Palette':
        return 'hover:-translate-y-2 hover:border-cyber-purple/40 hover:shadow-neon-purple/15';
      default:
        return 'hover:-translate-y-2 hover:border-cyber-cyan/40 hover:shadow-neon-cyan/15';
    }
  };

  const getBulletStyle = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return 'text-cyber-cyan';
      case 'Cpu':
        return 'text-cyber-pink';
      case 'Palette':
        return 'text-cyber-purple';
      default:
        return 'text-cyber-cyan';
    }
  };

  return (
    <section
      id="services"
      className="py-24 bg-slate-50 dark:bg-slate-900/40 text-slate-900 dark:text-white relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 translate-x-1/2 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in-up">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-cyber-purple" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">
              03 // CORE CAPABILITY SERVICES
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Consultancy Solutions
          </h2>
        </div>

        {/* Services Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.id}
              className={`bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800 flex flex-col justify-between transition-all duration-300 text-left group cursor-pointer ${getCardStyle(srv.iconName)}`}
            >
              <div className="space-y-6">
                
                {/* Header Icon Block */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center border border-slate-200/10 shadow-sm">
                    {getIcon(srv.iconName)}
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    {srv.priceRange}
                  </span>
                </div>

                {/* Body details */}
                <div className="space-y-2">
                  <h3 className="font-display font-black text-lg tracking-wide text-slate-800 dark:text-white group-hover:text-cyber-cyan dark:group-hover:text-cyber-cyan transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-450 text-xs sm:text-sm font-sans leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                {/* Feature checklist */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-900">
                  <span className="block font-mono text-[9px] text-slate-405 dark:text-slate-500 uppercase tracking-widest mb-3">
                    COMPLIMENTARY PACK_
                  </span>
                  <ul className="space-y-2">
                    {srv.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs font-sans text-slate-600 dark:text-slate-400">
                        <CheckCircle size={14} className={`flex-shrink-0 ${getBulletStyle(srv.iconName)}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Bottom indicators */}
              <div className="mt-8 flex items-center justify-between text-slate-400 font-mono text-[10px] tracking-wider uppercase border-t border-slate-105 dark:border-slate-900 pt-4">
                <span>CONTRACT RATE</span>
                <span className={`font-black ${getBulletStyle(srv.iconName)} group-hover:translate-x-1 transition-transform`}>
                  INQUIRE &gt;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Trust bar */}
        <div className="mt-16 text-center border-t border-slate-200/40 dark:border-slate-900/50 pt-10">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 md:gap-12 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
            <span className="font-display font-black text-lg tracking-widest">STANFORD HCI</span>
            <span className="font-display font-black text-lg tracking-widest">COGNITIVE LABS</span>
            <span className="font-display font-black text-lg tracking-widest">CYBERSPACE</span>
            <span className="font-display font-black text-lg tracking-widest">APEX LABS</span>
          </div>
        </div>

      </div>
    </section>
  );
}
