import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function RamVis() {
  const [activeTab, setActiveTab] = useState<'sram-dram' | 'sdram-ddr'>('sram-dram');

  return (
    <div className="flex flex-col gap-6 p-4 bg-slate-900/50 rounded-xl border border-slate-700 mt-6">
      <div className="flex justify-center gap-4 border-b border-slate-700 pb-4">
        <button 
          onClick={() => setActiveTab('sram-dram')} 
          className={`px-6 py-2 font-bold rounded-xl transition-all ${activeTab === 'sram-dram' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          SRAM vs DRAM
        </button>
        <button 
          onClick={() => setActiveTab('sdram-ddr')} 
          className={`px-6 py-2 font-bold rounded-xl transition-all ${activeTab === 'sdram-ddr' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          SDRAM vs DDR SDRAM
        </button>
      </div>

      {activeTab === 'sram-dram' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-600 relative overflow-hidden group">
            <h4 className="text-xl font-bold text-blue-400 mb-4">SRAM (Static RAM)</h4>
            <ul className="text-slate-300 space-y-3 mb-8 relative z-10">
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Uses Flip-Flops (multiple transistors)</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> No refresh needed</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Faster, more expensive</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Used for Cache</li>
            </ul>
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }} 
              className="absolute -bottom-12 -right-12 w-48 h-48 border-4 border-blue-500/10 rounded-2xl flex items-center justify-center z-0"
            >
              <span className="text-blue-500/10 font-black text-2xl rotate-45">FLIP-FLOP</span>
            </motion.div>
          </div>
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-600 relative overflow-hidden group">
            <h4 className="text-xl font-bold text-blue-400 mb-4">DRAM (Dynamic RAM)</h4>
            <ul className="text-slate-300 space-y-3 mb-8 relative z-10">
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Uses 1 Transistor + 1 Capacitor</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Must be constantly refreshed</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Slower, cheaper, higher capacity</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Used for Main Memory</li>
            </ul>
            <div className="absolute bottom-6 right-6 flex flex-col items-center z-10">
              <div className="w-10 h-20 border-2 border-slate-500 rounded-b-xl relative overflow-hidden bg-slate-900">
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 bg-blue-500 shadow-[0_0_15px_#3b82f6]"
                  animate={{ height: ['100%', '10%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-mono tracking-widest">REFRESH</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center p-6 bg-slate-800/50 rounded-xl border border-slate-600">
          <h4 className="text-xl font-bold text-blue-400 mb-8">Clock Signal Data Transfer</h4>
          
          <div className="w-full max-w-2xl space-y-16">
            {/* SDRAM */}
            <div className="relative">
              <h5 className="text-white font-bold mb-2">SDRAM (Single Data Rate)</h5>
              <p className="text-sm text-slate-400 mb-6">Transfers data only on the <span className="text-blue-400 font-bold">rising edge</span> of the clock.</p>
              <div className="relative h-20 w-full border-b border-slate-600 flex items-end">
                {/* Square wave SVG */}
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 0 80 L 10 80 L 10 20 L 30 20 L 30 80 L 50 80 L 50 20 L 70 20 L 70 80 L 90 80 L 90 20 L 100 20" fill="none" stroke="#475569" strokeWidth="2" />
                  {/* Rising edge markers */}
                  <circle cx="10" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                  <circle cx="50" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                  <circle cx="90" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                </svg>
                <div className="absolute top-0 left-[10%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[50%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[90%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
              </div>
            </div>

            {/* DDR SDRAM */}
            <div className="relative">
              <h5 className="text-white font-bold mb-2">DDR SDRAM (Double Data Rate)</h5>
              <p className="text-sm text-slate-400 mb-6">Transfers data on <span className="text-blue-400 font-bold">BOTH</span> the rising and falling edges of the clock.</p>
              <div className="relative h-20 w-full border-b border-slate-600 flex items-end">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 0 80 L 10 80 L 10 20 L 30 20 L 30 80 L 50 80 L 50 20 L 70 20 L 70 80 L 90 80 L 90 20 L 100 20" fill="none" stroke="#475569" strokeWidth="2" />
                  {/* Rising and falling edge markers */}
                  <circle cx="10" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                  <circle cx="30" cy="50" r="4" fill="#10b981" className="drop-shadow-[0_0_5px_#10b981]" />
                  <circle cx="50" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                  <circle cx="70" cy="50" r="4" fill="#10b981" className="drop-shadow-[0_0_5px_#10b981]" />
                  <circle cx="90" cy="50" r="4" fill="#3b82f6" className="drop-shadow-[0_0_5px_#3b82f6]" />
                </svg>
                <div className="absolute top-0 left-[10%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[30%] -translate-x-1/2 text-xs text-emerald-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[50%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[70%] -translate-x-1/2 text-xs text-emerald-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
                <div className="absolute top-0 left-[90%] -translate-x-1/2 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded">DATA</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}