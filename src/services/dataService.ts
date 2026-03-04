import { useEffect, useState, useRef } from 'react';
import { ThreatStats, NewsItem, AttackArc, CountryRisk, CountryDetail } from '../types';

const INITIAL_STATS: ThreatStats = {
  oas: 5948,
  qos: 18279,
  mav: 284,
  vul: 12918,
  kas: 4521,
  bad: 892,
  nmi: 124
};

const REGIONS = ['EMEA', 'APAC', 'AMER', 'LATAM', 'BALTICS', 'MENA'];
const SOURCES = ['Bloomberg', 'Sky News', 'Reuters', 'AP', 'Intel-Sense'];

const COORDINATES: Record<string, [number, number]> = {
  'New York': [-74.006, 40.7128],
  'London': [-0.1278, 51.5074],
  'Moscow': [37.6173, 55.7558],
  'Beijing': [116.4074, 39.9042],
  'Tokyo': [139.6917, 35.6895],
  'Frankfurt': [8.6821, 50.1109],
  'Singapore': [103.8198, 1.3521],
  'Sydney': [151.2093, -33.8688],
  'Sao Paulo': [-46.6333, -23.5505],
  'Dubai': [55.2708, 25.2048],
  'Kyiv': [30.5234, 50.4501],
  'Tehran': [51.3890, 35.6892]
};

export const REGION_COORDS: Record<string, { center: [number, number], zoom: number }> = {
  'EMEA': { center: [15, 45], zoom: 2.5 },
  'APAC': { center: [120, 15], zoom: 2.5 },
  'AMER': { center: [-100, 35], zoom: 2.2 },
  'LATAM': { center: [-60, -20], zoom: 2.2 },
  'BALTICS': { center: [25, 58], zoom: 4.5 },
  'MENA': { center: [35, 25], zoom: 3.5 },
  'GLOBAL': { center: [0, 20], zoom: 1.0 }
};

export const COUNTRY_DETAILS: CountryDetail[] = [
  {
    id: 'iran',
    name: 'Iran',
    threatScore: 88,
    status: 'critical',
    recentActivity: [
      'Centrifuge control system probe detected',
      'Advanced Persistent Threat (APT) 34 activity spike',
      'Regional infrastructure scanning increase'
    ],
    coordinates: [51.3890, 35.6892]
  },
  {
    id: 'ukraine',
    name: 'Ukraine',
    threatScore: 94,
    status: 'critical',
    recentActivity: [
      'Grid-level DDoS attack in progress',
      'Wiper malware variant "HermeticWiper" detected',
      'Satellite communication jamming reported'
    ],
    coordinates: [30.5234, 50.4501]
  },
  {
    id: 'china',
    name: 'China',
    threatScore: 72,
    status: 'elevated',
    recentActivity: [
      'Supply chain vulnerability exploitation',
      'Cross-border data exfiltration detected',
      'Zero-day vulnerability research spike'
    ],
    coordinates: [116.4074, 39.9042]
  }
];

export function useIntelligenceData() {
  const [stats, setStats] = useState<ThreatStats>(INITIAL_STATS);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [arcs, setArcs] = useState<AttackArc[]>([]);
  const [risks, setRisks] = useState<CountryRisk[]>([]);

  // Simulate stats ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        oas: prev.oas + Math.floor(Math.random() * 5),
        qos: prev.qos + Math.floor(Math.random() * 10),
        mav: prev.mav + (Math.random() > 0.9 ? 1 : 0),
        vul: prev.vul + Math.floor(Math.random() * 3),
        kas: prev.kas + Math.floor(Math.random() * 4),
        bad: prev.bad + Math.floor(Math.random() * 2),
        nmi: prev.nmi + (Math.random() > 0.95 ? 1 : 0)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simulate news
  useEffect(() => {
    const generateNews = () => {
      const id = Math.random().toString(36).substr(2, 9);
      const newItem: NewsItem = {
        id,
        time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
        source: SOURCES[Math.floor(Math.random() * SOURCES.length)],
        headline: `Strategic alert: ${REGIONS[Math.floor(Math.random() * REGIONS.length)]} sector activity detected.`,
        severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
        region: REGIONS[Math.floor(Math.random() * REGIONS.length)]
      };
      setNews(prev => [newItem, ...prev].slice(0, 50));
    };

    generateNews();
    const interval = setInterval(generateNews, 8000);
    return () => clearInterval(interval);
  }, []);

  // Simulate attack arcs
  useEffect(() => {
    const generateArc = () => {
      const keys = Object.keys(COORDINATES);
      const sourceKey = keys[Math.floor(Math.random() * keys.length)];
      let targetKey = keys[Math.floor(Math.random() * keys.length)];
      while (targetKey === sourceKey) targetKey = keys[Math.floor(Math.random() * keys.length)];

      const newArc: AttackArc = {
        id: Math.random().toString(36).substr(2, 9),
        source: COORDINATES[sourceKey],
        target: COORDINATES[targetKey],
        sourceName: sourceKey,
        targetName: targetKey,
        type: ['malware', 'ddos', 'exfiltration', 'state'][Math.floor(Math.random() * 4)] as any,
        severity: Math.random(),
        progress: 0,
        protocol: ['TCP', 'UDP', 'ICMP', 'HTTP', 'NTP'][Math.floor(Math.random() * 5)]
      };
      setArcs(prev => [...prev, newArc]);

      // Remove arc after animation
      setTimeout(() => {
        setArcs(prev => prev.filter(a => a.id !== newArc.id));
      }, 4000);
    };

    const interval = setInterval(generateArc, 1500);
    return () => clearInterval(interval);
  }, []);

  // Initial risks
  useEffect(() => {
    setRisks([
      { name: 'Ukraine', code: 'UA', index: 94.2, trend: 'up' },
      { name: 'Iran', code: 'IR', index: 82.5, trend: 'stable' },
      { name: 'Taiwan', code: 'TW', index: 78.1, trend: 'up' },
      { name: 'Israel', code: 'IL', index: 88.9, trend: 'down' },
      { name: 'North Korea', code: 'KP', index: 91.0, trend: 'stable' }
    ]);
  }, []);

  return { stats, news, arcs, risks };
}
