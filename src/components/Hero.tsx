import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { ArrowRight, Route, Recycle, MapPin, Package } from 'lucide-react';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50">
      {/* Decorative grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              {t.hero.badge}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              {t.hero.title.split(' ').map((word, i) => (
                <span key={i} className={i === 0 ? 'text-teal-600 block sm:inline' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#features" className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-lg shadow-teal-600/20 hover:-translate-y-0.5">
                {t.hero.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-200 transition-all shadow-sm hover:shadow">
                {t.hero.secondaryCta}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg lg:max-w-full"
          >
            {/* Interactive Logistics Network Graph */}
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800 flex items-center justify-center p-4 sm:p-8">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]" />
              
              <div className="relative w-full h-full max-w-[400px] max-h-[400px] mx-auto">
                {/* Connecting Lines mapped exactly to node coordinates via viewBox */}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible z-0">
                  <defs>
                    <linearGradient id="grad1" x1="20" y1="20" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0D9488" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#0D9488" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="20" y1="80" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#0EA5E9" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="grad3" x1="80" y1="25" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="grad4" x1="50" y1="50" x2="85" y2="85" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  
                  {/* Static connection lines */}
                  <path d="M 20 20 Q 40 30 50 50" fill="none" stroke="url(#grad1)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                  <path d="M 20 80 Q 40 60 50 50" fill="none" stroke="url(#grad2)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                  <path d="M 80 25 Q 70 40 50 50" fill="none" stroke="url(#grad3)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                  <path d="M 50 50 Q 70 65 85 85" fill="none" stroke="url(#grad4)" strokeWidth="0.8" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />

                  {/* Animated data packets */}
                  <circle r="1.5" fill="#5EEAD4" filter="drop-shadow(0 0 4px #5EEAD4)">
                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M 20 20 Q 40 30 50 50" />
                  </circle>
                  <circle r="1.5" fill="#7DD3FC" filter="drop-shadow(0 0 4px #7DD3FC)">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M 20 80 Q 40 60 50 50" />
                  </circle>
                  <circle r="1.5" fill="#C4B5FD" filter="drop-shadow(0 0 4px #C4B5FD)">
                    <animateMotion dur="2.8s" repeatCount="indefinite" path="M 80 25 Q 70 40 50 50" />
                  </circle>
                  <circle r="1.5" fill="#34D399" filter="drop-shadow(0 0 4px #34D399)">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M 50 50 Q 70 65 85 85" />
                  </circle>
                </svg>

                {/* Node 1 */}
                <div className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2 p-2.5 bg-slate-900 border border-teal-500/40 rounded-xl shadow-lg z-10 text-teal-400 group hover:scale-110 transition-transform">
                  <Recycle className="w-5 h-5" />
                  <div className="absolute inset-0 rounded-xl bg-teal-400/20 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Node 2 */}
                <div className="absolute top-[80%] left-[20%] -translate-x-1/2 -translate-y-1/2 p-2.5 bg-slate-900 border border-sky-500/40 rounded-xl shadow-lg z-10 text-sky-400 group hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                  <div className="absolute inset-0 rounded-xl bg-sky-400/20 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Node 3 */}
                <div className="absolute top-[25%] left-[80%] -translate-x-1/2 -translate-y-1/2 p-2.5 bg-slate-900 border border-purple-500/40 rounded-xl shadow-lg z-10 text-purple-400 group hover:scale-110 transition-transform">
                  <Route className="w-5 h-5" />
                  <div className="absolute inset-0 rounded-xl bg-purple-400/20 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Node 4 (Destination) */}
                <div className="absolute top-[85%] left-[85%] -translate-x-1/2 -translate-y-1/2 p-2.5 bg-slate-900 border border-emerald-500/40 rounded-xl shadow-lg z-10 text-emerald-400 group hover:scale-110 transition-transform">
                  <Package className="w-5 h-5" />
                  <div className="absolute inset-0 rounded-xl bg-emerald-400/20 blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Center Engine Node */}
                <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 p-3.5 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl z-20">
                  <div className="relative w-8 h-8 rounded-full border border-teal-500/30 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-t border-teal-400 animate-[spin_3s_linear_infinite]" />
                    <div className="w-3 h-3 rounded-full bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.8)] animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
