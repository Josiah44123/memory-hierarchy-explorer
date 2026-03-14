import React from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import MemoryPyramid from './components/MemoryPyramid';
import ConceptModules from './components/ConceptModules';
import Quiz from './components/Quiz';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Memory<span className="text-cyan-400">Hierarchy</span>
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#pyramid" className="hover:text-cyan-400 transition-colors">Pyramid</a>
            <a href="#concepts" className="hover:text-cyan-400 transition-colors">Concepts</a>
            <a href="#quiz" className="hover:text-cyan-400 transition-colors">Mastery Quiz</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col gap-24">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
              Understand the Core of Computing.
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10">
              Explore the delicate balance between speed, cost, and capacity in modern computer architecture.
            </p>
            <a 
              href="#pyramid"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
            >
              Start Exploring
            </a>
          </motion.div>
        </section>

        {/* Pyramid Section */}
        <section id="pyramid" className="scroll-mt-32">
          <MemoryPyramid />
        </section>

        {/* Concepts Section */}
        <section id="concepts" className="scroll-mt-32">
          <ConceptModules />
        </section>

        {/* Quiz Section */}
        <section id="quiz" className="scroll-mt-32">
          <Quiz />
        </section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 bg-slate-950 py-12 text-center text-slate-500">
        <p>Interactive Computer Science Education Module</p>
      </footer>
    </div>
  );
}
