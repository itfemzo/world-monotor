import React from 'react';
import { CountryRisk } from '@/src/types';
import { Panel } from '../UI/Panel';
import { Globe, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface RiskPanelProps {
  risks: CountryRisk[];
}

export const RiskPanel: React.FC<RiskPanelProps> = ({ risks }) => {
  return (
    <Panel title="Country Instability Index" icon={<Globe className="w-3 h-3" />} className="h-[250px]">
      <div className="space-y-3">
        {risks.map((risk) => (
          <div key={risk.code} className="flex items-center justify-between p-2 bg-white/5 border border-white/5 rounded-sm hover:border-[#2A6F6F]/30 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-white w-6">{risk.code}</span>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#E0E0E0]">{risk.name}</span>
                <div className="w-24 h-1 bg-black/40 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-[#2A6F6F]"
                    style={{ width: `${risk.index}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-[#00FF00]">{risk.index.toFixed(1)}</span>
              {risk.trend === 'up' ? <TrendingUp className="w-3 h-3 text-red-500" /> :
               risk.trend === 'down' ? <TrendingDown className="w-3 h-3 text-green-500" /> :
               <Minus className="w-3 h-3 text-[#2A6F6F]" />}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
};
