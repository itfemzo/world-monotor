import React from 'react';
import { FileText, Download, Filter, Search, Calendar, ChevronRight } from 'lucide-react';

export const ReportsWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <FileText className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Strategic Reports</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Intelligence Briefings & Analytical Summaries</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[10px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/20 transition-all">
            Generate New Report
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        {/* Filter Bar */}
        <div className="flex items-center gap-6 p-4 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-[#2A6F6F]" />
            <span className="text-[10px] text-[#2A6F6F] uppercase font-bold">Filter By:</span>
          </div>
          
          <div className="flex gap-4">
            <select className="bg-black/40 border border-[#2A6F6F]/20 rounded-sm px-3 py-1.5 text-[10px] text-white font-mono focus:outline-none">
              <option>ALL CATEGORIES</option>
              <option>CYBER THREATS</option>
              <option>GEOPOLITICAL</option>
              <option>ECONOMIC</option>
            </select>
            <select className="bg-black/40 border border-[#2A6F6F]/20 rounded-sm px-3 py-1.5 text-[10px] text-white font-mono focus:outline-none">
              <option>LAST 24 HOURS</option>
              <option>LAST 7 DAYS</option>
              <option>LAST 30 DAYS</option>
            </select>
          </div>

          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2A6F6F]/40" />
            <input 
              type="text" 
              placeholder="SEARCH REPORTS..." 
              className="w-full bg-black/40 border border-[#2A6F6F]/20 rounded-sm pl-9 pr-4 py-1.5 text-[10px] text-white font-mono placeholder:text-[#2A6F6F]/40 focus:outline-none"
            />
          </div>
        </div>

        {/* Reports List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {[
            { id: 'REP-2026-001', title: 'Q1 Global Cyber Threat Landscape', date: '2026-03-01', cat: 'CYBER', status: 'FINAL', author: 'INTEL_DIV_4' },
            { id: 'REP-2026-002', title: 'South China Sea Escalation Analysis', date: '2026-02-28', cat: 'GEOPOLITICAL', status: 'DRAFT', author: 'STRAT_OPS' },
            { id: 'REP-2026-003', title: 'Economic Impact of Baltic Sanctions', date: '2026-02-25', cat: 'ECONOMIC', status: 'FINAL', author: 'ECON_DEPT' },
            { id: 'REP-2026-004', title: 'Satellite Interference Patterns: Feb 2026', date: '2026-02-20', cat: 'SPACE', status: 'FINAL', author: 'SPACE_CMD' },
            { id: 'REP-2026-005', title: 'Zero-Day Vulnerability Trend Report', date: '2026-02-15', cat: 'CYBER', status: 'ARCHIVED', author: 'CYBER_SEC' },
          ].map(report => (
            <div key={report.id} className="group bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 hover:border-[#2A6F6F]/60 transition-all cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-sm bg-[#2A6F6F]/5 border border-[#2A6F6F]/20 flex items-center justify-center group-hover:bg-[#2A6F6F]/10 transition-all">
                    <FileText className="w-6 h-6 text-[#2A6F6F]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[#2A6F6F] font-bold">{report.id}</span>
                      <span className={`text-[8px] px-2 py-0.5 rounded-full border ${
                        report.status === 'FINAL' ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' :
                        report.status === 'DRAFT' ? 'border-orange-500/30 text-orange-500 bg-orange-500/5' :
                        'border-[#2A6F6F]/30 text-[#2A6F6F] bg-[#2A6F6F]/5'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#55AAFF] transition-colors">{report.title}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1.5 text-[9px] text-[#2A6F6F]/60 uppercase">
                        <Calendar className="w-3 h-3" /> {report.date}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] text-[#2A6F6F]/60 uppercase">
                        <span className="w-1 h-1 rounded-full bg-[#2A6F6F]/40" /> {report.cat}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] text-[#2A6F6F]/60 uppercase">
                        <span className="w-1 h-1 rounded-full bg-[#2A6F6F]/40" /> {report.author}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="p-2 text-[#2A6F6F] hover:text-white hover:bg-[#2A6F6F]/10 rounded-sm transition-all">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-[#2A6F6F] hover:text-white hover:bg-[#2A6F6F]/10 rounded-sm transition-all">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
