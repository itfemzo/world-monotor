import React from 'react';
import { IntelFeed } from '../Panels/IntelFeed';
import { motion } from 'motion/react';
import { Terminal, Shield, AlertTriangle, Search } from 'lucide-react';

export const IntelWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <Terminal className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Intelligence Feed</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Real-time Global Threat Intelligence</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2A6F6F]/60" />
            <input 
              type="text" 
              placeholder="SEARCH INTEL..." 
              className="bg-black/40 border border-[#2A6F6F]/20 rounded-sm pl-9 pr-4 py-2 text-[10px] font-mono text-white placeholder:text-[#2A6F6F]/40 focus:outline-none focus:border-[#2A6F6F]/60 w-64"
            />
          </div>
          <button className="px-4 py-2 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
            Export Log
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Main Feed */}
        <div className="flex-[2] flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm overflow-hidden flex flex-col">
            <div className="p-3 border-b border-[#2A6F6F]/20 bg-[#2A6F6F]/5 flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest">Active Stream</span>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] text-emerald-500 uppercase">Live</span>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <IntelFeed />
            </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-4">
            <h3 className="text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Shield className="w-3 h-3" /> Threat Distribution
            </h3>
            <div className="space-y-4">
              {[
                { label: 'APT ACTIVITY', value: 'High', color: 'text-red-500' },
                { label: 'ZERO-DAY EXPLOITS', value: '3 Detected', color: 'text-orange-500' },
                { label: 'BOTNET PROPAGATION', value: 'Stable', color: 'text-emerald-500' },
                { label: 'DATA EXFILTRATION', value: 'Critical', color: 'text-red-500' },
              ].map(item => (
                <div key={item.label} className="flex flex-col gap-1">
                  <div className="flex justify-between text-[9px] uppercase tracking-tighter">
                    <span className="text-[#2A6F6F]/60">{item.label}</span>
                    <span className={item.color}>{item.value}</span>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '70%' }}
                      className={`h-full ${item.color.replace('text', 'bg')}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-4 flex-1">
            <h3 className="text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertTriangle className="w-3 h-3" /> Priority Alerts
            </h3>
            <div className="space-y-3">
              {[
                { time: '04:12', msg: 'Unusual traffic spike in Baltic region' },
                { time: '03:55', msg: 'New ransomware variant identified: "VOID_WALKER"' },
                { time: '03:20', msg: 'Credential stuffing attack on Gov portal' },
                { time: '02:45', msg: 'Satellite downlink interference detected' },
              ].map((alert, i) => (
                <div key={i} className="p-2 border-l-2 border-orange-500/50 bg-orange-500/5 flex flex-col gap-1">
                  <span className="text-[8px] text-orange-500 font-bold">{alert.time} UTC</span>
                  <p className="text-[9px] text-white/80 leading-tight">{alert.msg}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
