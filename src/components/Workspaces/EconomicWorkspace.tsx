import React from 'react';
import { TrendingUp, DollarSign, BarChart3, Globe2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const MOCK_DATA = [
  { name: 'JAN', risk: 4000, gdp: 2400 },
  { name: 'FEB', risk: 3000, gdp: 1398 },
  { name: 'MAR', risk: 2000, gdp: 9800 },
  { name: 'APR', risk: 2780, gdp: 3908 },
  { name: 'MAY', risk: 1890, gdp: 4800 },
  { name: 'JUN', risk: 2390, gdp: 3800 },
  { name: 'JUL', risk: 3490, gdp: 4300 },
];

export const EconomicWorkspace: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-[#050505] p-6 gap-6 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#2A6F6F]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-[#2A6F6F]" />
          </div>
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-widest">Economic Risk</h2>
            <p className="text-[10px] text-[#2A6F6F] uppercase tracking-[0.3em]">Global Macro-Economic Stability Index</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">Market Sentiment</span>
            <div className="flex items-center gap-2 text-emerald-500">
              <span className="text-xs font-bold uppercase">BULLISH</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
          <div className="w-[1px] bg-[#2A6F6F]/20" />
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-[#2A6F6F] uppercase">Volatility Index</span>
            <div className="flex items-center gap-2 text-red-500">
              <span className="text-xs font-bold uppercase">HIGH</span>
              <ArrowDownRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
        {/* Main Chart Area */}
        <div className="col-span-8 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#2A6F6F]" /> Risk vs GDP Projection
              </h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[8px] text-white uppercase tracking-widest">1D</button>
                <button className="px-3 py-1 bg-[#2A6F6F]/20 border border-[#2A6F6F]/50 text-[8px] text-white uppercase tracking-widest">1W</button>
                <button className="px-3 py-1 bg-[#2A6F6F]/10 border border-[#2A6F6F]/30 text-[8px] text-white uppercase tracking-widest">1M</button>
              </div>
            </div>
            
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_DATA}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF5555" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF5555" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorGdp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2A6F6F" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2A6F6F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A6F6F" opacity={0.1} vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#2A6F6F" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#2A6F6F" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0A0C0E', 
                      border: '1px solid #2A6F6F',
                      fontSize: '10px',
                      color: '#fff'
                    }}
                  />
                  <Area type="monotone" dataKey="risk" stroke="#FF5555" fillOpacity={1} fill="url(#colorRisk)" />
                  <Area type="monotone" dataKey="gdp" stroke="#2A6F6F" fillOpacity={1} fill="url(#colorGdp)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              { label: 'Energy Security', value: 'CRITICAL', color: 'text-red-500' },
              { label: 'Supply Chain', value: 'STABLE', color: 'text-emerald-500' },
              { label: 'Currency Stability', value: 'ELEVATED', color: 'text-orange-500' },
            ].map(card => (
              <div key={card.label} className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-4">
                <span className="text-[8px] text-[#2A6F6F] uppercase tracking-widest">{card.label}</span>
                <div className={`text-sm font-bold mt-1 ${card.color}`}>{card.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Regional Risk Heatmap */}
        <div className="col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex flex-col gap-6">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-[#2A6F6F]" /> Regional Exposure
            </h3>
            
            <div className="space-y-4">
              {[
                { region: 'EUROZONE', risk: 78, trend: 'up' },
                { region: 'NORTH AMERICA', risk: 32, trend: 'down' },
                { region: 'EAST ASIA', risk: 85, trend: 'up' },
                { region: 'MIDDLE EAST', risk: 92, trend: 'up' },
                { region: 'LATIN AMERICA', risk: 45, trend: 'stable' },
              ].map(item => (
                <div key={item.region} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-tight">
                    <span className="text-[#2A6F6F]/60 font-bold">{item.region}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white">{item.risk}%</span>
                      {item.trend === 'up' ? <ArrowUpRight className="w-3 h-3 text-red-500" /> : <ArrowDownRight className="w-3 h-3 text-emerald-500" />}
                    </div>
                  </div>
                  <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.risk}%` }}
                      className={`h-full ${item.risk > 70 ? 'bg-red-500' : item.risk > 40 ? 'bg-orange-500' : 'bg-emerald-500'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0C0E]/60 border border-[#2A6F6F]/20 rounded-sm p-5 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#2A6F6F]" /> Asset Performance
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {[
                { asset: 'GOLD', price: '2,142.10', change: '+1.2%' },
                { asset: 'CRUDE OIL', price: '82.45', change: '-0.8%' },
                { asset: 'BTC/USD', price: '64,210', change: '+2.5%' },
                { asset: 'EUR/USD', price: '1.08', change: '-0.1%' },
                { asset: 'S&P 500', price: '5,123', change: '+0.4%' },
                { asset: 'NASDAQ', price: '16,274', change: '+0.7%' },
              ].map(asset => (
                <div key={asset.asset} className="flex items-center justify-between p-2 bg-black/40 border border-[#2A6F6F]/10 rounded-sm">
                  <span className="text-[10px] text-[#2A6F6F] font-bold">{asset.asset}</span>
                  <div className="text-right">
                    <div className="text-[10px] text-white font-mono">{asset.price}</div>
                    <div className={`text-[8px] ${asset.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>{asset.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
