import React from 'react';
import { CyberGlobe } from '../Map/CyberGlobe';
import { StatsOverlay } from '../Panels/StatsOverlay';
import { NewsPanel } from '../Panels/NewsPanel';
import { RiskPanel } from '../Panels/RiskPanel';
import { StrategicOverview } from '../Panels/StrategicOverview';
import { IntelFeed } from '../Panels/IntelFeed';
import { CountryDetailPanel } from '../Panels/CountryDetailPanel';
import { AttackDetailPopup } from '../UI/AttackDetailPopup';
import { AttackArc, PanelState, ThreatStats, NewsItem, CountryRisk } from '@/src/types';
import { COUNTRY_DETAILS } from '@/src/services/dataService';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface DashboardWorkspaceProps {
  stats: ThreatStats;
  news: NewsItem[];
  arcs: AttackArc[];
  risks: CountryRisk[];
  activeFilters: string[];
  toggleFilter: (filter: string) => void;
  onFiltersChange: (filters: string[]) => void;
  autoRotateSpeed: number;
  onRotateSpeedChange: (speed: number) => void;
  panels: PanelState;
  panelOrder: string[];
  selectedArc: AttackArc | null;
  setSelectedArc: (arc: AttackArc | null) => void;
}

export const DashboardWorkspace: React.FC<DashboardWorkspaceProps> = ({
  stats,
  news,
  arcs,
  risks,
  activeFilters,
  toggleFilter,
  onFiltersChange,
  autoRotateSpeed,
  onRotateSpeedChange,
  panels,
  panelOrder,
  selectedArc,
  setSelectedArc
}) => {
  const [focusCoords, setFocusCoords] = React.useState<[number, number] | null>(null);
  const [focusedRegion, setFocusedRegion] = React.useState<string | null>(null);

  const handleNewsClick = (item: NewsItem) => {
    // Map region to coordinates (simplified)
    const regionCoords: Record<string, [number, number]> = {
      'EMEA': [15, 45],
      'APAC': [120, 15],
      'AMER': [-100, 35],
      'LATAM': [-60, -20],
      'BALTICS': [25, 58],
      'MENA': [35, 25],
    };
    if (regionCoords[item.region]) {
      setFocusCoords(regionCoords[item.region]);
      setFocusedRegion(item.region);
      // Reset focus after a while
      setTimeout(() => {
        setFocusedRegion(null);
        setFocusCoords(null);
      }, 10000);
    }
  };

  const renderPanel = (id: string) => {
    if (!panels[id as keyof PanelState]) return null;

    switch (id) {
      case 'news':
        return <NewsPanel key="news-panel" news={news} onNewsClick={handleNewsClick} />;
      case 'risks':
        return <RiskPanel key="risks-panel" risks={risks} />;
      case 'ticker':
        return (
          <motion.div 
            key="ticker-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 bg-[#0A0C0E]/85 backdrop-blur-md border border-[#2A6F6F]/30 rounded-sm p-4"
          >
            <h4 className="text-[10px] font-mono font-bold text-[#2A6F6F] uppercase tracking-widest mb-4">Financial Ticker</h4>
            <div className="space-y-3">
              {[
                { label: 'S&P 500', value: '5,123.42', change: '+0.42%' },
                { label: 'GOLD', value: '2,145.10', change: '-0.12%' },
                { label: 'BTC/USD', value: '64,210.00', change: '+2.15%' },
                { label: 'BRENT', value: '82.45', change: '+1.05%' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between border-b border-[#2A6F6F]/10 pb-2">
                  <span className="text-[10px] text-[#2A6F6F]">{item.label}</span>
                  <div className="flex flex-col items-end">
                    <span className="text-[11px] font-bold text-white">{item.value}</span>
                    <span className={`text-[8px] ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'overview':
        return <div key="overview-panel" className="w-full h-full"><StrategicOverview /></div>;
      case 'intel':
        return <div key="intel-panel" className="w-full h-full"><IntelFeed /></div>;
      default:
        return null;
    }
  };

  // Split panels into right and bottom based on their original intent but respecting order
  const rightPanelIds = ['news', 'risks', 'ticker'];
  const bottomPanelIds = ['overview', 'intel'];

  const orderedRightPanels = panelOrder.filter(id => rightPanelIds.includes(id));
  const orderedBottomPanels = panelOrder.filter(id => bottomPanelIds.includes(id));

  return (
    <div className="flex-1 relative overflow-hidden">
      {/* Background Layer - 3D Globe */}
      <CyberGlobe 
        arcs={arcs} 
        activeFilters={activeFilters} 
        onArcClick={setSelectedArc} 
        onFiltersChange={onFiltersChange}
        autoRotateSpeed={autoRotateSpeed}
        onRotateSpeedChange={onRotateSpeedChange}
        focusCoords={focusCoords}
        focusedRegion={focusedRegion}
        countries={COUNTRY_DETAILS}
      />

      {/* Floating Overlays */}
      <AnimatePresence>
        {panels.stats && <StatsOverlay stats={stats} />}
      </AnimatePresence>

      {/* Left Side Country Details */}
      <div className="absolute top-48 left-6 w-72 flex flex-col gap-4 z-10 pointer-events-none">
        <AnimatePresence>
          {COUNTRY_DETAILS.map((country) => (
            <div key={country.id} className="pointer-events-auto">
              <CountryDetailPanel country={country} onClose={() => {}} />
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Right Side Panels */}
      <div className="absolute top-6 right-6 bottom-6 w-80 flex flex-col gap-4 z-10 pointer-events-none">
        <div className="pointer-events-auto flex flex-col gap-4 h-full">
          <AnimatePresence mode="popLayout">
            {orderedRightPanels.map(id => renderPanel(id))}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="absolute bottom-6 left-6 right-96 h-48 flex gap-4 z-10 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {orderedBottomPanels.map(id => (
            <div key={id} className="flex-1 pointer-events-auto">
              {renderPanel(id)}
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Map Legend */}
      <div className="absolute top-6 left-80 bg-[#050505]/60 backdrop-blur-sm border border-[#2A6F6F]/20 p-2 rounded-sm flex gap-4 z-20">
        {[
          { id: 'malware', label: 'Malware', color: '#FF5555' },
          { id: 'ddos', label: 'DDoS', color: '#FFAA55' },
          { id: 'exfiltration', label: 'Exfil', color: '#55AAFF' },
          { id: 'state', label: 'State', color: '#FFFF55' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => toggleFilter(item.id)}
            className={`flex items-center gap-2 px-2 py-1 rounded-xs transition-all ${
              activeFilters.includes(item.id) 
                ? 'bg-[#2A6F6F]/20 opacity-100' 
                : 'opacity-30 grayscale hover:grayscale-0 hover:opacity-60'
            }`}
          >
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-[8px] uppercase text-[#2A6F6F] font-bold tracking-tighter">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Attack Detail Popup */}
      <AttackDetailPopup arc={selectedArc} onClose={() => setSelectedArc(null)} />
    </div>
  );
};
