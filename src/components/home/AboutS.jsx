import React from 'react';
import { motion } from 'framer-motion';

const coreValues = [
  {
    id: 1,
    icon: "🏗️",
    title: "Structural Integrity",
    description: "Engineering precision and uncompromising quality in every project."
  },
  {
    id: 2,
    icon: "🌱",
    title: "Sustainable Innovation",
    description: "Eco-friendly materials and processes for a greener future."
  },
  {
    id: 3,
    icon: "🎨",
    title: "Design Excellence",
    description: "Aesthetic innovation that harmonizes form and function."
  },
  {
    id: 4,
    icon: "🤝",
    title: "Client Partnership",
    description: "Collaborative approach to bring visions to life."
  }
];

export default function About() {
  return (
    <section id="about" className="bg-gradient-to-br from-slate-50 to-blue-50 text-slate-900 py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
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
        
        <div className="mb-24 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-blue-600 font-semibold mb-3 inline-block">
            Our Story
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
            Engineering foundations for tomorrow's built environment.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left column - Text content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Founded in 1995, Tostyam Infa Group has evolved from a regional brick manufacturer to a vertically integrated construction powerhouse. Our journey spans three decades of innovation, quality craftsmanship, and unwavering commitment to excellence.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                Today, we operate across the entire construction lifecycle - from material manufacturing to structural engineering and interior design. This integrated approach allows us to maintain uncompromising quality control at every stage of development.
              </p>
            </motion.div>

            {/* Mission statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-lg shadow-slate-100/50"
            >
              <h3 className="text-xl font-medium text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600">
                To create sustainable, innovative, and aesthetically superior built environments that enhance human experience while respecting our planet's resources.
              </p>
            </motion.div>
          </div>

          {/* Right column - Visual elements */}
          <div className="lg:col-span-6">
            {/* Main image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] mb-8 rounded-xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" 
                alt="Construction Excellence" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-medium">25+ Years of Excellence</h3>
              </div>
            </motion.div>

            {/* Stats counter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-4"
            >
              <div className="bg-white border border-slate-200 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">150+</div>
                <div className="text-xs text-slate-500">Projects</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-xs text-slate-500">Team</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">12M+</div>
                <div className="text-xs text-slate-500">Bricks</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Core values section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-blue-600 font-semibold mb-3 inline-block">
              Core Values
            </span>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">
              The principles that guide our journey
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="font-medium text-slate-900 mb-2">{value.title}</h4>
                <p className="text-sm text-slate-500">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative accent element */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent max-w-2xl mx-auto"></div>
      </div>
    </section>
  );
}