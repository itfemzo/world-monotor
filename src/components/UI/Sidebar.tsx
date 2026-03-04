import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  Terminal, 
  Zap, 
  TrendingUp, 
  ShieldAlert, 
  Rocket, 
  FileText, 
  History, 
  Settings, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/utils';

export type WorkspaceType = 
  | 'dashboard' 
  | 'map' 
  | 'intel' 
  | 'simulator' 
  | 'economic' 
  | 'cyber' 
  | 'space' 
  | 'reports' 
  | 'audit' 
  | 'settings' 
  | 'admin';

interface SidebarProps {
  activeWorkspace: WorkspaceType;
  onWorkspaceChange: (workspace: WorkspaceType) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'map', label: 'Global Map', icon: Globe },
  { id: 'intel', label: 'Intelligence Feed', icon: Terminal },
  { id: 'simulator', label: 'Escalation Simulator', icon: Zap },
  { id: 'economic', label: 'Economic Risk', icon: TrendingUp },
  { id: 'cyber', label: 'Cyber Command', icon: ShieldAlert },
  { id: 'space', label: 'Space Domain', icon: Rocket },
  { type: 'divider' },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'audit', label: 'Audit Logs', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeWorkspace, onWorkspaceChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 64 : 240 }}
      className="h-full bg-[#050505] border-r border-[#2A6F6F]/30 flex flex-col relative z-50"
    >
      <div className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        <nav className="px-3 space-y-1">
          {NAV_ITEMS.map((item, index) => {
            if (item.type === 'divider') {
              return <div key={`divider-${index}`} className="h-[1px] bg-[#2A6F6F]/10 my-4 mx-2" />;
            }

            const Icon = item.icon!;
            const isActive = activeWorkspace === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onWorkspaceChange(item.id as WorkspaceType)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all group relative",
                  isActive 
                    ? "bg-[#2A6F6F]/10 text-white border border-[#2A6F6F]/30" 
                    : "text-[#2A6F6F]/60 hover:text-white hover:bg-[#2A6F6F]/5 border border-transparent"
                )}
              >
                <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-[#55AAFF]" : "text-[#2A6F6F]")} />
                {!isCollapsed && (
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
                    {item.label}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute left-0 w-1 h-4 bg-[#55AAFF] rounded-r-full"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="h-10 border-t border-[#2A6F6F]/20 flex items-center justify-center text-[#2A6F6F] hover:text-white hover:bg-[#2A6F6F]/5 transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </motion.aside>
  );
};
