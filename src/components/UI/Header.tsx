import React from 'react';
import { 
  Shield, 
  Search, 
  Bell, 
  Download, 
  ChevronDown, 
  Clock, 
  Activity, 
  User,
  LayoutGrid,
  AlertCircle,
  Settings2
} from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  onTogglePanels: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onTogglePanels }) => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 border-b border-[#2A6F6F]/30 bg-[#050505]/95 backdrop-blur-xl flex items-center justify-between px-4 z-50 relative">
      {/* Left: Branding & Region Selector */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black tracking-tighter text-white">WORLD</span>
            <span className="text-lg font-light tracking-widest text-[#2A6F6F]">MONITOR</span>
          </div>
        </div>

        <div className="h-8 w-[1px] bg-[#2A6F6F]/20 mx-2" />

        <button className="flex items-center gap-2 px-3 py-1.5 bg-[#2A6F6F]/5 border border-[#2A6F6F]/20 rounded-sm hover:bg-[#2A6F6F]/10 transition-colors group">
          <LayoutGrid className="w-3.5 h-3.5 text-[#2A6F6F]" />
          <span className="text-[10px] font-mono font-bold text-[#E0E0E0] uppercase tracking-widest">Global Sector</span>
          <ChevronDown className="w-3 h-3 text-[#2A6F6F] group-hover:translate-y-0.5 transition-transform" />
        </button>

        <div className="flex items-center gap-3 px-3 py-1.5 bg-red-500/5 border border-red-500/20 rounded-sm">
          <Shield className="w-3.5 h-3.5 text-red-500" />
          <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest">DEFCON 5</span>
        </div>
      </div>

      {/* Center: Search & AI Status */}
      <div className="flex items-center gap-6 flex-1 justify-center max-w-2xl px-8">
        <div className="flex items-center gap-2 bg-black/40 border border-[#2A6F6F]/20 rounded-sm px-3 py-1.5 flex-1 max-w-md group focus-within:border-[#2A6F6F]/60 transition-colors">
          <Search className="w-3.5 h-3.5 text-[#2A6F6F]" />
          <input
            type="text"
            placeholder="Command Search... (⌘K)"
            className="bg-transparent border-none outline-none text-[11px] font-mono text-[#E0E0E0] w-full placeholder-[#2A6F6F]/40"
          />
        </div>

        <div className="flex items-center gap-4 px-4 py-1.5 bg-[#2A6F6F]/5 border border-[#2A6F6F]/10 rounded-sm">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
            />
            <span className="text-[9px] font-mono text-[#2A6F6F] uppercase tracking-widest">AI Status:</span>
            <span className="text-[9px] font-mono font-bold text-emerald-500 uppercase tracking-widest">Analyzing</span>
          </div>
          <div className="h-4 w-[1px] bg-[#2A6F6F]/20" />
          <div className="flex items-center gap-2">
            <AlertCircle className="w-3 h-3 text-orange-500" />
            <span className="text-[9px] font-mono font-bold text-orange-500 uppercase tracking-widest">12 Alerts</span>
          </div>
        </div>
      </div>

      {/* Right: Clock, Export, Profile */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end pr-4 border-r border-[#2A6F6F]/20">
          <div className="flex items-center gap-2 text-[11px] font-mono text-white font-bold">
            <Clock className="w-3.5 h-3.5 text-[#2A6F6F]" />
            {time.toISOString().split('T')[1].split('.')[0]} UTC
          </div>
          <span className="text-[8px] font-mono text-[#2A6F6F]/60 uppercase tracking-widest">
            {time.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onTogglePanels}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#2A6F6F]/10 border border-[#2A6F6F]/40 rounded-sm hover:bg-[#2A6F6F]/20 transition-all group"
          >
            <Settings2 className="w-3.5 h-3.5 text-[#2A6F6F] group-hover:rotate-90 transition-transform" />
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Panels</span>
          </button>

          <button className="p-2 text-[#2A6F6F] hover:text-white hover:bg-[#2A6F6F]/10 rounded-sm transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#050505]" />
          </button>
          <button className="p-2 text-[#2A6F6F] hover:text-white hover:bg-[#2A6F6F]/10 rounded-sm transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>

        <div className="h-8 w-[1px] bg-[#2A6F6F]/20 mx-2" />

        <button className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-[#2A6F6F]/5 rounded-sm transition-colors group">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono font-bold text-white uppercase">E. Habib</span>
            <span className="text-[8px] font-mono text-[#2A6F6F] uppercase tracking-tighter">Strategic Lead</span>
          </div>
          <div className="w-8 h-8 rounded-sm bg-[#2A6F6F]/20 border border-[#2A6F6F]/30 flex items-center justify-center group-hover:border-[#2A6F6F]/60 transition-colors">
            <User className="w-4 h-4 text-[#2A6F6F]" />
          </div>
        </button>
      </div>
    </header>
  );
};
