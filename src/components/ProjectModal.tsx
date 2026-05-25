import { motion } from 'motion/react';
import { X, ExternalLink, Github, Calendar, Briefcase, User, Award, CircleDot } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Prevent clicks from propagating down to closure trigger
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      id="project-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative w-full max-w-4xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl shadow-cyber-cyan/10 overflow-hidden my-8"
      >
        {/* Glow bars */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-purple" />

        {/* Floating Close button */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-white hover:border-cyber-cyan/50 hover:shadow-neon-cyan/15 flex items-center justify-center transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Content columns */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Banner Column */}
          <div className="md:col-span-5 h-64 md:h-auto relative overflow-hidden bg-slate-950">
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-900/90 z-10" />
            <div className="absolute top-4 left-4 z-20">
              <span className="font-mono text-[9px] font-bold text-cyber-cyan uppercase tracking-widest px-2.5 py-1 rounded-md bg-slate-950/90 border border-cyber-cyan/30">
                {project.category}
              </span>
            </div>
            
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
            
            {/* Tech tag list */}
            <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2 text-left">
              <span className="font-mono text-[8.5px] text-slate-400 block uppercase tracking-wide">TECHNOLOGY STACK //</span>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[9px] text-white bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6 text-left max-h-[80vh] overflow-y-auto">
            
            <div className="space-y-1.5">
              <h3 className="font-display font-black text-2xl tracking-wide text-white">
                {project.title}
              </h3>
              <p className="font-mono text-[10px] text-cyber-cyan uppercase tracking-widest">
                [ {project.client} // CONTRACT RECORD ]
              </p>
            </div>

            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              {project.longDescription}
            </p>

            {/* Role, Client, Timeline Grid details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-800 py-4 font-sans text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                  <User size={12} className="text-cyber-cyan" />
                  <span>My Role</span>
                </div>
                <div className="font-semibold text-white">{project.role}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                  <Briefcase size={12} className="text-cyber-pink" />
                  <span>Client</span>
                </div>
                <div className="font-semibold text-white">{project.client}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                  <Calendar size={12} className="text-cyber-yellow" />
                  <span>Timeline</span>
                </div>
                <div className="font-semibold text-white">{project.timeline}</div>
              </div>
            </div>

            {/* Achievements loops */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase tracking-widest">
                <Award size={14} className="text-cyber-cyan" />
                <span>Primary Key Achievements</span>
              </div>
              <ul className="space-y-2.5">
                {project.achievements.map((ach, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-slate-350 leading-relaxed">
                    <CircleDot size={12} className="text-cyber-pink flex-shrink-0 mt-1" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex gap-4 pt-4 border-t border-slate-800">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-pink text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase hover:shadow-neon-cyan/20 transition-shadow text-center"
              >
                <ExternalLink size={14} />
                Launch App Instance
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-shrink-0 w-12 h-12 rounded-xl border border-slate-800 hover:border-cyber-purple/50 bg-slate-950 flex items-center justify-center text-slate-400 hover:text-cyber-purple hover:shadow-neon-purple/20 transition-all"
              >
                <Github size={18} />
              </a>
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
}
