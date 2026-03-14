import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FastForward } from 'lucide-react';

export default function TapeVis() {
  const [isReading, setIsReading] = useState(false);
  const [progress, setProgress] = useState(0);

  const readData = () => {
    setIsReading(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsReading(false);
          return 100;
        }
        return p + 2;
      });
    }, 50);
  };

  return (
    <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col items-center mt-6">
      <h4 className="text-xl font-bold text-emerald-400 mb-2">Magnetic Tape</h4>
      <p className="text-slate-400 text-sm text-center mb-8 max-w-md">
        Slow serial access. To read data at the end of the tape, you must physically wind past all preceding data.
      </p>

      <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl border-2 border-slate-600 mb-8 relative shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          {/* Left Reel */}
          <motion.div 
            className="w-24 h-24 rounded-full border-4 border-slate-500 bg-slate-900 flex items-center justify-center relative shadow-inner"
            animate={{ rotate: isReading ? 360 : 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-2 h-full bg-slate-700 absolute"></div>
            <div className="h-2 w-full bg-slate-700 absolute"></div>
            <div className="w-8 h-8 bg-slate-800 rounded-full z-10 border border-slate-600"></div>
          </motion.div>

          {/* Tape Path */}
          <div className="flex-1 h-3 bg-slate-950 mx-4 relative overflow-hidden rounded-full border border-slate-700 shadow-inner">
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-emerald-500/80 shadow-[0_0_10px_#10b981]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Right Reel */}
          <motion.div 
            className="w-24 h-24 rounded-full border-4 border-slate-500 bg-slate-900 flex items-center justify-center relative shadow-inner"
            animate={{ rotate: isReading ? 360 : 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-2 h-full bg-slate-700 absolute"></div>
            <div className="h-2 w-full bg-slate-700 absolute"></div>
            <div className="w-8 h-8 bg-slate-800 rounded-full z-10 border border-slate-600"></div>
          </motion.div>
        </div>

        {/* Read Head */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-10 bg-slate-700 rounded-t-xl border-t-2 border-x-2 border-slate-500 flex items-center justify-center shadow-lg">
          <div className={`w-3 h-3 rounded-full transition-colors ${isReading ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-slate-900'}`}></div>
        </div>
      </div>

      <button 
        onClick={readData}
        disabled={isReading}
        className="flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-xl transition-colors disabled:opacity-50 shadow-lg shadow-emerald-500/20"
      >
        <FastForward className="w-5 h-5" />
        {isReading ? 'Seeking Data...' : 'Read Data Block'}
      </button>
    </div>
  );
}