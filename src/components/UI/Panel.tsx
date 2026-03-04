import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/utils';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const Panel: React.FC<PanelProps> = ({ title, children, className, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-[#0A0C0E]/85 backdrop-blur-md border border-[#2A6F6F]/30 rounded-sm overflow-hidden flex flex-col",
        className
      )}
    >
      <div className="px-3 py-1.5 border-b border-[#2A6F6F]/20 bg-[#2A6F6F]/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-[#2A6F6F]">{icon}</span>}
          <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2A6F6F]">
            {title}
          </h3>
        </div>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#2A6F6F]/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#2A6F6F]/20" />
        </div>
      </div>
      <div className="flex-1 overflow-auto p-3 font-mono text-[11px]">
        {children}
      </div>
    </motion.div>
  );
};
