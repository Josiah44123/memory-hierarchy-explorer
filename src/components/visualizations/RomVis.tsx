import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Zap, Grid3X3, Lock } from 'lucide-react';

const romTypes = [
  { id: 'prom', name: 'PROM', desc: 'Programmable once. Permanent.', icon: Lock, action: 'Burn Fuse', color: 'text-slate-400' },
  { id: 'eprom', name: 'EPROM', desc: 'Erased through a glass window using UV light.', icon: Sun, action: 'Expose to UV', color: 'text-purple-400' },
  { id: 'eeprom', name: 'EEPROM', desc: 'Erased electrically at the byte level.', icon: Zap, action: 'Zap Byte', color: 'text-yellow-400' },
  { id: 'flash', name: 'Flash', desc: 'Erased electrically in large blocks.', icon: Grid3X3, action: 'Erase Block', color: 'text-indigo-400' },
];

export default function RomVis() {
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const triggerAnimation = (id: string) => {
    setAnimatingId(id);
    setTimeout(() => setAnimatingId(null), 1500);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 mt-6">
      {romTypes.map(rom => {
        const isAnimating = animatingId === rom.id;
        
        return (
          <div key={rom.id} className="p-6 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col items-center text-center relative overflow-hidden">
            <h4 className={`text-xl font-bold mb-2 ${rom.color}`}>{rom.name}</h4>
            <p className="text-slate-400 text-sm mb-6 h-10">{rom.desc}</p>
            
            <div className="relative w-32 h-32 bg-slate-800 rounded-xl border-2 border-slate-600 flex items-center justify-center mb-6 shadow-inner">
              {/* Base Chip */}
              <div className="w-20 h-20 bg-slate-950 rounded-lg flex items-center justify-center border border-slate-700 shadow-lg relative overflow-hidden">
                <span className="text-xs font-mono text-slate-500 z-10">DATA</span>
                
                {/* Animations */}
                {isAnimating && rom.id === 'prom' && (
                  <motion.div initial={{ opacity: 0, scale: 2 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex items-center justify-center bg-red-500/20 z-20">
                    <Lock className="w-10 h-10 text-red-500" />
                  </motion.div>
                )}
                {isAnimating && rom.id === 'eprom' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5 }} className="absolute inset-0 bg-purple-500/60 flex items-center justify-center shadow-[inset_0_0_30px_#a855f7] z-20" />
                )}
                {isAnimating && rom.id === 'eeprom' && (
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: [0, 1, 0], x: [ -20, 0, 20 ] }} transition={{ duration: 0.5, repeat: 2 }} className="absolute inset-0 flex items-center justify-center z-20">
                    <Zap className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_15px_#facc15]" />
                  </motion.div>
                )}
                {isAnimating && rom.id === 'flash' && (
                  <motion.div initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: 50 }} transition={{ duration: 1 }} className="absolute inset-0 bg-indigo-500 flex items-center justify-center z-20">
                    <span className="text-white font-bold text-[10px]">ERASING</span>
                  </motion.div>
                )}
              </div>
            </div>

            <button 
              onClick={() => triggerAnimation(rom.id)}
              disabled={isAnimating}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl transition-colors border border-slate-600 disabled:opacity-50 shadow-md"
            >
              {rom.action}
            </button>
          </div>
        );
      })}
    </div>
  );
}