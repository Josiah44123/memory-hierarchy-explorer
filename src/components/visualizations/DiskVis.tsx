import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function DiskVis() {
  const [hovered, setHovered] = useState<'magnetic' | 'optical' | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 mt-6">
      <div 
        className="p-6 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col items-center transition-colors hover:border-teal-500/50"
        onMouseEnter={() => setHovered('magnetic')}
        onMouseLeave={() => setHovered(null)}
      >
        <h4 className="text-xl font-bold text-teal-400 mb-2">Magnetic Disk</h4>
        <p className="text-slate-400 text-sm text-center mb-8 h-10">Hard disks & Floppy disks. Uses magnetic fields on spinning platters.</p>
        
        <div className="relative w-48 h-48 rounded-full border-4 border-slate-600 bg-slate-800 flex items-center justify-center overflow-hidden shadow-2xl">
          <motion.div 
            className="w-full h-full rounded-full border-[24px] border-slate-700"
            animate={{ rotate: hovered === 'magnetic' ? 360 : 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-px bg-slate-600 absolute top-1/2"></div>
            <div className="h-full w-px bg-slate-600 absolute left-1/2"></div>
          </motion.div>
          <div className="absolute w-12 h-12 bg-slate-900 rounded-full border-4 border-slate-500 z-10 shadow-inner"></div>
          
          {/* Read/Write Head */}
          <motion.div 
            className="absolute top-4 right-4 w-24 h-3 bg-teal-500 origin-bottom-right rounded-full z-20 shadow-lg"
            animate={{ rotate: hovered === 'magnetic' ? [0, -20, 10, -10, 0] : 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-6 text-xs text-slate-500 font-mono uppercase tracking-widest">Hover to spin</p>
      </div>

      <div 
        className="p-6 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col items-center transition-colors hover:border-teal-500/50"
        onMouseEnter={() => setHovered('optical')}
        onMouseLeave={() => setHovered(null)}
      >
        <h4 className="text-xl font-bold text-teal-400 mb-2">Optical Disk</h4>
        <p className="text-slate-400 text-sm text-center mb-8 h-10">CD, DVD, BluRay. Uses lasers to read pits and lands.</p>
        
        <div className="relative w-48 h-48 rounded-full border-2 border-slate-500 bg-gradient-to-tr from-purple-500/20 via-cyan-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden shadow-2xl">
          <motion.div 
            className="w-full h-full rounded-full"
            animate={{ rotate: hovered === 'optical' ? -360 : 0 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            {/* Rainbow reflection effect */}
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.3),transparent)]"></div>
          </motion.div>
          <div className="absolute w-10 h-10 bg-slate-950 rounded-full border-2 border-slate-400 z-10 shadow-inner"></div>
          
          {/* Laser */}
          <AnimatePresence>
            {hovered === 'optical' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-0 left-1/2 w-1.5 h-24 bg-red-500 shadow-[0_0_15px_#ef4444] origin-bottom z-20 rounded-full"
              />
            )}
          </AnimatePresence>
        </div>
        <p className="mt-6 text-xs text-slate-500 font-mono uppercase tracking-widest">Hover to read</p>
      </div>
    </div>
  );
}