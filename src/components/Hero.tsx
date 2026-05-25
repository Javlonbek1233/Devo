import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, ArrowRight, Download, Server, Cpu, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

const ROLE_WORDS = [
  'Creative Technologist',
  'Full-Stack AI Architect',
  'Interactive Interface Specialist',
  'Quantum Dev Systems Lead'
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [timeStr, setTimeStr] = useState('00:00:00 UTC');

  // Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = ROLE_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullWord.slice(0, currentText.length + 1));
        if (currentText.length === fullWord.length) {
          timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
          return;
        }
      } else {
        setCurrentText(fullWord.slice(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % ROLE_WORDS.length);
          return;
        }
      }
      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  // Real-time HUD Clock updating
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadCV = () => {
    // Generate an illustrative CV download experience
    const dummyCvContent = `
=== ARIA VANCE - CV SUMMARY ===
Role: Lead Architect & Creative Technologist
Location: San Francisco, CA
Skills: React 19, TypeScript, Next.js, Node.js, Express, Gemini SDK, LangChain, Pinescore.
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}
===============================
This is a simulated CV packet. In production, this anchors a real static PDF file.
`;
    const blob = new Blob([dummyCvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aria_Vance_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      window.scrollTo({
        top: portfolioSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-slate-950 text-white"
    >
      {/* Visual background decorations */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyber-cyan/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Column Text Details */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse shadow-neon-cyan" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-cyber-cyan font-bold">
              [ PORTAL ONLINE // ACTIVE STATUS ]
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-6xl tracking-tight leading-none"
          >
            I 'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-purple drop-shadow-[0_0_15px_rgba(0,240,255,0.25)]">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-8 font-mono text-lg sm:text-2xl text-slate-300 font-medium"
          >
            <span className="text-cyber-cyan font-bold">&gt; </span>
            {currentText}
            <span className="inline-block w-[3px] h-5 ml-1 bg-cyber-cyan animate-bounce" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl"
          >
            {PERSONAL_INFO.subtitle}. Merging pristine UI animations, particle layouts, and highly secure multi-agent logical wrappers into scalable digital experiences.
          </motion.p>

          {/* Social Links & Action Blocks */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center pt-2"
          >
            <button
              onClick={scrollToPortfolio}
              className="group relative px-6 py-3 rounded-xl font-display text-sm font-bold tracking-wider hover:shadow-neon-cyan/20 transition-all duration-300 cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-cyber-pink rounded-xl p-[1px]" />
              <span className="absolute inset-[1px] bg-slate-950 rounded-[11px] group-hover:bg-transparent transition-all" />
              <span className="relative flex items-center gap-2 group-hover:text-slate-950 transition-colors duration-300">
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300 text-cyber-cyan group-hover:text-slate-950" />
              </span>
            </button>

            <button
              onClick={handleDownloadCV}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700/60 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/5 hover:text-cyber-cyan font-display text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer"
            >
              <Download size={16} />
              Download CV
            </button>

            <div className="flex gap-2 items-center pl-2 border-l border-slate-800 h-10">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-slate-900 text-slate-400 hover:text-cyber-cyan hover:shadow-neon-cyan/10 transition-all border border-transparent hover:border-slate-800"
              >
                <Github size={18} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-slate-900 text-slate-400 hover:text-cyber-pink hover:shadow-neon-pink/10 transition-all border border-transparent hover:border-slate-800"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-slate-900 text-slate-400 hover:text-cyber-purple hover:shadow-neon-purple/10 transition-all border border-transparent hover:border-slate-800"
              >
                <Twitter size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column Interactive HUD Panel */}
        <div className="lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-sm rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md p-6 relative overflow-hidden group shadow-2xl shadow-cyber-cyan/5 hover:shadow-neon-cyan/10 transition-all duration-500"
          >
            {/* Ambient indicator lights */}
            <div className="absolute top-0 right-12 w-20 h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent animate-pulse" />
            <div className="absolute bottom-12 left-0 w-[1px] h-20 bg-gradient-to-b from-transparent via-cyber-pink to-transparent animate-pulse" />

            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-1.5 items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-pink animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan" />
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-yellow" />
              </div>
              <div className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                [ HUD_INTERFACE:v4.1.2]
              </div>
            </div>

            {/* Simulated Live Visuals Grid */}
            <div className="space-y-4">
              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-lg flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="p-1.5 bg-cyber-cyan/10 text-cyber-cyan rounded-md">
                    <Server size={14} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-slate-400">HOST INTEGRITY</div>
                    <div className="font-sans text-xs font-semibold">EDGE SERVER: ACTIVE</div>
                  </div>
                </div>
                <div className="font-mono text-xs text-cyber-cyan font-bold animate-pulse">99.81%</div>
              </div>

              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-lg flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <div className="p-1.5 bg-cyber-pink/10 text-cyber-pink rounded-md">
                    <Cpu size={14} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-slate-400">LOCAL CLOCK</div>
                    <div className="font-sans text-xs font-semibold text-slate-300">SYSTEM COORDINATE</div>
                  </div>
                </div>
                <div className="font-mono text-xs text-cyber-pink font-bold">{timeStr.slice(17, 25)}</div>
              </div>

              {/* Decorative HUD Waveform */}
              <div className="py-2">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">WAVE_MESH FEED</span>
                  <span className="font-mono text-[9px] text-cyber-cyan">[ 440hz SYNC ]</span>
                </div>
                <div className="h-10 bg-slate-950/90 border border-slate-800/80 rounded-lg overflow-hidden flex items-center justify-around px-2 relative">
                  {[20, 60, 40, 80, 50, 30, 70, 45, 90, 35, 65, 55, 75, 25, 60, 40, 80, 50, 30, 20].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [`${h}%`, `${Math.max(10, h - 30)}%`, `${Math.min(100, h + 20)}%`, `${h}%`] }}
                      transition={{ duration: 1.5 + (i % 3) * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-[3px] bg-cyber-cyan rounded-full shadow-neon-cyan/50"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Stats Block */}
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3 bg-slate-950/40 rounded-lg border border-slate-800/50">
                  <div className="font-mono text-[9px] text-slate-500">EXPERIENCE</div>
                  <div className="text-xl font-display font-black text-white">8+ YRS</div>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-lg border border-slate-800/50">
                  <div className="font-mono text-[9px] text-slate-500">DELIVERED</div>
                  <div className="text-xl font-display font-black text-cyber-cyan">40+ APPS</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-between items-center text-slate-500 font-mono text-[9px]">
              <span>NODE: CORE_AI_VANCE</span>
              <span className="animate-pulse">● STABLE STATE</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
