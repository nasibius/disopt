import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Target, TrendingDown, Clock, Search } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  const { t } = useLanguage();

  const goals = [
    { icon: <TrendingDown className="w-5 h-5 text-[#4F772D]" />, text: t.about.bullet1 },
    { icon: <Clock className="w-5 h-5 text-[#4F772D]" />, text: t.about.bullet2 },
    { icon: <Search className="w-5 h-5 text-[#4F772D]" />, text: t.about.bullet3 },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              {t.about.title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {t.about.description}
            </p>
            
            <ul className="space-y-4">
              {goals.map((goal, index) => (
                <li key={index} className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100">
                    {React.cloneElement(goal.icon as React.ReactElement, { className: "w-5 h-5 text-teal-600" })}
                  </div>
                  <span className="text-slate-800 text-sm font-semibold">{goal.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.1)] border border-slate-200/50">
              <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop" 
                alt="Recycling and Logistics" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 via-transparent to-transparent" />
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 tracking-tight">MVP</div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Pilot City Focus</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
