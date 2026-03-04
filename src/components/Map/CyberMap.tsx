import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { AttackArc } from '@/src/types';

interface CyberMapProps {
  arcs: AttackArc[];
  activeFilters: string[];
  focusPoint: { center: [number, number], zoom: number };
}

export const CyberMap: React.FC<CyberMapProps> = ({ arcs, activeFilters, focusPoint }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const worldDataRef = useRef<any>(null);
  
  // Animation state for projection
  const currentProjectionRef = useRef({ center: [0, 20] as [number, number], zoom: 1.0 });
  const targetProjectionRef = useRef(focusPoint);

  useEffect(() => {
    const fetchWorld = async () => {
      const response = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
      const data = await response.json();
      worldDataRef.current = topojson.feature(data, data.objects.countries);
    };
    fetchWorld();
  }, []);

  useEffect(() => {
    targetProjectionRef.current = focusPoint;
  }, [focusPoint]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const width = containerRef.current!.clientWidth;
      const height = containerRef.current!.clientHeight;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);

      // Interpolate projection
      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      currentProjectionRef.current.center[0] = lerp(currentProjectionRef.current.center[0], targetProjectionRef.current.center[0], 0.05);
      currentProjectionRef.current.center[1] = lerp(currentProjectionRef.current.center[1], targetProjectionRef.current.center[1], 0.05);
      currentProjectionRef.current.zoom = lerp(currentProjectionRef.current.zoom, targetProjectionRef.current.zoom, 0.05);

      const projection = d3.geoMercator()
        .scale((width / 6.5) * currentProjectionRef.current.zoom)
        .center(currentProjectionRef.current.center)
        .translate([width / 2, height / 2]);

      const path = d3.geoPath(projection, ctx);

      // Draw World
      if (worldDataRef.current) {
        ctx.beginPath();
        ctx.strokeStyle = '#1A1A1A';
        ctx.lineWidth = 1;
        path(worldDataRef.current);
        ctx.stroke();

        ctx.fillStyle = '#080808';
        ctx.fill();
      }

      // Filter arcs
      const filteredArcs = arcs.filter(arc => activeFilters.includes(arc.type));

      // Draw Arcs
      filteredArcs.forEach(arc => {
        const start = projection(arc.source);
        const end = projection(arc.target);
        if (!start || !end) return;

        const dx = end[0] - start[0];
        const dy = end[1] - start[1];
        const dr = Math.sqrt(dx * dx + dy * dy);

        // Update progress
        arc.progress = (arc.progress || 0) + 0.01;
        if (arc.progress > 1) arc.progress = 1;

        const color = arc.type === 'malware' ? '#FF5555' :
                      arc.type === 'ddos' ? '#FFAA55' :
                      arc.type === 'exfiltration' ? '#55AAFF' : '#FFFF55';

        // Draw path
        ctx.beginPath();
        ctx.strokeStyle = `${color}22`;
        ctx.lineWidth = 1;
        const cp = [
          (start[0] + end[0]) / 2,
          (start[1] + end[1]) / 2 - dr * 0.3
        ];
        ctx.moveTo(start[0], start[1]);
        ctx.quadraticCurveTo(cp[0], cp[1], end[0], end[1]);
        ctx.stroke();

        // Draw animated beam
        const t = arc.progress;
        const x = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * cp[0] + t * t * end[0];
        const y = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * cp[1] + t * t * end[1];

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw ripple at target if finished
        if (t > 0.95) {
          const rippleSize = (t - 0.95) * 100;
          ctx.beginPath();
          ctx.strokeStyle = `${color}${Math.floor((1 - (t - 0.95) * 20) * 255).toString(16).padStart(2, '0')}`;
          ctx.arc(end[0], end[1], rippleSize, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw origin point
        ctx.beginPath();
        ctx.fillStyle = `${color}88`;
        ctx.arc(start[0], start[1], 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [arcs, activeFilters]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};
