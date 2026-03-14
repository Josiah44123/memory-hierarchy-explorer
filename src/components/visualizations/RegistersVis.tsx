import React, { useState } from 'react';
import { motion } from 'motion/react';

const regData = {
  PC: { name: 'Program Counter (PC)', desc: 'Holds the address of the next instruction to be executed.' },
  IR: { name: 'Instruction Register (IR)', desc: 'Holds the current instruction being executed.' },
  MAR: { name: 'Memory Address Register (MAR)', desc: 'Holds the memory address being read from or written to.' },
  MDR: { name: 'Memory Data Register (MDR)', desc: 'Holds the data being read from or written to memory.' },
  ALU: { name: 'Arithmetic Logic Unit (ALU)', desc: 'Performs mathematical and logical operations. Stores temporary answers.' },
  CU: { name: 'Control Unit (CU)', desc: 'Directs the operation of the processor.' },
  R0: { name: 'General Purpose Registers (R0, R1...)', desc: 'Quick-access shelves for temporary data.' }
};

export default function RegistersVis() {
  const [active, setActive] = useState<keyof typeof regData | null>(null);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 bg-slate-900/50 rounded-xl border border-slate-700 mt-6">
      <div className="flex-1 border-2 border-slate-600 rounded-xl p-6 relative bg-slate-800/50">
        <h4 className="absolute top-2 left-4 text-slate-400 font-bold tracking-widest text-sm">CPU</h4>
        <div className="grid grid-cols-2 gap-8 mt-4">
          <div className="flex flex-col gap-3">
            {['MAR', 'PC', 'IR'].map(reg => (
              <motion.button 
                key={reg} 
                whileHover={{ scale: 1.05 }} 
                onClick={() => setActive(reg as keyof typeof regData)} 
                className={`p-3 rounded border font-bold transition-colors ${active === reg ? 'bg-pink-500/20 border-pink-500 text-pink-300' : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-pink-500/50'}`}
              >
                {reg}
              </motion.button>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {['MDR', 'R0', 'ALU', 'CU'].map(reg => (
              <motion.button 
                key={reg} 
                whileHover={{ scale: 1.05 }} 
                onClick={() => setActive(reg as keyof typeof regData)} 
                className={`p-3 rounded border font-bold transition-colors ${active === reg ? 'bg-pink-500/20 border-pink-500 text-pink-300' : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-pink-500/50'}`}
              >
                {reg}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center p-6 bg-slate-800/80 rounded-xl border border-slate-700 min-h-[200px]">
        {active ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={active}>
            <h5 className="text-xl font-bold text-pink-400 mb-2">{regData[active].name}</h5>
            <p className="text-slate-300 leading-relaxed">{regData[active].desc}</p>
          </motion.div>
        ) : (
          <p className="text-slate-500 text-center">Click a register or unit in the CPU diagram to see its specific function.</p>
        )}
      </div>
    </div>
  );
}