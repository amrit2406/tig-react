import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const lineVariants = {
    hidden: { y: "100%" },
    visible: { 
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 1] }
    }
  };

  const containerVariants = {
    visible: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center overflow-hidden pt-24">
      {/* Premium geometric pattern overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geometric" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <polygon points="30,0 60,30 30,60 0,30" stroke="#1a365d" fill="none" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geometric)" />
        </svg>
      </div>
      
      {/* Elegant gradient accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-900/10 to-indigo-800/10 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Subtle decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-blue-900/10 rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-blue-900/10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Hero Typography */}
        <motion.div 
          className="lg:col-span-7 flex flex-col"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="overflow-hidden mb-4">
            <motion.span variants={lineVariants} className="text-xs uppercase tracking-[0.3em] text-blue-900 font-semibold block opacity-80">
              TOSTYAM INFA GROUP
            </motion.span>
          </div>

          <div className="overflow-hidden mb-3">
            <motion.h1 variants={lineVariants} className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-slate-900 leading-[1.1]">
              Engineering Foundations.
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mb-8">
            <motion.h1 variants={lineVariants} className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-800 leading-[1.1]">
              Curating <span className="text-blue-600 font-semibold">Bespoke Interiors.</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden max-w-xl mb-12">
            <motion.p variants={lineVariants} className="text-slate-600 font-light text-base md:text-lg leading-relaxed">
              We close the loop on construction. Manufacturing premium brickwork, building heavy infrastructure, and designing luxury residential and commercial spaces.
            </motion.p>
          </div>

          <motion.div variants={lineVariants} className="flex flex-wrap gap-5">
            <motion.a 
              href="#portfolio" 
              className="px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-medium text-sm tracking-widest uppercase rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Explore Projects</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
            
            <motion.a 
              href="#pillars" 
              className="px-8 py-4 border border-slate-300 text-slate-700 font-medium text-sm tracking-widest uppercase rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Our Capabilities</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>
          
          {/* Decorative accent line */}
          <div className="mt-8 h-px bg-gradient-to-r from-transparent via-blue-900/30 to-transparent max-w-md"></div>
        </motion.div>

        {/* Hero Geometric Image Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
          className="lg:col-span-5 relative aspect-[4/5] bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden"
        >
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-900/20"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-blue-900/20"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-900/20"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-blue-900/20"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" 
            alt="Luxury Architectural Interior" 
            className="w-full h-full object-cover"
          />
          
          {/* Subtle overlay for better contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
          
          {/* Floating accent */}
          <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-blue-900/10 backdrop-blur-sm"></div>
        </motion.div>

      </div>
    </section>
  );
}