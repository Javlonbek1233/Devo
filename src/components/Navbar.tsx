import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  isDark: boolean;
  toggleDarkMode: () => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' }
];

export default function Navbar({ isDark, toggleDarkMode }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scrolling to change style and track active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 120;
      
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/10 shadow-neon-cyan/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="relative w-10 h-10 rounded-lg bg-gradient-to-tr from-cyber-cyan to-cyber-pink p-[1px] shadow-neon-cyan/30 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-slate-950 rounded-lg group-hover:opacity-0 transition-opacity duration-300" />
            <span className="relative font-display font-bold text-lg text-white group-hover:text-slate-950 transition-colors duration-300">
              AV
            </span>
          </div>
          <div>
            <span className="block font-display font-black text-sm tracking-widest text-slate-800 dark:text-white uppercase">
              {PERSONAL_INFO.name}
            </span>
            <span className="block font-mono text-[10px] text-cyber-cyan tracking-wider">
              [ CREATIVE TECH ]
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative px-3.5 py-1.5 rounded-full font-display text-xs tracking-wide transition-all duration-300 cursor-pointer ${
                activeSection === link.id
                  ? 'text-cyber-cyan font-bold bg-cyber-cyan/10 ring-1 ring-cyber-cyan/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/10 dark:hover:bg-slate-800/25'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.span
                  layoutId="activeGlow"
                  className="absolute -bottom-1 left-4 right-4 h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-pink shadow-[0_0_8px_rgba(0,240,255,0.7)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle visual theme"
            className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200/10 hover:border-cyber-cyan/45 hover:bg-cyber-cyan/5 hover:text-cyber-cyan transition-all duration-300 hover:shadow-neon-cyan/10 cursor-pointer"
          >
            {isDark ? <Sun size={18} className="text-cyber-cyan" /> : <Moon size={18} className="text-slate-800" />}
          </button>

          {/* Prompt Action CTA */}
          <button
            onClick={() => scrollToSection('contact')}
            className="group relative px-5 py-2 rounded-lg font-display text-xs font-semibold tracking-wide text-white overflow-hidden shadow-sm hover:shadow-neon-cyan/20 transition-all duration-300 cursor-pointer"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-cyber-purple p-[1px] rounded-lg" />
            <span className="absolute inset-[1px] bg-slate-950 rounded-[7px] group-hover:opacity-0 transition-opacity duration-300" />
            <span className="absolute inset-0 bg-gradient-to-r from-cyber-cyan/90 to-cyber-pink/90 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-1.5 group-hover:text-slate-900 transition-colors duration-300">
              <Sparkles size={14} className="text-cyber-cyan group-hover:text-slate-900 transition-colors" />
              Initialize Portal
            </span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Dark Mode Toggle (Mobile) */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle visual theme"
            className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200/10 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            {isDark ? <Sun size={18} className="text-cyber-cyan" /> : <Moon size={18} />}
          </button>

          {/* Toggle Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200/10 text-slate-700 dark:text-slate-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden w-full bg-slate-950/95 backdrop-blur-lg border-b border-slate-200/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2 flex flex-col items-stretch">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-3 rounded-lg text-left font-display text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                    activeSection === link.id
                      ? 'text-cyber-cyan bg-cyber-cyan/10 font-bold border-l-2 border-cyber-cyan'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-pink text-white font-display text-center font-bold text-sm tracking-wider shadow-md cursor-pointer"
                >
                  INITIALIZE PORTAL
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
