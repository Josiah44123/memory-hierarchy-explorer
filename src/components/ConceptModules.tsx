import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { concepts } from '../data/conceptData';
import RegistersVis from './visualizations/RegistersVis';
import CacheVis from './visualizations/CacheVis';
import RamVis from './visualizations/RamVis';
import RomVis from './visualizations/RomVis';
import DiskVis from './visualizations/DiskVis';
import TapeVis from './visualizations/TapeVis';

export default function ConceptModules() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Concept Modules</h2>
        <p className="text-slate-400">Deep dive into each layer of the memory hierarchy with interactive visualizations.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {concepts.map((concept, index) => {
          const Icon = concept.icon;
          const isExpanded = expandedId === concept.id;

          return (
            <motion.div
              key={concept.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl border ${concept.borderColor} ${concept.bgColor} overflow-hidden backdrop-blur-sm transition-all duration-300 hover:shadow-lg`}
            >
              <button
                onClick={() => toggleExpand(concept.id)}
                className="w-full flex items-center justify-between p-6 focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-slate-900/50 border border-slate-700/50 ${concept.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100">{concept.title}</h3>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-400"
                >
                  <ChevronDown className="w-6 h-6" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-slate-700/30 mx-6">
                      <p className="text-slate-300 leading-relaxed text-lg mb-6">
                        {concept.content}
                      </p>
                      
                      {concept.subItems && concept.subItems.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          {concept.subItems.map((item, i) => (
                            <div key={i} className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/30">
                              <h4 className={`font-bold ${concept.color} mb-1`}>{item.title}</h4>
                              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Interactive Visualizations */}
                      {concept.id === 'registers' && <RegistersVis />}
                      {concept.id === 'cache' && <CacheVis />}
                      {concept.id === 'main-memory' && <RamVis />}
                      {concept.id === 'rom' && <RomVis />}
                      {concept.id === 'disk' && <DiskVis />}
                      {concept.id === 'tape' && <TapeVis />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
