import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: "The Obsidian Lounge",
    category: "Bespoke Interior Environment",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-7 md:row-span-2", 
  },
  {
    id: 2,
    title: "Automated Material Plant",
    category: "Manufacturing & Infrastructure",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-5 md:mt-12",
  },
  {
    id: 3,
    title: "Corporate High-Rise Shell",
    category: "Civil Construction Execution",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-5 md:-mt-12",
  },
  {
    id: 4,
    title: "Minimalist Terrazzo Studio",
    category: "Bespoke Interior Environment",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-7",
  },
];

const cardVariants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', y: 30 },
  visible: { 
    clipPath: 'inset(0% 0% 0% 0%)', 
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
  }
};

export default function ScrollRevealPortfolio() {
  return (
    <section id="portfolio" className="bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 py-32 px-6 md:px-12 lg:px-24 min-h-screen relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute right-0 top-12 text-[14vw] font-bold text-slate-200 select-none pointer-events-none font-sans tracking-tighter opacity-50">
        PORTFOLIO
      </div>
      
      {/* Subtle geometric pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="none" stroke="#1e293b" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-blue-600 font-semibold mb-3 block">
              Case Studies
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-slate-900 max-w-xl leading-tight">
              Executing raw structures and refined spaces.
            </h2>
          </div>
          <p className="text-slate-600 max-w-xs text-sm leading-relaxed font-light">
            A comprehensive overview of our layout portfolio—spanning brick supply arrangements, civil infrastructure, and modern interior staging.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`group relative flex flex-col justify-end overflow-hidden cursor-pointer ${project.gridClass}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-5%" }}
              variants={cardVariants}
            >
              {/* Image container with enhanced styling */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-white border border-slate-200 shadow-lg shadow-slate-100/50 rounded-xl">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover brightness-[0.95] group-hover:brightness-100 transition-all duration-700 ease-in-out"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Enhanced overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-80 group-hover:opacity-20 transition-opacity duration-500" />
                
                {/* Enhanced hover button */}
                <motion.div 
                  className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-sm text-slate-900 shadow-lg rounded-lg opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <FiArrowUpRight className="text-xl text-blue-600" />
                </motion.div>

                {/* Decorative corner elements */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-600/20"></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-blue-600/20"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-600/20"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-blue-600/20"></div>
              </div>

              {/* Enhanced content section */}
              <div className="mt-6 pt-1 flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.2em] uppercase text-blue-600 font-semibold">
                  {project.category}
                </span>
                <h3 className="text-xl font-medium text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative accent element */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent max-w-2xl mx-auto"></div>
      </div>
    </section>
  );
}