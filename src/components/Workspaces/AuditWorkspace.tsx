import React from 'react';
import { History, Search, Filter, Shield, AlertCircle, User } from 'lucide-react';

export const AuditWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <History className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Audit Logs</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">System-wide Activity & Access Records</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
            Export Audit Trail
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        {/* Search & Filter */}
        <div className="flex items-center gap-6 p-4 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2A6F6F]/40" />
            <input 
              type="text" 
              placeholder="SEARCH LOGS BY USER, IP, OR ACTION..." 
              className="w-full bg-black/40 border border-[#2A6F6F]/20 rounded-sm pl-9 pr-4 py-2 text-[10px] text-white font-mono placeholder:text-[#2A6F6F]/40 focus:outline-none"
            />
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-black/40 border border-[#2A6F6F]/20 rounded-sm">
              <Filter className="w-3 h-3 text-[#2A6F6F]" />
              <select className="bg-transparent text-[10px] text-white font-mono focus:outline-none">
                <option>ALL SEVERITIES</option>
                <option>CRITICAL</option>
                <option>WARNING</option>
                <option>INFO</option>
              </select>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-black/40 border border-[#2A6F6F]/20 rounded-sm">
              <User className="w-3 h-3 text-[#2A6F6F]" />
              <select className="bg-transparent text-[10px] text-white font-mono focus:outline-none">
                <option>ALL USERS</option>
                <option>ADMIN_01</option>
                <option>ANALYST_04</option>
                <option>SYSTEM_ROOT</option>
              </select>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm overflow-hidden flex flex-col">
          <div className="grid grid-cols-12 bg-[#2A6F6F]/5 border-b border-[#2A6F6F]/20 p-3">
            <div className="col-span-2 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Timestamp</div>
            <div className="col-span-2 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">User / Actor</div>
            <div className="col-span-2 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Action</div>
            <div className="col-span-4 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Details</div>
            <div className="col-span-1 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest">Severity</div>
            <div className="col-span-1 text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest text-right">IP Address</div>
          </div>
          
          <div className="flex-1 overflow-y-auto font-mono">
            {[
              { time: '2026-03-04 05:12:42', user: 'ADMIN_01', action: 'POLICY_UPDATE', details: 'Updated Global Shield Firewall ruleset to v2.4.1', severity: 'INFO', ip: '10.0.42.101' },
              { time: '2026-03-04 05:10:15', user: 'SYSTEM_ROOT', action: 'AUTH_FAILURE', details: 'Multiple failed login attempts detected for user ANALYST_09', severity: 'CRITICAL', ip: '192.168.1.45' },
              { time: '2026-03-04 05:08:33', user: 'ANALYST_04', action: 'DATA_EXPORT', details: 'Exported regional threat report for APAC (PDF)', severity: 'WARNING', ip: '10.0.42.105' },
              { time: '2026-03-04 05:05:20', user: 'ADMIN_01', action: 'USER_CREATE', details: 'Created new analyst account: ANALYST_12', severity: 'INFO', ip: '10.0.42.101' },
              { time: '2026-03-04 04:55:12', user: 'SYSTEM_ROOT', action: 'SERVICE_RESTART', details: 'Neural Conflict Engine restarted after scheduled maintenance', severity: 'INFO', ip: 'LOCAL' },
              { time: '2026-03-04 04:42:05', user: 'ANALYST_04', action: 'QUERY_EXEC', details: 'Executed complex SQL query on historical attack database', severity: 'INFO', ip: '10.0.42.105' },
              { time: '2026-03-04 04:30:18', user: 'SYSTEM_ROOT', action: 'BACKUP_START', details: 'Initiated full system backup to secure off-site storage', severity: 'INFO', ip: 'LOCAL' },
            ].map((log, i) => (
              <div key={i} className="grid grid-cols-12 p-3 border-b border-[#2A6F6F]/10 hover:bg-[#2A6F6F]/5 transition-colors group">
                <div className="col-span-2 text-[9px] text-[#2A6F6F]/80">{log.time}</div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#2A6F6F]/10 flex items-center justify-center">
                    <User className="w-2.5 h-2.5 text-[#2A6F6F]" />
                  </div>
                  <span className="text-[9px] text-white font-bold">{log.user}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[8px] px-1.5 py-0.5 bg-black/40 border border-[#2A6F6F]/20 rounded-sm text-[#2A6F6F] font-bold">
                    {log.action}
                  </span>
                </div>
                <div className="col-span-4 text-[9px] text-white/60 group-hover:text-white/90 transition-colors">{log.details}</div>
                <div className="col-span-1">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      log.severity === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]' :
                      log.severity === 'WARNING' ? 'bg-orange-500' :
                      'bg-emerald-500'
                    }`} />
                    <span className={`text-[8px] font-bold ${
                      log.severity === 'CRITICAL' ? 'text-red-500' :
                      log.severity === 'WARNING' ? 'text-orange-500' :
                      'text-emerald-500'
                    }`}>{log.severity}</span>
                  </div>
                </div>
                <div className="col-span-1 text-[9px] text-[#2A6F6F]/40 text-right">{log.ip}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
