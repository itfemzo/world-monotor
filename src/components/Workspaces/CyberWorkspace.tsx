import React from 'react';
import { ShieldAlert, ShieldCheck, Activity, Lock, Cpu, Network, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const CyberWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Cyber Command</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Global Network Defense & Offensive Operations</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-sm">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">DEFCON 2</span>
          </div>
          <button className="px-4 py-2 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
            Initiate Countermeasures
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Network Health & Infrastructure */}
        <div className="col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-6">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Network className="w-4 h-4 text-[#2A6F6F]" /> Infrastructure Health
            </h3>
            
            <div className="space-y-4">
              {[
                { label: 'BACKBONE CONNECTIVITY', status: 'STABLE', value: 99.98, color: 'text-emerald-500' },
                { label: 'SATELLITE DOWNLINK', status: 'DEGRADED', value: 72.45, color: 'text-orange-500' },
                { label: 'UNDERSEA CABLES', status: 'ALERT', value: 45.12, color: 'text-red-500' },
                { label: 'DNS RESOLUTION', status: 'STABLE', value: 99.99, color: 'text-emerald-500' },
              ].map(item => (
                <div key={item.label} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-tight">
                    <span className="text-[#2A6F6F]/60 font-bold">{item.label}</span>
                    <span className={item.color}>{item.status}</span>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      className={`h-full ${item.color.replace('text', 'bg')}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#2A6F6F]" /> Encryption Status
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {[
                { node: 'NODE_ALPHA_7', cipher: 'AES-256-GCM', status: 'SECURE' },
                { node: 'NODE_BETA_2', cipher: 'RSA-4096', status: 'SECURE' },
                { node: 'NODE_GAMMA_9', cipher: 'CHACHA20', status: 'ROTATING' },
                { node: 'NODE_DELTA_1', cipher: 'AES-256-GCM', status: 'SECURE' },
                { node: 'NODE_EPSILON_4', cipher: 'AES-256-GCM', status: 'SECURE' },
              ].map(node => (
                <div key={node.node} className="flex items-center justify-between p-2 bg-black/40 border border-[#2A6F6F]/10 rounded-sm">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white font-bold">{node.node}</span>
                    <span className="text-[8px] text-[#2A6F6F] uppercase">{node.cipher}</span>
                  </div>
                  <span className={`text-[9px] font-bold ${node.status === 'SECURE' ? 'text-emerald-500' : 'text-orange-500'}`}>{node.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Live Attack Visualization Placeholder */}
        <div className="col-span-5 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2A6F6F10_0%,transparent_70%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 border border-[#2A6F6F]/20 rounded-full animate-[ping_3s_infinite]" />
                <div className="absolute inset-4 border border-[#2A6F6F]/30 rounded-full animate-[ping_4s_infinite]" />
                <div className="absolute inset-8 border border-[#2A6F6F]/40 rounded-full animate-[ping_5s_infinite]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShieldCheck className="w-16 h-16 text-[#2A6F6F] opacity-50" />
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/60 border border-[#2A6F6F]/20 rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Active Breach Attempt</span>
              </div>
              <p className="text-[9px] text-[#2A6F6F] leading-relaxed">
                Detected multi-vector DDoS attack originating from APAC region. Target: Financial Data Center 4. Mitigation protocols engaged.
              </p>
            </div>
          </div>
        </div>

        {/* Right: System Resources & Logs */}
        <div className="col-span-3 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-4">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#2A6F6F]" /> Compute Resources
            </h3>
            <div className="space-y-4">
              {[
                { label: 'CPU LOAD', value: 42 },
                { label: 'MEMORY', value: 68 },
                { label: 'NETWORK I/O', value: 85 },
              ].map(res => (
                <div key={res.label} className="space-y-1">
                  <div className="flex justify-between text-[9px] uppercase tracking-tight">
                    <span className="text-[#2A6F6F]/60">{res.label}</span>
                    <span className="text-white">{res.value}%</span>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${res.value}%` }}
                      className="h-full bg-[#2A6F6F]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#2A6F6F]" /> Security Events
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 font-mono pr-2">
              {[
                { time: '05:12:01', msg: 'Firewall block: 192.168.1.45' },
                { time: '05:11:45', msg: 'User login: ADMIN_01 (Success)' },
                { time: '05:11:30', msg: 'Policy update: GLOBAL_SHIELD_V2' },
                { time: '05:10:55', msg: 'Intrusion detected: Port scan' },
                { time: '05:10:12', msg: 'System backup complete' },
                { time: '05:09:45', msg: 'Encrypted tunnel established' },
                { time: '05:08:22', msg: 'Firewall block: 10.0.0.122' },
              ].map((log, i) => (
                <div key={i} className="text-[8px] text-[#2A6F6F]/60 flex gap-2">
                  <span className="text-[#2A6F6F] shrink-0">[{log.time}]</span>
                  <span className="text-white/80">{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
