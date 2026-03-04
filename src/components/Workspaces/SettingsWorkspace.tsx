import React from 'react';
import { Settings, Shield, Bell, Eye, Database, Cpu, Save } from 'lucide-react';

export const SettingsWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <Settings className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">System Settings</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Configure Global Monitoring & Security Parameters</p>
          </div>
        </div>
        
        <button className="flex items-center gap-2 px-6 py-2 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
          <Save className="w-3 h-3" /> Save Changes
        </button>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Navigation Sidebar */}
        <div className="col-span-3 flex flex-col gap-2">
          {[
            { id: 'general', label: 'General Configuration', icon: Settings },
            { id: 'security', label: 'Security & Access', icon: Shield },
            { id: 'notifications', label: 'Alerts & Notifications', icon: Bell },
            { id: 'display', label: 'Display & Visualization', icon: Eye },
            { id: 'data', label: 'Data Sources', icon: Database },
            { id: 'performance', label: 'System Performance', icon: Cpu },
          ].map((item, i) => (
            <button 
              key={item.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all ${
                i === 0 ? 'bg-[#2A6F6F]/10 text-white border border-[#2A6F6F]/30' : 'text-[#2A6F6F]/60 hover:text-white hover:bg-[#2A6F6F]/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="col-span-9 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-8 overflow-y-auto">
          <div className="max-w-2xl space-y-10">
            {/* Section: System Identity */}
            <section className="space-y-6">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A6F6F]/20 pb-2">System Identity</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] text-[#2A6F6F] uppercase font-bold">Node Name</label>
                  <input type="text" defaultValue="GLOBAL_SHIELD_ALPHA" className="w-full bg-black/40 border border-[#2A6F6F]/20 rounded-sm p-2 text-[11px] text-white font-mono focus:outline-none focus:border-[#2A6F6F]/60" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] text-[#2A6F6F] uppercase font-bold">Organization ID</label>
                  <input type="text" defaultValue="WORLD_MONITOR_INTEL" className="w-full bg-black/40 border border-[#2A6F6F]/20 rounded-sm p-2 text-[11px] text-white font-mono focus:outline-none focus:border-[#2A6F6F]/60" />
                </div>
              </div>
            </section>

            {/* Section: Monitoring Parameters */}
            <section className="space-y-6">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A6F6F]/20 pb-2">Monitoring Parameters</h3>
              <div className="space-y-4">
                {[
                  { label: 'Real-time Threat Analysis', desc: 'Enable continuous neural network scanning of incoming traffic.', enabled: true },
                  { label: 'Automatic Countermeasures', desc: 'Allow system to initiate defensive protocols without manual approval.', enabled: false },
                  { label: 'Geopolitical Risk Weighting', desc: 'Adjust threat scores based on current diplomatic climate.', enabled: true },
                ].map((toggle, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-black/40 border border-[#2A6F6F]/10 rounded-sm">
                    <div className="space-y-1">
                      <div className="text-[10px] text-white font-bold uppercase">{toggle.label}</div>
                      <div className="text-[9px] text-[#2A6F6F]/60">{toggle.desc}</div>
                    </div>
                    <button className={`w-10 h-5 rounded-full relative transition-colors ${toggle.enabled ? 'bg-emerald-500/40' : 'bg-[#2A6F6F]/10'}`}>
                      <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${toggle.enabled ? 'right-1 bg-emerald-500' : 'left-1 bg-[#2A6F6F]/40'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Section: Data Retention */}
            <section className="space-y-6">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A6F6F]/20 pb-2">Data Retention</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[9px] text-[#2A6F6F] uppercase font-bold">Log Retention Period (Days)</label>
                  <div className="flex items-center gap-4">
                    <input type="range" defaultValue={90} min={30} max={365} className="flex-1 h-1 bg-black/60 rounded-full appearance-none cursor-pointer accent-[#2A6F6F]" />
                    <span className="text-xs text-white font-mono w-12 text-right">90d</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
