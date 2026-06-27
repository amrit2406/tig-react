import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gradient-to-br from-slate-900 to-blue-900 text-slate-100 pt-32 pb-12 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="#60a5fa"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>
      
      {/* Floating accent elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-24">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4 block">
                Partner With Us
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-slate-100 max-w-lg leading-tight mb-6">
                Let's construct your vision.
              </h2>
              <p className="text-slate-300 font-light text-sm max-w-sm leading-relaxed">
                Whether you require volume material supplies, civil engineering execution, or luxury interior designs, our group delivers unified consistency.
              </p>
            </div>

            <div className="flex flex-col gap-4 text-sm text-slate-300 font-light">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <FiMapPin className="text-blue-400" />
                </div>
                <span>Bhubaneswar, Odisha, India</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <FiMail className="text-blue-400" />
                </div>
                <a href="mailto:contact@tostyam.com" className="hover:text-blue-400 transition-colors">contact@tostyam.com</a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <FiPhone className="text-blue-400" />
                </div>
                <a href="tel:+91" className="hover:text-blue-400 transition-colors">+91 XXXXX XXXXX</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold mb-2">
                Our Divisions
              </h4>
              {[
                { href: "#pillars", text: "Tostyam Bricks" },
                { href: "#pillars", text: "Tostyam Construction" },
                { href: "#pillars", text: "Tostyam Interior" }
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="text-sm font-light text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  whileHover={{ x: 5 }}
                >
                  <span>{item.text}</span>
                  <FiArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold mb-2">
                Company
              </h4>
              {[
                { href: "#about", text: "Philosophy" },
                { href: "#portfolio", text: "Case Studies" },
                { href: "#", text: "Privacy Terms" }
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="text-sm font-light text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  whileHover={{ x: 5 }}
                >
                  <span>{item.text}</span>
                  <FiArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-700 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col select-none">
            <span className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-slate-100">
              TOSTYAM <span className="text-blue-400">INFA</span> GROUP
            </span>
            <span className="text-[9px] tracking-[0.38em] uppercase text-blue-400 font-bold -mt-1 pl-[2px]">
              Bricks | Construction | Interior
            </span>
          </div>

          <div className="text-xs font-light text-slate-400 tracking-wide text-center md:text-right">
            &copy; {currentYear} Tostyam Infa Group. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}