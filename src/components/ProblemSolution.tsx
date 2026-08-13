import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertOctagon, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const ProblemSolution = () => {
  const { t } = useLanguage();

  return (
    <section id="problem" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">{t.problemSolution.title}</h2>
          <div className="w-16 h-1.5 bg-teal-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Problem Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-slate-100 rounded-3xl p-8 sm:p-10 border border-slate-200 transition-transform"
          >
            <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <AlertOctagon className="w-7 h-7 text-slate-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">{t.problemSolution.problemTitle}</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              {t.problemSolution.problemDesc}
            </p>
          </motion.div>

          {/* Solution Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-teal-900/5 border border-teal-100 ring-4 ring-teal-50/50 relative overflow-hidden transition-transform"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-teal-50 border border-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">{t.problemSolution.solutionTitle}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {t.problemSolution.solutionDesc}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
