import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { motion } from 'motion/react';
import { AttackArc } from '@/src/types';

interface TacticalMap2DProps {
  arcs: AttackArc[];
  onArcClick?: (arc: AttackArc) => void;
}

export const TacticalMap2D: React.FC<TacticalMap2DProps> = ({ arcs, onArcClick }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`);

    svg.selectAll('*').remove();

    // High-tech background grid
    const g = svg.append('g');
    
    const gridSize = 40;
    for (let x = 0; x <= width; x += gridSize) {
      g.append('line')
        .attr('x1', x)
        .attr('y1', 0)
        .attr('x2', x)
        .attr('y2', height)
        .attr('stroke', '#2A6F6F')
        .attr('stroke-width', 0.5)
        .attr('opacity', 0.1);
    }
    for (let y = 0; y <= height; y += gridSize) {
      g.append('line')
        .attr('x1', 0)
        .attr('y1', y)
        .attr('x2', width)
        .attr('y2', y)
        .attr('stroke', '#2A6F6F')
        .attr('stroke-width', 0.5)
        .attr('opacity', 0.1);
    }

    // Map projection
    const projection = d3.geoMercator()
      .scale(width / 6.5)
      .translate([width / 2, height / 1.6]);

    const path = d3.geoPath().projection(projection);

    // Load world data
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then((data: any) => {
      const countries = topojson.feature(data, data.objects.countries) as any;

      // Draw countries
      g.append('g')
        .selectAll('path')
        .data(countries.features)
        .enter()
        .append('path')
        .attr('d', path)
        .attr('fill', '#0A0C0E')
        .attr('stroke', '#2A6F6F')
        .attr('stroke-width', 0.5)
        .attr('opacity', 0.6)
        .on('mouseover', function() {
          d3.select(this).attr('fill', '#14181B').attr('opacity', 1);
        })
        .on('mouseout', function() {
          d3.select(this).attr('fill', '#0A0C0E').attr('opacity', 0.6);
        });

      // Draw arcs
      const arcGroup = g.append('g');

      arcs.forEach((arc, i) => {
        if (!arc.source || !arc.target) return;

        const source = projection([arc.source[0], arc.source[1]]);
        const target = projection([arc.target[0], arc.target[1]]);

        if (!source || !target) return;

        const color = arc.type === 'malware' ? '#FF5555' :
                      arc.type === 'ddos' ? '#FFAA55' :
                      arc.type === 'exfiltration' ? '#55AAFF' : '#FFFF55';

        const [x1, y1] = source;
        const [x2, y2] = target;

        // Quadratic bezier curve
        const cx = (x1 + x2) / 2;
        const cy = Math.min(y1, y2) - 50; // Curve upwards

        const pathData = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

        const arcPath = arcGroup.append('path')
          .attr('d', pathData)
          .attr('fill', 'none')
          .attr('stroke', color)
          .attr('stroke-width', 1.5)
          .attr('opacity', 0)
          .attr('cursor', 'pointer')
          .on('click', () => onArcClick?.(arc));

        // Animate arc
        const totalLength = (arcPath.node() as SVGPathElement).getTotalLength();

        arcPath
          .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
          .attr('stroke-dashoffset', totalLength)
          .transition()
          .delay(i * 100)
          .duration(1500)
          .attr('opacity', 0.6)
          .attr('stroke-dashoffset', 0);

        // Animated pulse at target
        arcGroup.append('circle')
          .attr('cx', x2)
          .attr('cy', y2)
          .attr('r', 0)
          .attr('fill', 'none')
          .attr('stroke', color)
          .attr('stroke-width', 1)
          .transition()
          .delay(i * 100 + 1500)
          .duration(1000)
          .attr('r', 10)
          .attr('opacity', 0)
          .on('end', function repeat() {
            d3.select(this)
              .attr('r', 0)
              .attr('opacity', 0.8)
              .transition()
              .duration(1000)
              .attr('r', 10)
              .attr('opacity', 0)
              .on('end', repeat);
          });
      });
    });

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

  }, [arcs, onArcClick]);

  return (
    <div ref={containerRef} className="w-full h-full bg-[#050505] relative overflow-hidden">
      <svg ref={svgRef} className="w-full h-full" />
      
      {/* Scanning Line Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-[#2A6F6F]/20 shadow-[0_0_10px_rgba(42,111,111,0.5)] animate-[scan_4s_linear_infinite]" />
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1000%); }
        }
      `}</style>
      
      {/* System Diagnostic Panel */}
      <div className="absolute top-24 left-6 flex flex-col gap-2 p-2 border-l border-[#2A6F6F]/30 bg-[#0A0C0E]/40 backdrop-blur-sm">
        <div className="text-[8px] font-mono text-[#2A6F6F] uppercase tracking-widest">System Diagnostic</div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between gap-4 text-[7px] font-mono text-[#2A6F6F]/60">
            <span>WEBGL_STATUS</span>
            <span className="text-red-500/80">FAIL</span>
          </div>
          <div className="flex justify-between gap-4 text-[7px] font-mono text-[#2A6F6F]/60">
            <span>D3_RENDERER</span>
            <span className="text-emerald-500/80">ACTIVE</span>
          </div>
          <div className="flex justify-between gap-4 text-[7px] font-mono text-[#2A6F6F]/60">
            <span>VECTOR_SYNC</span>
            <span className="text-emerald-500/80">OK</span>
          </div>
        </div>
      </div>

      {/* Fallback Badge */}
      <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-sm">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest font-bold">
          Tactical Mode: 2D Fallback Active
        </span>
      </div>

      <div className="absolute bottom-6 left-6 text-[#2A6F6F]/40 font-mono text-[8px] uppercase tracking-[0.3em] flex flex-col gap-1">
        <div>Hardware Acceleration Unavailable // Switching to Vector Projection</div>
        <div className="flex gap-4">
          <span>LAT: 0.0000</span>
          <span>LON: 0.0000</span>
          <span>SYS: STABLE</span>
        </div>
      </div>
      <div className="absolute bottom-6 right-6 text-right flex flex-col gap-1">
        <div className="text-[8px] font-mono text-[#2A6F6F]/40 uppercase tracking-widest">Recommendation</div>
        <div className="text-[7px] font-mono text-red-500/60 uppercase">Enable Hardware Acceleration in Browser Settings</div>
      </div>
    </div>
  );
};
