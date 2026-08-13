import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Database, Cpu, Server, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export const Architecture = () => {
  const { t } = useLanguage();

  const techStack = [
    { icon: <Database className="w-5 h-5" />, title: 'PostgreSQL & PostGIS', desc: t.tech.db, color: 'text-zinc-900', bg: 'bg-white' },
    { icon: <Cpu className="w-5 h-5" />, title: 'Google OR-Tools', desc: t.tech.opt, color: 'text-zinc-900', bg: 'bg-white' },
    { icon: <Server className="w-5 h-5" />, title: 'REST API', desc: t.tech.backend, color: 'text-zinc-900', bg: 'bg-white' },
    { icon: <Smartphone className="w-5 h-5" />, title: 'Android (Kotlin)', desc: t.tech.mobile, color: 'text-zinc-900', bg: 'bg-white' },
  ];

  return (
    <section id="tech" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">{t.tech.title}</h2>
          <div className="w-16 h-1.5 bg-teal-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 text-lg">{t.tech.description}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-slate-900 rounded-3xl p-6 border border-slate-800 hover:border-teal-500/50 hover:bg-slate-800/80 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-slate-950 border border-slate-800 group-hover:border-teal-500/30 transition-colors`}>
                {React.cloneElement(tech.icon as React.ReactElement, { className: "w-6 h-6 text-teal-400" })}
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-100 tracking-tight">{tech.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
