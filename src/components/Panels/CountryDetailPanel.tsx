import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Activity, TrendingUp } from 'lucide-react';
import { CountryDetail } from '../../types';

interface CountryDetailPanelProps {
  country: CountryDetail;
  onClose: () => void;
}

export const CountryDetailPanel: React.FC<CountryDetailPanelProps> = ({ country, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full bg-[#0A0C0E]/90 backdrop-blur-xl border border-[#2A6F6F]/40 rounded-sm p-4 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-4 border-b border-[#2A6F6F]/20 pb-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className={`w-4 h-4 ${country.status === 'critical' ? 'text-red-500' : 'text-orange-500'}`} />
          <h3 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest">
            {country.name} Strategic Intelligence
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-[#2A6F6F] uppercase">Threat Index</span>
          <span className={`text-[11px] font-mono font-bold ${country.status === 'critical' ? 'text-red-500' : 'text-orange-500'}`}>
            {country.threatScore}.0
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-3 h-3 text-[#2A6F6F]" />
            <span className="text-[9px] font-mono text-[#2A6F6F] uppercase tracking-widest">Recent Activity</span>
          </div>
          <div className="space-y-2">
            {country.recentActivity.map((activity, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <div className="w-1 h-1 rounded-full bg-[#2A6F6F] mt-1.5 shrink-0" />
                <p className="text-[10px] font-mono text-[#E0E0E0] leading-tight italic">
                  {activity}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[#2A6F6F]/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-mono text-[#2A6F6F] uppercase tracking-widest">Status</span>
            </div>
            <span className={`text-[9px] font-mono font-bold uppercase tracking-widest ${
              country.status === 'critical' ? 'text-red-500' : 'text-orange-500'
            }`}>
              {country.status}
            </span>
          </div>
          <div className="mt-2 h-1 w-full bg-[#2A6F6F]/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${country.threatScore}%` }}
              className={`h-full ${country.status === 'critical' ? 'bg-red-500' : 'bg-orange-500'}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
