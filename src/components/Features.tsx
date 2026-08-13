import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Map, GitMerge, BarChart3, ShieldAlert, Users, Network } from 'lucide-react';
import { motion } from 'motion/react';

export const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Map className="w-5 h-5 text-blue-500" />,
      title: t.features.f1_title,
      description: t.features.f1_desc,
    },
    {
      icon: <GitMerge className="w-5 h-5 text-green-500" />,
      title: t.features.f2_title,
      description: t.features.f2_desc,
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-purple-500" />,
      title: t.features.f3_title,
      description: t.features.f3_desc,
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-orange-500" />,
      title: t.features.f4_title,
      description: t.features.f4_desc,
    },
    {
      icon: <Users className="w-5 h-5 text-indigo-500" />,
      title: t.features.f5_title,
      description: t.features.f5_desc,
    },
    {
      icon: <Network className="w-5 h-5 text-cyan-500" />,
      title: t.features.f6_title,
      description: t.features.f6_desc,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">{t.features.title}</h2>
          <div className="w-16 h-1.5 bg-teal-500 mx-auto rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-slate-50 rounded-[2rem] p-8 border border-transparent hover:bg-white hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
                {React.cloneElement(feature.icon as React.ReactElement, { className: "w-6 h-6 text-teal-600" })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-3">{feature.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
