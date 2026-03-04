import React from 'react';
import { Rocket, Satellite, Radio, Zap, Shield, Globe, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export const SpaceWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <Rocket className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Space Domain</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Orbital Asset Tracking & Space Situational Awareness</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">Orbital Objects</span>
            <span className="text-sm font-bold text-white">42,105</span>
          </div>
          <div className="w-[1px] bg-[#2A6F6F]/20" />
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">Active Satellites</span>
            <span className="text-sm font-bold text-emerald-500">8,421</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Satellite Constellations */}
        <div className="col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-6">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Satellite className="w-4 h-4 text-[#2A6F6F]" /> Active Constellations
            </h3>
            
            <div className="space-y-5">
              {[
                { name: 'STARLINK-V2', count: 4205, status: 'OPERATIONAL', health: 98 },
                { name: 'GPS-III', count: 31, status: 'OPERATIONAL', health: 100 },
                { name: 'GALILEO', count: 24, status: 'MAINTENANCE', health: 85 },
                { name: 'BEIDOU', count: 35, status: 'OPERATIONAL', health: 99 },
              ].map(item => (
                <div key={item.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-tight">
                    <div className="flex flex-col">
                      <span className="text-white font-bold">{item.name}</span>
                      <span className="text-[8px] text-[#2A6F6F]">{item.count} ASSETS</span>
                    </div>
                    <span className={item.status === 'OPERATIONAL' ? 'text-emerald-500' : 'text-orange-500'}>{item.status}</span>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.health}%` }}
                      className={`h-full ${item.health > 90 ? 'bg-emerald-500' : 'bg-orange-500'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#2A6F6F]" /> Signal Intelligence
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {[
                { id: 'SIG-442', freq: '14.2 GHz', type: 'ENCRYPTED', strength: 88 },
                { id: 'SIG-109', freq: '2.4 GHz', type: 'BROADCAST', strength: 42 },
                { id: 'SIG-771', freq: '45.1 GHz', type: 'BURST', strength: 95 },
                { id: 'SIG-223', freq: '12.8 GHz', type: 'ENCRYPTED', strength: 76 },
              ].map(sig => (
                <div key={sig.id} className="p-2 bg-black/40 border border-[#2A6F6F]/10 rounded-sm flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white font-bold">{sig.id}</span>
                    <span className="text-[8px] text-[#2A6F6F] uppercase">{sig.freq} // {sig.type}</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(bar => (
                      <div 
                        key={bar} 
                        className={`w-1 h-3 rounded-full ${sig.strength > bar * 20 ? 'bg-[#2A6F6F]' : 'bg-[#2A6F6F]/10'}`} 
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Orbital Visualization Placeholder */}
        <div className="col-span-5 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2A6F6F05_0%,transparent_70%)]" />
            
            {/* Orbital HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none p-6">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#2A6F6F]" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Orbital View: LEO</span>
                  </div>
                  <span className="text-[8px] text-[#2A6F6F] uppercase">Altitude: 2,000 KM</span>
                </div>
                <div className="text-right flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Epoch: 2026.064</span>
                  <span className="text-[8px] text-[#2A6F6F] uppercase">Tracking: 12,402 ASSETS</span>
                </div>
              </div>
            </div>

            {/* Earth Visualization Placeholder */}
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-80 h-80">
                {/* Earth Core */}
                <div className="absolute inset-20 bg-[#050505] border border-[#2A6F6F]/40 rounded-full flex items-center justify-center overflow-hidden">
                  <Globe className="w-24 h-24 text-[#2A6F6F]/20" />
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,#2A6F6F20_50%,transparent_55%)] bg-[length:200%_200%] animate-[shimmer_5s_linear_infinite]" />
                </div>
                
                {/* Orbital Rings */}
                <div className="absolute inset-0 border border-[#2A6F6F]/10 rounded-full animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-8 border border-[#2A6F6F]/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
                <div className="absolute inset-16 border border-[#2A6F6F]/30 rounded-full animate-[spin_20s_linear_infinite]" />
                
                {/* Satellite Points */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 10 + Math.random() * 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      top: '50%',
                      left: '50%',
                      transformOrigin: `${140 + Math.random() * 40}px center`,
                      opacity: 0.3 + Math.random() * 0.7
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div className="flex gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[8px] text-[#2A6F6F] uppercase">Orbital Velocity</span>
                  <span className="text-xs font-bold text-white">7.8 KM/S</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[8px] text-[#2A6F6F] uppercase">Inclination</span>
                  <span className="text-xs font-bold text-white">53.2°</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[8px] text-white uppercase tracking-widest">Lock Target</button>
                <button className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-[8px] text-red-500 uppercase tracking-widest">De-Orbit</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Space Weather & Alerts */}
        <div className="col-span-3 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-4">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500" /> Space Weather
            </h3>
            <div className="space-y-4">
              {[
                { label: 'SOLAR FLARE', value: 'MODERATE', color: 'text-orange-500' },
                { label: 'GEOMAGNETIC', status: 'STORM', value: 'G2', color: 'text-red-500' },
                { label: 'RADIATION', value: 'NORMAL', color: 'text-emerald-500' },
              ].map(item => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-[8px] text-[#2A6F6F] uppercase tracking-widest">{item.label}</span>
                  <div className={`text-xs font-bold ${item.color}`}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#2A6F6F]" /> Collision Alerts
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {[
                { id: 'CONJ-991', prob: '1:10,000', time: '12:42 UTC', risk: 'LOW' },
                { id: 'CONJ-042', prob: '1:500', time: '14:15 UTC', risk: 'HIGH' },
                { id: 'CONJ-772', prob: '1:25,000', time: '18:30 UTC', risk: 'LOW' },
              ].map(conj => (
                <div key={conj.id} className={`p-2 border-l-2 bg-black/40 rounded-sm flex flex-col gap-1 ${conj.risk === 'HIGH' ? 'border-red-500' : 'border-[#2A6F6F]/30'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-white font-bold">{conj.id}</span>
                    <span className={`text-[8px] font-bold ${conj.risk === 'HIGH' ? 'text-red-500' : 'text-[#2A6F6F]'}`}>{conj.risk}</span>
                  </div>
                  <div className="flex justify-between text-[8px] text-[#2A6F6F] uppercase">
                    <span>Prob: {conj.prob}</span>
                    <span>TCA: {conj.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
