import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

function CountUpNumber({ value, suffix = "" }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.floor(latest));
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, {
        duration: 2,
        ease: [0.25, 1, 0.5, 1],
      });
      return () => controls.stop();
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest.toLocaleString() + suffix;
      }
    });
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const statsData = [
  { id: 1, number: 150, suffix: "+", label: "Structures Delivered", subtext: "Residential and heavy civil builds completed." },
  { id: 2, number: 12, suffix: "M+", label: "Bricks Distributed", subtext: "High-density structural units manufactured." },
  { id: 3, number: 45, suffix: "", label: "Bespoke Interiors", subtext: "Premium luxury spaces fully conceptualized." },
  { id: 4, number: 100, suffix: "%", label: "Structural Integrity", subtext: "Rigorous corporate metrics kept uniform." }
];

export default function Stats() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 text-slate-900 py-24 px-6 md:px-12 lg:px-24 border-t border-b border-slate-200/60 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="#3b82f6"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>
      
      {/* Floating accent elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 lg:divide-x lg:divide-slate-200">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="flex flex-col justify-between pt-4 lg:first:pl-0 lg:pl-8 group relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Decorative corner accents */}
              {/* <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-600/20"></div>
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-blue-600/20"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-600/20"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-blue-600/20"></div> */}
              
              <div>
                {/* Enhanced number display with animation */}
                <div className="relative mb-6">
                  <div className="text-5xl md:text-6xl font-light tracking-tight text-slate-900 mb-3 font-mono flex items-center">
                    <span className="group-hover:text-blue-600 transition-colors duration-300">
                      <CountUpNumber value={stat.number} suffix={stat.suffix} />
                    </span>
                  </div>
                  {/* Animated accent line */}
                  <motion.div 
                    className="absolute bottom-0 left-0 h-[2px] bg-slate-300 w-0"
                    whileHover={{ width: "100%", backgroundColor: "#3b82f6" }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                
                {/* Enhanced label */}
                <h4 className="text-xs uppercase tracking-widest text-slate-800 font-semibold mb-3">
                  {stat.label}
                </h4>
              </div>
              
              {/* Enhanced subtext */}
              <p className="text-sm text-slate-500 font-light leading-relaxed max-w-xs mt-2">
                {stat.subtext}
              </p>
              
              {/* Floating accent on hover */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative accent line at bottom */}
        <motion.div 
          className="mt-16 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </section>
  );
}