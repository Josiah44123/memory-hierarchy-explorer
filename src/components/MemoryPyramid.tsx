import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info } from 'lucide-react';

const levels = [
  { id: 'registers', name: 'Registers', color: 'bg-pink-500', width: 'w-1/5', speed: 'Fastest', cost: 'Highest', capacity: 'Smallest', desc: 'Inside CPU, immediate access' },
  { id: 'cache', name: 'Cache', color: 'bg-purple-500', width: 'w-2/5', speed: 'Very Fast', cost: 'Very High', capacity: 'Very Small', desc: 'Buffer between CPU and RAM' },
  { id: 'main-memory', name: 'Main Memory', color: 'bg-blue-500', width: 'w-3/5', speed: 'Fast', cost: 'High', capacity: 'Small', desc: 'Volatile, active programs' },
  { id: 'disk', name: 'Disk Memory', color: 'bg-teal-500', width: 'w-4/5', speed: 'Slow', cost: 'Low', capacity: 'Large', desc: 'Non-volatile, long-term storage' },
  { id: 'tape', name: 'Magnetic Tape', color: 'bg-emerald-500', width: 'w-full', speed: 'Slowest', cost: 'Lowest', capacity: 'Largest', desc: 'Serial access, archival backup' },
];

export default function MemoryPyramid() {
  const [activeLevel, setActiveLevel] = useState<string | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-slate-900/50 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-sm">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">The Memory Hierarchy</h2>
        <p className="text-slate-400">Hover or click on a level to explore the trade-offs.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
        {/* Pyramid Graphic */}
        <div className="flex-1 w-full max-w-md flex flex-col items-center gap-1 relative">
          {/* Trade-off arrows */}
          <div className="absolute -left-12 top-0 bottom-0 flex flex-col justify-between items-center py-4 text-xs font-mono text-slate-500">
            <div className="flex flex-col items-center">
              <span>Cost</span>
              <span>Speed</span>
              <span className="text-emerald-400 mt-1">â</span>
            </div>
            <div className="h-full w-px bg-gradient-to-b from-emerald-400/50 to-rose-400/50 my-2"></div>
            <div className="flex flex-col items-center">
              <span className="text-rose-400 mb-1">â</span>
              <span>Capacity</span>
            </div>
          </div>

          {levels.map((level, index) => (
            <motion.div
              key={level.id}
              className={`${level.width} ${level.color} h-16 md:h-20 rounded-lg flex items-center justify-center cursor-pointer relative overflow-hidden group shadow-lg`}
              onHoverStart={() => setActiveLevel(level.id)}
              onHoverEnd={() => setActiveLevel(null)}
              onClick={() => setActiveLevel(level.id === activeLevel ? null : level.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
              <span className="relative z-10 font-bold text-white tracking-wide text-sm md:text-base drop-shadow-md">
                {level.name}
              </span>
              
              {/* Active indicator */}
              {activeLevel === level.id && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute inset-0 border-2 border-white/50 rounded-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Info Panel */}
        <div className="flex-1 w-full min-h-[250px] bg-slate-800/50 rounded-2xl border border-slate-700 p-6 flex flex-col">
          <AnimatePresence mode="wait">
            {activeLevel ? (
              <motion.div
                key={activeLevel}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full"
              >
                {levels.filter(l => l.id === activeLevel).map(level => (
                  <div key={level.id} className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-4 h-4 rounded-full ${level.color}`}></div>
                      <h3 className="text-2xl font-bold text-white">{level.name}</h3>
                    </div>
                    
                    <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                      {level.desc}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-auto">
                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/50">
                        <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Speed</span>
                        <span className="text-emerald-400 font-mono font-bold text-lg">{level.speed}</span>
                      </div>
                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/50">
                        <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Cost / Bit</span>
                        <span className="text-rose-400 font-mono font-bold text-lg">{level.cost}</span>
                      </div>
                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/50 col-span-2">
                        <span className="block text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Capacity</span>
                        <span className="text-blue-400 font-mono font-bold text-lg">{level.capacity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full text-slate-500"
              >
                <Info className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-center">Select a level in the pyramid to view its characteristics and trade-offs.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
