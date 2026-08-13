/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProblemSolution } from './components/ProblemSolution';
import { Features } from './components/Features';
import { Architecture } from './components/Architecture';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-teal-200 selection:text-teal-900 antialiased">
        <Navbar />
        <main>
          <Hero />
          <About />
          <ProblemSolution />
          <Features />
          <Architecture />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
