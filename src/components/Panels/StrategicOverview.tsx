import React from 'react';
import { Panel } from '../UI/Panel';
import { Zap, Target, Radio } from 'lucide-react';

export const StrategicOverview: React.FC = () => {
  return (
    <Panel title="Strategic Risk Overview" icon={<Target className="w-3 h-3" />} className="h-full">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-[#2A6F6F] uppercase">Cyber Alert Level</span>
              <span className="text-[9px] text-orange-500 font-bold">ELEVATED</span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`h-1 rounded-full ${i <= 4 ? 'bg-orange-500' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-[#2A6F6F] uppercase">AI Strategic Posture</span>
              <span className="text-[9px] text-[#55AAFF] font-bold">OPTIMIZED</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-[#55AAFF]" />
            </div>
          </div>
        </div>
        <div className="bg-[#2A6F6F]/5 border border-[#2A6F6F]/10 p-2 rounded-sm">
          <div className="flex items-center gap-2 mb-2">
            <Radio className="w-3 h-3 text-red-500 animate-pulse" />
            <span className="text-[9px] font-bold text-red-500 uppercase">Active Incident</span>
          </div>
          <p className="text-[10px] text-[#E0E0E0] leading-tight">
            Anomalous traffic detected in Baltic undersea cable sector. Attribution pending.
          </p>
        </div>
      </div>
    </Panel>
  );
};
