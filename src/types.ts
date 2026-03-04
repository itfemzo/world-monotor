export interface ThreatStats {
  oas: number;
  qos: number;
  mav: number;
  vul: number;
  kas: number;
  bad: number;
  nmi: number;
}

export interface NewsItem {
  id: string;
  time: string;
  source: string;
  headline: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  region: string;
}

export interface AttackArc {
  id: string;
  source: [number, number]; // [lon, lat]
  target: [number, number]; // [lon, lat]
  type: 'malware' | 'ddos' | 'exfiltration' | 'state';
  severity: number;
  progress: number;
  protocol?: string;
  sourceName?: string;
  targetName?: string;
}

export interface PanelState {
  stats: boolean;
  news: boolean;
  risks: boolean;
  overview: boolean;
  intel: boolean;
  ticker: boolean;
}

export interface CountryRisk {
  name: string;
  code: string;
  index: number;
  trend: 'up' | 'down' | 'stable';
}

export interface RegionCoords {
  name: string;
  center: [number, number]; // [lon, lat]
  zoom: number;
}

export interface CountryDetail {
  id: string;
  name: string;
  threatScore: number;
  status: 'critical' | 'elevated' | 'stable';
  recentActivity: string[];
  coordinates: [number, number];
}
