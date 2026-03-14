import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Database, Cpu } from 'lucide-react';

export default function CacheVis() {
  const [step, setStep] = useState(0);

  const runSimulation = () => {
    setStep(0);
    setTimeout(() => setStep(1), 500); // CPU requests
    setTimeout(() => setStep(2), 1500); // L1 miss
    setTimeout(() => setStep(3), 2500); // L2 miss
    setTimeout(() => setStep(4), 3500); // Main memory hit
    setTimeout(() => setStep(5), 4500); // Data returned
  };

  return (
    <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col items-center mt-6">
      <button 
        onClick={runSimulation} 
        disabled={step > 0 && step < 5}
        className="mb-12 px-6 py-3 bg-purple-500 hover:bg-purple-400 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-purple-500/20"
      >
        Simulate Data Fetch
      </button>
      
      <div className="flex items-center gap-2 md:gap-4 w-full max-w-3xl justify-between relative">
        {/* CPU */}
        <div className={`flex flex-col items-center z-10 transition-colors duration-300 ${step >= 1 ? 'text-purple-400' : 'text-slate-500'}`}>
          <Cpu className="w-10 h-10 md:w-12 md:h-12 mb-2" />
          <span className="font-bold text-sm md:text-base">CPU</span>
        </div>

        {/* L1 */}
        <div className={`flex flex-col items-center z-10 p-3 md:p-4 rounded-xl border-2 transition-colors duration-300 ${step === 1 ? 'border-yellow-400 bg-yellow-400/20 shadow-[0_0_15px_rgba(250,204,21,0.3)]' : step === 2 ? 'border-red-500 bg-red-500/20' : step === 5 ? 'border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-slate-700 bg-slate-800'}`}>
          <span className="font-bold text-white text-sm md:text-base">L1 Cache</span>
          <span className="text-xs text-slate-400">~4ns</span>
          <div className="h-4 mt-1">
            {step === 2 && <span className="text-red-400 text-xs font-bold">MISS</span>}
            {step === 5 && <span className="text-green-400 text-xs font-bold">CACHED</span>}
          </div>
        </div>

        {/* L2 */}
        <div className={`flex flex-col items-center z-10 p-3 md:p-4 rounded-xl border-2 transition-colors duration-300 ${step === 2 ? 'border-yellow-400 bg-yellow-400/20 shadow-[0_0_15px_rgba(250,204,21,0.3)]' : step === 3 ? 'border-red-500 bg-red-500/20' : step >= 4 ? 'border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-slate-700 bg-slate-800'}`}>
          <span className="font-bold text-white text-sm md:text-base">L2 Cache</span>
          <span className="text-xs text-slate-400">15-20ns</span>
          <div className="h-4 mt-1">
            {step === 3 && <span className="text-red-400 text-xs font-bold">MISS</span>}
            {step >= 4 && <span className="text-green-400 text-xs font-bold">CACHED</span>}
          </div>
        </div>

        {/* Main Memory */}
        <div className={`flex flex-col items-center z-10 p-3 md:p-4 rounded-xl border-2 transition-colors duration-300 ${step === 3 ? 'border-yellow-400 bg-yellow-400/20 shadow-[0_0_15px_rgba(250,204,21,0.3)]' : step >= 4 ? 'border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-slate-700 bg-slate-800'}`}>
          <Database className={`w-6 h-6 md:w-8 md:h-8 mb-2 ${step >= 4 ? 'text-green-400' : 'text-slate-400'}`} />
          <span className="font-bold text-white text-sm md:text-base text-center">Main Memory</span>
          <div className="h-4 mt-1">
            {step >= 4 && <span className="text-green-400 text-xs font-bold">HIT!</span>}
          </div>
        </div>

        {/* Connecting Line */}
        <div className="absolute top-1/2 left-[10%] right-[10%] h-1 bg-slate-700 -z-0 -translate-y-1/2 rounded-full"></div>
        
        {/* Moving Packet */}
        {step > 0 && step < 5 && (
          <motion.div 
            className="absolute top-1/2 w-4 h-4 bg-purple-400 rounded-full -translate-y-1/2 z-20 shadow-[0_0_15px_#c084fc]"
            initial={{ left: '5%' }}
            animate={{ 
              left: step === 1 ? '25%' : step === 2 ? '55%' : step === 3 ? '85%' : step === 4 ? '5%' : '5%' 
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </div>
      <div className="mt-10 text-center text-slate-300 h-8 font-medium bg-slate-800 px-6 py-2 rounded-full border border-slate-700">
        {step === 0 && "Ready to fetch data."}
        {step === 1 && "CPU requests data. Checking L1 Cache..."}
        {step === 2 && "L1 Miss. Checking L2 Cache..."}
        {step === 3 && "L2 Miss. Fetching from Main Memory..."}
        {step === 4 && "Main Memory Hit! Transferring data to CPU..."}
        {step === 5 && "Data received by CPU. Copies stored in L1 and L2 for next time."}
      </div>
    </div>
  );
}