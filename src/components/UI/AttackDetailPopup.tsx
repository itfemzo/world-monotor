import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Globe, Zap, Database, Activity } from 'lucide-react';
import { AttackArc } from '@/src/types';

interface AttackDetailPopupProps {
  arc: AttackArc | null;
  onClose: () => void;
}

export const AttackDetailPopup: React.FC<AttackDetailPopupProps> = ({ arc, onClose }) => {
  return (
    <AnimatePresence>
      {arc && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20, x: '-50%' }}
          animate={{ opacity: 1, scale: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, scale: 0.9, y: 20, x: '-50%' }}
          className="fixed top-1/2 left-1/2 z-[100] w-80 bg-[#0A0C0E]/95 backdrop-blur-xl border border-[#2A6F6F] p-6 rounded-sm shadow-[0_0_50px_rgba(42,111,111,0.3)]"
        >
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 text-[#2A6F6F] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-3 h-3 rounded-full animate-pulse ${
              arc.type === 'malware' ? 'bg-[#FF5555]' :
              arc.type === 'ddos' ? 'bg-[#FFAA55]' :
              arc.type === 'exfiltration' ? 'bg-[#55AAFF]' : 'bg-[#FFFF55]'
            }`} />
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Threat Detected</h3>
          </div>

          <div className="space-y-4 font-mono text-[10px]">
            <div className="flex justify-between border-b border-[#2A6F6F]/10 pb-2">
              <div className="flex items-center gap-2 text-[#2A6F6F]">
                <ShieldAlert className="w-3 h-3" />
                <span className="uppercase">Type</span>
              </div>
              <span className="text-white uppercase font-bold">{arc.type}</span>
            </div>

            <div className="flex justify-between border-b border-[#2A6F6F]/10 pb-2">
              <div className="flex items-center gap-2 text-[#2A6F6F]">
                <Zap className="w-3 h-3" />
                <span className="uppercase">Protocol</span>
              </div>
              <span className="text-[#55AAFF] font-bold">{arc.protocol}</span>
            </div>

            <div className="flex justify-between border-b border-[#2A6F6F]/10 pb-2">
              <div className="flex items-center gap-2 text-[#2A6F6F]">
                <Globe className="w-3 h-3" />
                <span className="uppercase">Source</span>
              </div>
              <span className="text-white font-bold">{arc.sourceName}</span>
            </div>

            <div className="flex justify-between border-b border-[#2A6F6F]/10 pb-2">
              <div className="flex items-center gap-2 text-[#2A6F6F]">
                <Database className="w-3 h-3" />
                <span className="uppercase">Target</span>
              </div>
              <span className="text-white font-bold">{arc.targetName}</span>
            </div>

            <div className="flex justify-between">
              <div className="flex items-center gap-2 text-[#2A6F6F]">
                <Activity className="w-3 h-3" />
                <span className="uppercase">Severity</span>
              </div>
              <span className="text-red-500 font-bold">{(arc.severity * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div className="mt-8 space-y-2">
            <button className="w-full py-2 bg-[#2A6F6F]/20 border border-[#2A6F6F] text-[9px] font-bold text-[#2A6F6F] uppercase tracking-widest hover:bg-[#2A6F6F] hover:text-white transition-all">
              Initiate Countermeasures
            </button>
            <button className="w-full py-2 bg-transparent border border-[#2A6F6F]/30 text-[9px] font-bold text-[#2A6F6F]/60 uppercase tracking-widest hover:border-[#2A6F6F]/60 hover:text-[#2A6F6F] transition-all">
              Trace Origin
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
