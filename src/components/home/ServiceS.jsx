import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLayers, FiActivity, FiFeather, FiArrowRight } from 'react-icons/fi';

const businessPillars = [
  {
    id: "bricks",
    icon: <FiLayers className="text-2xl" />,
    title: "Tostyam Bricks",
    subtitle: "Material Foundations",
    description: "Manufacturing premium, high-density brickwork and raw structural materials engineered to withstand time and climate.",
    features: ["Eco-friendly manufacturing", "High-compressive load strength", "Custom structural casting"],
    image: "https://images.unsplash.com/photo-1581093197294-3f6a67d0d9c6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "construction",
    icon: <FiActivity className="text-2xl" />,
    title: "Tostyam Construction",
    subtitle: "Structural Engineering",
    description: "Heavy commercial and residential civil infrastructure executed with meticulous engineering standards and precise timelines.",
    features: ["Turnkey infrastructure execution", "Structural integrity planning", "Advanced project management"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "interior",
    icon: <FiFeather className="text-2xl" />,
    title: "Tostyam Interior",
    subtitle: "Bespoke Spaces",
    description: "High-end corporate and residential interior design crafting immersive spatial transformations that harmonize form and shadow.",
    features: ["Custom modular spatial layouts", "Premium ambient lighting design", "Curated material selection"],
    image: "https://images.unsplash.com/photo-1581093197294-3f6a67d0d9c6?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="pillars" className="w-full bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 py-24 lg:py-32 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Fixed/Sticky Concept Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-blue-600 block mb-3">
              Core Capabilities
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
            {businessPillars.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="group relative bg-white/50 hover:bg-white p-6 lg:p-8 border border-slate-100 transition-all duration-400 cursor-pointer flex flex-col md:flex-row overflow-hidden"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image Section */}
                <div className="md:w-2/5 relative mb-6 md:mb-0 md:mr-8">
                  <img 
                    src={item.image} 
                    alt={`${item.title} Service`} 
                    className="w-full h-48 md:h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-lg"></div>
                  <div className="absolute bottom-0 left-0 p-4 text-white">
                    <div className="text-xs uppercase tracking-[0.2em] opacity-80">{item.subtitle}</div>
                    <h3 className="text-lg font-medium">{item.title}</h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="md:w-3/5 flex flex-col justify-between">
                  {/* Top Row: Meta & Icon */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-slate-400 group-hover:text-blue-600 transition-colors duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-xl lg:text-2xl font-medium tracking-tight text-slate-950 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs tracking-wider text-blue-600 uppercase font-medium">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Description */}
                  <div className="mb-6">
                    <p className="text-sm text-slate-600 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Row: Features & CTA */}
                  <div className="pt-4 border-t border-slate-200/60">
                    {/* Features */}
                    <div className="mb-4">
                      <ul className="flex flex-wrap gap-2">
                        {item.features.map((feature, idx) => (
                          <span 
                            key={idx} 
                            className="text-[11px] font-medium tracking-wide text-slate-500 bg-white/80 px-2.5 py-1 border border-slate-200/40"
                          >
                            {feature}
                          </span>
                        ))}
                      </ul>
                    </div>

                    {/* Dynamic CTA Link */}
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-950 group-hover:text-blue-600 transition-colors">
                      <span>Learn more</span>
                      <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Premium Accent Line - Left edge expanding on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-0 group-hover:w-[4px] bg-blue-600 transition-all duration-300 ease-out" />
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}