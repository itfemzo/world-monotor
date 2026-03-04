import React from 'react';
import { ShieldCheck, Users, Key, Database, Server, Activity, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export const AdminWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Admin Control Center</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Root Access & User Management Console</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">System Status</span>
            <div className="flex items-center gap-2 text-emerald-500">
              <span className="text-xs font-bold uppercase tracking-widest">OPTIMAL</span>
              <Activity className="w-3 h-3" />
            </div>
          </div>
          <div className="w-[1px] bg-[#2A6F6F]/20" />
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">Active Sessions</span>
            <span className="text-sm font-bold text-white">12</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Left: User Management */}
        <div className="col-span-8 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-[#2A6F6F]/20 bg-[#2A6F6F]/5 flex items-center justify-between">
              <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2A6F6F]" /> User Directory
              </h3>
              <button className="px-3 py-1 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[9px] text-white uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
                Add User
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-[#0A0C0E] z-10">
                  <tr className="border-b border-[#2A6F6F]/20">
                    <th className="p-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">User ID</th>
                    <th className="p-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Role</th>
                    <th className="p-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Status</th>
                    <th className="p-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Last Login</th>
                    <th className="p-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {[
                    { id: 'ADMIN_01', role: 'ROOT', status: 'ACTIVE', last: '2026-03-04 05:12', color: 'text-emerald-500' },
                    { id: 'ANALYST_04', role: 'SENIOR', status: 'ACTIVE', last: '2026-03-04 04:42', color: 'text-emerald-500' },
                    { id: 'ANALYST_09', role: 'JUNIOR', status: 'LOCKED', last: '2026-03-03 22:15', color: 'text-red-500' },
                    { id: 'SYSTEM_BOT', role: 'SERVICE', status: 'ACTIVE', last: 'CONTINUOUS', color: 'text-emerald-500' },
                    { id: 'ANALYST_12', role: 'JUNIOR', status: 'ACTIVE', last: '2026-03-04 05:05', color: 'text-emerald-500' },
                  ].map((user, i) => (
                    <tr key={i} className="border-b border-[#2A6F6F]/10 hover:bg-[#2A6F6F]/5 transition-colors">
                      <td className="p-4 text-[10px] text-white font-bold">{user.id}</td>
                      <td className="p-4 text-[9px] text-[#2A6F6F]">{user.role}</td>
                      <td className="p-4">
                        <span className={`text-[8px] font-bold ${user.color}`}>{user.status}</span>
                      </td>
                      <td className="p-4 text-[9px] text-[#2A6F6F]/60">{user.last}</td>
                      <td className="p-4 text-right">
                        <button className="text-[9px] text-[#2A6F6F] hover:text-white transition-colors">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5">
              <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <Key className="w-4 h-4 text-[#2A6F6F]" /> API Access Management
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'GLOBAL_SHIELD_API', usage: 72, limit: 10000 },
                  { label: 'INTEL_STREAM_V4', usage: 45, limit: 5000 },
                ].map(api => (
                  <div key={api.label} className="space-y-1">
                    <div className="flex justify-between text-[9px] uppercase">
                      <span className="text-[#2A6F6F]/60">{api.label}</span>
                      <span className="text-white">{api.usage}%</span>
                    </div>
                    <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${api.usage}%` }}
                        className="h-full bg-[#2A6F6F]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5">
              <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <Database className="w-4 h-4 text-[#2A6F6F]" /> Database Health
              </h3>
              <div className="flex items-center justify-between p-3 bg-black/40 border border-[#2A6F6F]/10 rounded-sm">
                <div className="flex flex-col">
                  <span className="text-[8px] text-[#2A6F6F] uppercase">Storage Capacity</span>
                  <span className="text-xs font-bold text-white">4.2 TB / 10 TB</span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#2A6F6F]/20 border-t-[#2A6F6F] animate-spin" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: System Maintenance & Security */}
        <div className="col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-6">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Server className="w-4 h-4 text-[#2A6F6F]" /> Server Infrastructure
            </h3>
            
            <div className="space-y-4">
              {[
                { name: 'NODE_ALPHA_01', region: 'US-EAST', status: 'ONLINE', load: 42 },
                { name: 'NODE_BETA_04', region: 'EU-WEST', status: 'ONLINE', load: 68 },
                { name: 'NODE_GAMMA_02', region: 'ASIA-PAC', status: 'ONLINE', load: 25 },
                { name: 'NODE_DELTA_09', region: 'LATAM', status: 'OFFLINE', load: 0 },
              ].map(node => (
                <div key={node.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-tight">
                    <div className="flex flex-col">
                      <span className="text-white font-bold">{node.name}</span>
                      <span className="text-[8px] text-[#2A6F6F]">{node.region}</span>
                    </div>
                    <span className={node.status === 'ONLINE' ? 'text-emerald-500' : 'text-red-500'}>{node.status}</span>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${node.load}%` }}
                      className="h-full bg-[#2A6F6F]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-500/5 border border-red-500/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Security Alerts
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {[
                { id: 'SEC-402', type: 'BRUTE_FORCE', target: 'ANALYST_09', time: '05:10' },
                { id: 'SEC-112', type: 'SQL_INJECTION', target: 'PUBLIC_API', time: '04:55' },
                { id: 'SEC-771', type: 'UNAUTHORIZED_ACCESS', target: 'SECURE_VAULT', time: '03:20' },
              ].map(alert => (
                <div key={alert.id} className="p-3 bg-red-500/10 border border-red-500/20 rounded-sm flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-white font-bold">{alert.id}</span>
                    <span className="text-[8px] text-red-500 font-bold">{alert.time} UTC</span>
                  </div>
                  <div className="text-[9px] text-[#2A6F6F] uppercase">
                    Type: <span className="text-red-500/80">{alert.type}</span>
                  </div>
                  <div className="text-[9px] text-[#2A6F6F] uppercase">
                    Target: <span className="text-white/80">{alert.target}</span>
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
