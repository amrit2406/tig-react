import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiHome, FiCompass, FiLayers } from 'react-icons/fi';

const divisions = [
  {
    id: '01',
    title: 'Structural Construction',
    subtitle: 'Industrial, Commercial & Residential',
    icon: <FiHome className="text-2xl" />,
    description: 'Executing complex blueprints with absolute structural fidelity. From deep foundational engineering to high-rise frameworks, we deliver premium turnkey infrastructure designed to endure.',
    capabilities: ['Turnkey Contracting', 'Civil Engineering', 'Project Management']
  },
  {
    id: '02',
    title: 'Bespoke Interior Design',
    subtitle: 'Luxury Spatial Architecture',
    icon: <FiCompass className="text-2xl" />,
    description: 'Curating luxury living and working environments. We bridge minimalist geometry, sophisticated lighting design, and premium materiality to transform physical spaces into sensory experiences.',
    capabilities: ['Spatial Planning', 'Material Curation', 'Custom Fit-outs']
  },
  {
    id: '03',
    title: 'Advanced Brick Manufacturing',
    subtitle: 'Sustainable Material Innovation',
    icon: <FiLayers className="text-2xl" />,
    description: 'Manufacturing eco-friendly, high-density structural blocks and premium facing bricks. Engineered with optimal thermal efficiency and immense load-bearing capacity for modern builds.',
    capabilities: ['Fly-Ash Ecosystems', 'High-Density Blocks', 'Custom Facing Bricks']
  }
];

export default function Divisions() {
  return (
    <section id="divisions" className="w-full bg-white text-slate-900 py-24 lg:py-32 border-t border-slate-100 selection:bg-red-600 selection:text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Fixed/Sticky Concept Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 block mb-3">
              Corporate Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-950 leading-tight mb-6">
              Three Disciplines.<br />
              <span className="font-medium">One Unified Standard.</span>
            </h2>
            <p className="text-sm text-slate-500 font-light leading-relaxed mb-8">
              Tostyam Infa Group operates as an integrated lifecycle partner—manufacturing foundational elements, erecting structures, and refining final interior geometry.
            </p>
            
            {/* Minimalist Graphic Element */}
            <div className="w-12 h-[1px] bg-slate-300"></div>
          </div>

          {/* Right Column: Interactive Divisions Stack */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {divisions.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group relative bg-slate-50/50 hover:bg-slate-50 p-8 lg:p-12 border border-slate-100 transition-all duration-400 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Top Row: Meta & Icon */}
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono tracking-widest text-slate-400 group-hover:text-red-600 transition-colors font-semibold">
                      {item.id}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 bg-white border border-slate-200/60 px-2 py-0.5">
                      Division
                    </span>
                  </div>
                  <div className="text-slate-400 group-hover:text-slate-950 transition-colors duration-300">
                    {item.icon}
                  </div>
                </div>

                {/* Middle Row: Content */}
                <div className="mb-8">
                  <h3 className="text-xl lg:text-2xl font-medium tracking-tight text-slate-950 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs tracking-wider text-red-600 uppercase font-medium mb-4">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 font-light leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row: Capabilities & CTA */}
                <div className="pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.capabilities.map((cap, idx) => (
                      <span 
                        key={idx} 
                        className="text-[11px] font-medium tracking-wide text-slate-500 bg-white/80 px-2.5 py-1 border border-slate-200/40"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {/* Dynamic CTA Link */}
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-950 group-hover:text-red-600 transition-colors">
                    <span>View Portfolio</span>
                    <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Premium Accent Line - Left edge expanding on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-0 group-hover:w-[4px] bg-red-600 transition-all duration-300 ease-out" />
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}