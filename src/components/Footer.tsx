import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-teal-600 p-1.5 rounded-lg">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl text-slate-900 tracking-tight">DİS<span className="text-teal-600">Opt</span></span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>
          
          <div className="md:text-right">
            <h4 className="font-semibold text-sm text-slate-900 mb-3 tracking-tight uppercase">{t.nav.contact}</h4>
            <a href="mailto:info@disopt.com" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">
              info@disopt.com
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} DİS Optimizasyon Platformu. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
