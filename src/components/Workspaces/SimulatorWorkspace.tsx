import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShieldAlert, Activity, Play, RotateCcw, AlertCircle } from 'lucide-react';

export const SimulatorWorkspace: React.FC = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [escalationLevel, setEscalationLevel] = useState(24);

  const startSimulation = () => {
    setIsSimulating(true);
    // Mock simulation progress
    const interval = setInterval(() => {
      setEscalationLevel(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSimulating(false);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5);
      });
    }, 500);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setEscalationLevel(24);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Escalation Simulator</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Predictive Conflict Modeling Engine</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={resetSimulation}
            className="flex items-center gap-2 px-4 py-2 bg-black/40 border border-[#2A6F6F]/20 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/10 transition-all"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
          <button 
            onClick={startSimulation}
            disabled={isSimulating}
            className={`flex items-center gap-2 px-6 py-2 border text-[10px] font-bold uppercase tracking-widest transition-all ${
              isSimulating 
                ? 'bg-orange-500/20 border-orange-500/50 text-orange-500 cursor-not-allowed' 
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/20'
            }`}
          >
            <Play className="w-3 h-3" /> {isSimulating ? 'SIMULATING...' : 'START SIMULATION'}
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Simulation Controls & Parameters */}
        <div className="col-span-4 flex flex-col gap-4 overflow-y-auto pr-2">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#2A6F6F]" /> Scenario Parameters
            </h3>
            
            <div className="space-y-6">
              {[
                { label: 'Cyber Aggression Level', value: 65 },
                { label: 'Economic Sanction Pressure', value: 42 },
                { label: 'Diplomatic Isolation', value: 18 },
                { label: 'Military Readiness', value: 88 },
              ].map(param => (
                <div key={param.label} className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase tracking-tight">
                    <span className="text-[#2A6F6F]/60">{param.label}</span>
                    <span className="text-white font-bold">{param.value}%</span>
                  </div>
                  <input 
                    type="range" 
                    defaultValue={param.value}
                    className="w-full h-1 bg-black/60 rounded-full appearance-none cursor-pointer accent-[#2A6F6F]"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#2A6F6F]/10">
              <h4 className="text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest mb-4">Conflict Region</h4>
              <select className="w-full bg-black/40 border border-[#2A6F6F]/20 rounded-sm p-2 text-[10px] text-white font-mono focus:outline-none">
                <option>SOUTH CHINA SEA</option>
                <option>EASTERN EUROPE</option>
                <option>MIDDLE EAST / LEVANT</option>
                <option>ARCTIC CIRCLE</option>
              </select>
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-orange-500" /> Risk Assessment
            </h3>
            <div className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-sm">
              <p className="text-[10px] text-orange-500/80 leading-relaxed font-mono">
                Current model suggests a <span className="font-bold text-orange-500">72% probability</span> of kinetic escalation within 48 hours if cyber-attacks on power grids continue.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Visualization & Output */}
        <div className="col-span-8 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm relative overflow-hidden flex flex-col">
            {/* Simulation HUD */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-4 left-4 flex flex-col gap-1">
                <span className="text-[8px] text-[#2A6F6F] uppercase">Simulation ID: SIM-9921-X</span>
                <span className="text-[8px] text-[#2A6F6F] uppercase">Engine: NEURAL_CONFLICT_V4</span>
              </div>
              <div className="absolute top-4 right-4 text-right">
                <span className="text-[10px] text-white font-bold uppercase">Status: {isSimulating ? 'RUNNING' : 'IDLE'}</span>
              </div>
            </div>

            {/* Main Viz Area */}
            <div className="flex-1 flex items-center justify-center p-12">
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Radial Progress */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="120"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    className="text-[#2A6F6F]/10"
                  />
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="120"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 120}
                    animate={{ strokeDashoffset: (2 * Math.PI * 120) * (1 - escalationLevel / 100) }}
                    className={escalationLevel > 80 ? 'text-red-500' : escalationLevel > 50 ? 'text-orange-500' : 'text-emerald-500'}
                  />
                </svg>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-white tracking-tighter">{escalationLevel}%</span>
                  <span className="text-[10px] text-[#2A6F6F] uppercase tracking-widest font-bold">Escalation Index</span>
                </div>

                {/* Decorative Rings */}
                <div className="absolute inset-[-20px] border border-[#2A6F6F]/10 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-[-40px] border border-[#2A6F6F]/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
              </div>
            </div>

            {/* Simulation Log */}
            <div className="h-48 border-t border-[#2A6F6F]/20 bg-black/40 p-4 overflow-y-auto font-mono">
              <div className="space-y-1">
                <div className="text-[9px] text-[#2A6F6F]">[00:00:01] INITIALIZING SCENARIO: "SOUTH_CHINA_SEA_FLASHPOINT"</div>
                <div className="text-[9px] text-[#2A6F6F]">[00:00:02] LOADING GEOPOLITICAL VECTORS...</div>
                <div className="text-[9px] text-[#2A6F6F]">[00:00:03] CALCULATING PROBABILITIES...</div>
                {isSimulating && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[9px] text-emerald-500"
                  >
                    [00:00:05] SIMULATION ACTIVE: DETECTING ESCALATION TRIGGERS...
                  </motion.div>
                )}
                {escalationLevel > 50 && (
                  <div className="text-[9px] text-orange-500">[00:00:12] WARNING: DIPLOMATIC CHANNELS COLLAPSING</div>
                )}
                {escalationLevel > 80 && (
                  <div className="text-[9px] text-red-500 font-bold">[00:00:25] CRITICAL: KINETIC ENGAGEMENT IMMINENT</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
