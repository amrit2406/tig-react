import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#pillars", label: "Our Businesses" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-900/90 backdrop-blur-lg py-4 border-b border-slate-800 shadow-lg' 
          : 'bg-slate-900/90 py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Branding */}
        <div className="flex flex-col cursor-pointer">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">
              Tostyam <span className="text-blue-400">Infa</span> Group
            </span>
          </motion.div>
          <span className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-slate-400 font-light -mt-1">
            Bricks • Construction • Interior
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-sm font-light text-slate-300 hover:text-blue-400 transition-colors duration-200 relative group"
              whileHover={{ y: -2 }}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
          
          <motion.a
            href="#contact"
            className="px-4 py-2 border border-blue-500/30 text-slate-100 bg-blue-500/10 hover:bg-blue-500 hover:border-blue-500 transition-all duration-300 rounded-sm flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get In Touch</span>
            <FiArrowRight className="text-xs" />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <motion.button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-slate-100 p-2 rounded-lg hover:bg-slate-800 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-light text-slate-300 hover:text-blue-400 transition-colors duration-200 py-2 flex items-center justify-between group"
                  whileHover={{ x: 5 }}
                >
                  <span>{item.label}</span>
                  <FiArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
              
              <motion.a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 px-4 py-3 bg-blue-500 text-white rounded-sm flex items-center justify-center gap-2 font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Get In Touch</span>
                <FiArrowRight />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}