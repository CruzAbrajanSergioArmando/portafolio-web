import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Sobre Mí', url: '#sobre-mi' },
  { label: 'Proyectos', url: '#proyectos' },
  { label: 'Contacto', url: '#contacto' },
];

const Header: React.FC<{ title?: string }> = ({ title = "SC" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section for nav highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-950/90 backdrop-blur-xl shadow-lg shadow-black/10 border-b border-navy-800/50'
          : 'bg-transparent'
      }`}
    >
      {/* Animated gradient line at top */}
      <div className="absolute top-0 left-0 w-full h-[2px] overflow-hidden">
        <motion.div
          className="h-full w-[200%]"
          style={{
            background: 'linear-gradient(90deg, transparent, #06B6D4, #8B5CF6, #06B6D4, transparent)',
          }}
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="container-base flex justify-between items-center py-3">
        {/* Logo with animated dot */}
        <motion.a
          href="/"
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-accent/20 group-hover:shadow-accent/40 transition-shadow duration-300">
              {title}
            </div>
            {/* Status dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-navy-950 animate-pulse" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight">Sergio Cruz</p>
            <p className="text-[11px] text-gray-500 leading-tight">Fullstack Developer</p>
          </div>
        </motion.a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item, i) => {
            const isActive = activeSection === item.url.replace('#', '');
            return (
              <motion.a
                key={item.label}
                href={item.url}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-accent'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}

          {/* CTA Button */}
          <motion.a
            href="mailto:cruz.abrajan.sergio.armando@gmail.com"
            className="ml-4 px-4 py-2 text-sm font-medium text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:scale-105 relative overflow-hidden group"
            style={{ background: 'linear-gradient(135deg, #06B6D4, #8B5CF6)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Hablemos
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
        </nav>

        {/* Mobile menu button */}
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          className="md:hidden icon-button" onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
            className="md:hidden bg-navy-900/95 backdrop-blur-xl border-t border-navy-800/50 overflow-hidden">
            <nav className="flex flex-col p-4 gap-1">
              {navItems.map((item, i) => {
                const isActive = activeSection === item.url.replace('#', '');
                return (
                  <motion.a key={item.label} href={item.url}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-accent bg-accent/10 border border-accent/20'
                        : 'text-gray-300 hover:text-accent hover:bg-navy-800/50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    {item.label}
                  </motion.a>
                );
              })}
              <motion.a
                href="mailto:cruz.abrajan.sergio.armando@gmail.com"
                className="mt-2 px-4 py-3 rounded-lg font-medium text-white text-center"
                style={{ background: 'linear-gradient(135deg, #06B6D4, #8B5CF6)' }}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                ✉ Hablemos
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;