import React from 'react';
import { Panel } from '../UI/Panel';
import { Terminal } from 'lucide-react';

export const IntelFeed: React.FC = () => {
  const logs = [
    { time: '03:42:11', type: 'SIGINT', msg: 'Encrypted burst transmission from Black Sea sector.' },
    { time: '03:41:05', type: 'CYBER', msg: 'Brute force attempt on EU-WEST-1 infrastructure.' },
    { time: '03:39:58', type: 'GEO', msg: 'Carrier Strike Group 5 repositioned to South China Sea.' },
    { time: '03:38:22', type: 'ECON', msg: 'Yen volatility exceeds 2.5% threshold.' },
  ];

  return (
    <Panel title="Intel Feed" icon={<Terminal className="w-3 h-3" />} className="h-full">
      <div className="space-y-2 font-mono text-[9px]">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-3 border-l border-[#2A6F6F]/30 pl-3 py-1">
            <span className="text-[#2A6F6F] whitespace-nowrap">{log.time}</span>
            <span className="text-[#55AAFF] font-bold">[{log.type}]</span>
            <span className="text-[#E0E0E0]">{log.msg}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
};
