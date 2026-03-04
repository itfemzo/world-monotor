import React from 'react';
import { ThreatStats } from '@/src/types';
import { motion } from 'motion/react';

interface StatsOverlayProps {
  stats: ThreatStats;
}

export const StatsOverlay: React.FC<StatsOverlayProps> = ({ stats }) => {
  const items = [
    { label: 'OAS', value: stats.oas, desc: 'Overall Attack Surface' },
    { label: 'QOS', value: stats.qos, desc: 'Quality of Security' },
    { label: 'MAV', value: stats.mav, desc: 'Malware Variants' },
    { label: 'VUL', value: stats.vul, desc: 'Vulnerabilities' },
    { label: 'KAS', value: stats.kas, desc: 'KSN Events' },
    { label: 'BAD', value: stats.bad, desc: 'Botnet Activity' },
    { label: 'NMI', value: stats.nmi, desc: 'Military Intel' },
  ];

  return (
    <div className="absolute top-20 left-6 z-10 w-64">
      <div className="bg-[#050505]/80 backdrop-blur-md border border-[#2A6F6F]/30 p-4 rounded-sm">
        <h4 className="text-[10px] font-mono font-bold text-[#2A6F6F] uppercase tracking-widest mb-4 border-b border-[#2A6F6F]/20 pb-2">
          Threat Statistics
        </h4>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[11px] font-mono font-bold text-[#55AAFF]">{item.label}</span>
                <span className="text-[7px] font-mono text-[#2A6F6F] uppercase">{item.desc}</span>
              </div>
              <motion.span
                key={`${item.label}-${item.value}`}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="text-[14px] font-mono font-bold text-[#00FF00]"
              >
                {item.value.toLocaleString()}
              </motion.span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-[#2A6F6F]/20 flex items-center justify-between">
          <span className="text-[8px] font-mono text-[#2A6F6F]/60 uppercase">Detections since 00:00 GMT</span>
          <button className="text-[8px] font-mono text-[#55AAFF] hover:underline uppercase">Details</button>
        </div>
        <button className="w-full mt-3 py-1.5 border border-[#2A6F6F]/30 text-[9px] font-mono text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F]/10 transition-colors">
          Share Data
        </button>
      </div>
    </div>
  );
};
