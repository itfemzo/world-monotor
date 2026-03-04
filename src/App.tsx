import React, { useState } from 'react';
import { Header } from './components/UI/Header';
import { Sidebar, WorkspaceType } from './components/UI/Sidebar';
import { DashboardWorkspace } from './components/Workspaces/DashboardWorkspace';
import { IntelWorkspace } from './components/Workspaces/IntelWorkspace';
import { SimulatorWorkspace } from './components/Workspaces/SimulatorWorkspace';
import { EconomicWorkspace } from './components/Workspaces/EconomicWorkspace';
import { CyberWorkspace } from './components/Workspaces/CyberWorkspace';
import { SpaceWorkspace } from './components/Workspaces/SpaceWorkspace';
import { ReportsWorkspace } from './components/Workspaces/ReportsWorkspace';
import { AuditWorkspace } from './components/Workspaces/AuditWorkspace';
import { SettingsWorkspace } from './components/Workspaces/SettingsWorkspace';
import { AdminWorkspace } from './components/Workspaces/AdminWorkspace';
import { CyberGlobe } from './components/Map/CyberGlobe';
import { AttackDetailPopup } from './components/UI/AttackDetailPopup';
import { useIntelligenceData, COUNTRY_DETAILS } from './services/dataService';
import { ShieldCheck, Settings2, GripVertical, Eye, EyeOff } from 'lucide-react';
import { AttackArc, PanelState } from './types';
import { motion, AnimatePresence, Reorder } from 'motion/react';

const ALL_FILTERS = ['malware', 'ddos', 'exfiltration', 'state'];

type PanelId = keyof PanelState;

interface PanelItem {
  id: PanelId;
  label: string;
}

const INITIAL_PANELS: PanelItem[] = [
  { id: 'stats', label: 'Threat Statistics' },
  { id: 'news', label: 'Live News Feed' },
  { id: 'risks', label: 'Geopolitical Risks' },
  { id: 'overview', label: 'Strategic Overview' },
  { id: 'intel', label: 'Intelligence Feed' },
  { id: 'ticker', label: 'Financial Ticker' },
];

export default function App() {
  const { stats, news, arcs, risks } = useIntelligenceData();
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceType>('dashboard');
  const [activeFilters, setActiveFilters] = useState<string[]>(ALL_FILTERS);
  const [autoRotateSpeed, setAutoRotateSpeed] = useState(1.0);
  const [selectedArc, setSelectedArc] = useState<AttackArc | null>(null);
  const [showPanelsMenu, setShowPanelsMenu] = useState(false);
  
  const [panelItems, setPanelItems] = useState<PanelItem[]>(INITIAL_PANELS);
  const [panelsVisibility, setPanelsVisibility] = useState<Record<PanelId, boolean>>({
    stats: true,
    news: true,
    risks: true,
    overview: true,
    intel: true,
    ticker: true,
  });

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const togglePanelVisibility = (id: PanelId) => {
    setPanelsVisibility(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Convert visibility + order to the format DashboardWorkspace expects
  const panelsState: PanelState = {
    stats: panelsVisibility.stats,
    news: panelsVisibility.news,
    risks: panelsVisibility.risks,
    overview: panelsVisibility.overview,
    intel: panelsVisibility.intel,
    ticker: panelsVisibility.ticker,
  };

  const renderWorkspace = () => {
    switch (activeWorkspace) {
      case 'dashboard':
        return (
          <DashboardWorkspace
            stats={stats}
            news={news}
            arcs={arcs}
            risks={risks}
            activeFilters={activeFilters}
            toggleFilter={toggleFilter}
            onFiltersChange={setActiveFilters}
            autoRotateSpeed={autoRotateSpeed}
            onRotateSpeedChange={setAutoRotateSpeed}
            panels={panelsState}
            panelOrder={panelItems.map(p => p.id)}
            selectedArc={selectedArc}
            setSelectedArc={setSelectedArc}
          />
        );
      case 'map':
        return (
          <div className="flex-1 relative">
            <CyberGlobe 
              arcs={arcs} 
              activeFilters={activeFilters} 
              onArcClick={setSelectedArc} 
              onFiltersChange={setActiveFilters}
              autoRotateSpeed={autoRotateSpeed}
              onRotateSpeedChange={setAutoRotateSpeed}
              countries={COUNTRY_DETAILS}
            />
            <div className="absolute top-6 left-6 bg-[#050505]/80 backdrop-blur-md border border-[#2A6F6F]/30 p-4 rounded-sm z-10">
              <h2 className="text-lg font-mono font-bold text-white uppercase tracking-widest mb-2">Global Strategic Map</h2>
              <p className="text-[10px] text-[#2A6F6F] uppercase tracking-widest">Full-Spectrum Threat Visualization</p>
            </div>
            <AttackDetailPopup arc={selectedArc} onClose={() => setSelectedArc(null)} />
          </div>
        );
      case 'intel':
        return <IntelWorkspace />;
      case 'simulator':
        return <SimulatorWorkspace />;
      case 'economic':
        return <EconomicWorkspace />;
      case 'cyber':
        return <CyberWorkspace />;
      case 'space':
        return <SpaceWorkspace />;
      case 'reports':
        return <ReportsWorkspace />;
      case 'audit':
        return <AuditWorkspace />;
      case 'settings':
        return <SettingsWorkspace />;
      case 'admin':
        return <AdminWorkspace />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center bg-[#050505]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-8 h-8 text-[#2A6F6F]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">
                  {activeWorkspace.replace('-', ' ')}
                </h2>
                <p className="text-[11px] font-mono text-[#2A6F6F] uppercase tracking-widest">
                  Workspace Initialization in Progress...
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-screen bg-[#050505] text-[#E0E0E0] flex flex-col overflow-hidden font-mono selection:bg-[#2A6F6F]/30">
      <Header onTogglePanels={() => setShowPanelsMenu(!showPanelsMenu)} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          activeWorkspace={activeWorkspace} 
          onWorkspaceChange={setActiveWorkspace} 
        />

        <main className="flex-1 relative flex flex-col overflow-hidden">
          {renderWorkspace()}

          {/* Panels Menu Overlay */}
          <AnimatePresence>
            {showPanelsMenu && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="absolute top-6 right-6 z-[100] w-72 bg-[#0A0C0E]/95 backdrop-blur-2xl border border-[#2A6F6F]/50 p-5 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center justify-between mb-6 border-b border-[#2A6F6F]/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Settings2 className="w-4 h-4 text-[#2A6F6F]" />
                    <h4 className="text-[11px] font-bold text-white uppercase tracking-widest">Panel Configuration</h4>
                  </div>
                  <button 
                    onClick={() => setShowPanelsMenu(false)}
                    className="text-[#2A6F6F] hover:text-white transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </button>
                </div>

                <Reorder.Group 
                  axis="y" 
                  values={panelItems} 
                  onReorder={setPanelItems}
                  className="space-y-2"
                >
                  {panelItems.map((item) => (
                    <Reorder.Item
                      key={item.id}
                      value={item}
                      className="group"
                    >
                      <div className={`flex items-center justify-between px-3 py-2.5 bg-black/40 border rounded-sm transition-all cursor-grab active:cursor-grabbing ${
                        panelsVisibility[item.id] 
                          ? 'border-[#2A6F6F]/40 hover:border-[#2A6F6F]' 
                          : 'border-[#2A6F6F]/10 opacity-50'
                      }`}>
                        <div className="flex items-center gap-3">
                          <GripVertical className="w-3.5 h-3.5 text-[#2A6F6F]/40 group-hover:text-[#2A6F6F] transition-colors" />
                          <span className="text-[10px] uppercase font-bold tracking-widest text-[#E0E0E0]">
                            {item.label}
                          </span>
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePanelVisibility(item.id);
                          }}
                          className={`p-1.5 rounded-sm transition-colors ${
                            panelsVisibility[item.id] 
                              ? 'text-emerald-500 hover:bg-emerald-500/10' 
                              : 'text-red-500 hover:bg-red-500/10'
                          }`}
                        >
                          {panelsVisibility[item.id] ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </Reorder.Item>
                  ))}
                </Reorder.Group>

                <div className="mt-6 pt-4 border-t border-[#2A6F6F]/20">
                  <p className="text-[8px] font-mono text-[#2A6F6F] uppercase tracking-tighter text-center">
                    Drag handles to reorder • Click eye to toggle visibility
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer Bar */}
      <footer className="h-8 bg-[#050505] border-t border-[#2A6F6F]/20 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3 h-3 text-[#2A6F6F]" />
          <span className="text-[9px] font-mono text-[#2A6F6F] uppercase tracking-widest">
            threat|sense • Based on data from Global Shield Intelligence API
          </span>
        </div>
        <div className="flex items-center gap-4 text-[9px] font-mono text-[#2A6F6F]/60 uppercase tracking-widest">
          <span>© 2026 WORLD MONITOR</span>
          <span className="text-[#2A6F6F]/20">|</span>
          <span className="hover:text-[#2A6F6F] cursor-pointer">Privacy Policy</span>
          <span className="hover:text-[#2A6F6F] cursor-pointer">Security Protocols</span>
        </div>
      </footer>
    </div>
  );
}
