import React from 'react';
import { NewsItem } from '@/src/types';
import { Panel } from '../UI/Panel';
import { Newspaper, AlertTriangle } from 'lucide-react';

interface NewsPanelProps {
  news: NewsItem[];
  onNewsClick: (item: NewsItem) => void;
}

export const NewsPanel: React.FC<NewsPanelProps> = ({ news, onNewsClick }) => {
  return (
    <Panel title="Live News Feed" icon={<Newspaper className="w-3 h-3" />} className="h-[300px]">
      <div className="space-y-4">
        {news.map((item) => (
          <div key={item.id} className="group cursor-pointer" onClick={() => onNewsClick(item)}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] font-bold text-[#2A6F6F] uppercase tracking-tighter">
                {item.source} • {item.time}
              </span>
              <span className={`text-[8px] px-1 rounded-xs uppercase font-bold ${
                item.severity === 'critical' ? 'bg-red-500/20 text-red-500' :
                item.severity === 'high' ? 'bg-orange-500/20 text-orange-500' :
                'bg-[#2A6F6F]/20 text-[#2A6F6F]'
              }`}>
                {item.severity}
              </span>
            </div>
            <p className="text-[11px] leading-tight text-[#E0E0E0] group-hover:text-[#55AAFF] transition-colors">
              {item.headline}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-[8px] text-[#2A6F6F]/60 uppercase">{item.region}</span>
              <div className="h-[1px] flex-1 bg-[#2A6F6F]/10" />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
};
