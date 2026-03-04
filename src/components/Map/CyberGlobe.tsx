import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AttackArc, CountryDetail } from '@/src/types';
import { TacticalMap2D } from './TacticalMap2D';

interface CyberGlobeProps {
  arcs: AttackArc[];
  activeFilters: string[];
  onArcClick: (arc: AttackArc) => void;
  onFiltersChange?: (filters: string[]) => void;
  focusCoords?: [number, number] | null; // [lon, lat]
  focusedRegion?: string | null;
  countries?: CountryDetail[];
  autoRotateSpeed?: number;
  onRotateSpeedChange?: (speed: number) => void;
}

export const CyberGlobe: React.FC<CyberGlobeProps> = ({ 
  arcs, 
  activeFilters, 
  onArcClick, 
  onFiltersChange,
  focusCoords, 
  focusedRegion,
  countries,
  autoRotateSpeed = 1.0,
  onRotateSpeedChange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const globeRef = useRef<THREE.Group | null>(null);
  const arcsGroupRef = useRef<THREE.Group | null>(null);
  const indicatorsGroupRef = useRef<THREE.Group | null>(null);
  const highlightGroupRef = useRef<THREE.Group | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const mouse = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  raycaster.params.Line = { threshold: 2 }; // Improve line click detection

  const [webglError, setWebglError] = React.useState<string | null>(null);

  const layers = [
    { id: 'all', label: 'All Threats', filters: ['malware', 'ddos', 'exfiltration', 'state'] },
    { id: 'malware', label: 'Malware Only', filters: ['malware'] },
    { id: 'ddos', label: 'DDoS Only', filters: ['ddos'] },
    { id: 'state', label: 'State-Sponsored', filters: ['state'] },
  ];

  const rotationSpeeds = [0, 0.2, 0.5, 1.0, 2.0];

  const currentLayer = layers.find(l => 
    l.filters.length === activeFilters.length && 
    l.filters.every(f => activeFilters.includes(f))
  )?.id || 'custom';

  const handleSpeedClick = () => {
    const currentIndex = rotationSpeeds.indexOf(autoRotateSpeed);
    const nextIndex = (currentIndex + 1) % rotationSpeeds.length;
    onRotateSpeedChange?.(rotationSpeeds[nextIndex]);
  };

  // Helper to create text texture
  const createTextTexture = (text: string, color: string) => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillRect(0, 0, 128, 128);
    
    ctx.font = 'bold 64px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 15;
    ctx.fillStyle = color;
    ctx.fillText(text, 64, 64);
    
    return new THREE.CanvasTexture(canvas);
  };

  // Handle Auto-Rotation Speed Update
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotateSpeed !== 0;
      controlsRef.current.autoRotateSpeed = autoRotateSpeed;
    }
  }, [autoRotateSpeed]);

  // Handle Focus
  useEffect(() => {
    if (!focusCoords || !cameraRef.current || !controlsRef.current || !highlightGroupRef.current) return;
    
    const [lon, lat] = focusCoords;
    const targetPos = latLonToVector3(lat, lon, 250);
    
    // Add visual beacon
    const beaconPos = latLonToVector3(lat, lon, 101);
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const ringGeom = new THREE.CircleGeometry(2, 32);
        const ringMat = new THREE.MeshBasicMaterial({ 
          color: 0x55AAFF, 
          transparent: true, 
          opacity: 0.8,
          side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.position.copy(beaconPos);
        ring.lookAt(new THREE.Vector3(0, 0, 0));
        ring.userData.isBeacon = true;
        ring.userData.age = 0;
        highlightGroupRef.current?.add(ring);
      }, i * 300);
    }

    const startPos = cameraRef.current.position.clone();
    const duration = 1500; // Slower, smoother zoom
    const startTime = Date.now();

    const animateFocus = () => {
      const now = Date.now();
      const t = Math.min(1, (now - startTime) / duration);
      const easedT = t * (2 - t); // easeOutQuad
      
      cameraRef.current?.position.lerpVectors(startPos, targetPos, easedT);
      controlsRef.current?.update();

      if (t < 1) {
        requestAnimationFrame(animateFocus);
      }
    };
    animateFocus();
  }, [focusCoords]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 2000);
    camera.position.z = 300;
    cameraRef.current = camera;

    let renderer: THREE.WebGLRenderer | null = null;
    const canvas = document.createElement('canvas');

    const createRenderer = (options: THREE.WebGLRendererParameters) => {
      try {
        const r = new THREE.WebGLRenderer({ ...options, canvas });
        r.setSize(containerRef.current!.clientWidth, containerRef.current!.clientHeight);
        r.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance
        containerRef.current!.appendChild(r.domElement);
        return r;
      } catch (e) {
        return null;
      }
    };

    // Pre-check basic WebGL support to avoid unnecessary console errors from Three.js
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setWebglError('WebGL not supported by your browser or hardware.');
      return;
    }

    // Try multiple configurations
    renderer = createRenderer({ 
      antialias: true, 
      alpha: true,
      failIfMajorPerformanceCaveat: false,
      powerPreference: 'high-performance'
    }) || createRenderer({ 
      antialias: false, 
      alpha: true,
      failIfMajorPerformanceCaveat: false,
      powerPreference: 'default'
    }) || createRenderer({ 
      antialias: false, 
      alpha: true,
      precision: 'mediump'
    });

    if (!renderer) {
      setWebglError('WebGL context creation failed. Switching to Tactical 2D mode.');
      return;
    }

    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.5;
    controls.minDistance = 150;
    controls.maxDistance = 600;
    controls.autoRotate = autoRotateSpeed !== 0;
    controls.autoRotateSpeed = autoRotateSpeed;
    controls.enablePan = false; // Keep it centered
    controlsRef.current = controls;

    // Globe
    const globe = new THREE.Group();
    scene.add(globe);
    globeRef.current = globe;

    // Base Sphere
    const geometry = new THREE.SphereGeometry(100, 64, 64);
    const material = new THREE.MeshPhongMaterial({
      color: 0x111111,
      transparent: true,
      opacity: 0.98,
      shininess: 10,
    });
    const sphere = new THREE.Mesh(geometry, material);
    globe.add(sphere);

    // Earth Texture / Continent Outlines
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      color: 0x2A6F6F,
    });
    const earthOverlay = new THREE.Mesh(geometry, earthMaterial);
    globe.add(earthOverlay);

    // Glow / Atmosphere
    const glowGeom = new THREE.SphereGeometry(105, 64, 64);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x2A6F6F,
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
    });
    const glow = new THREE.Mesh(glowGeom, glowMat);
    globe.add(glow);

    // Grid
    const gridGeom = new THREE.SphereGeometry(101, 64, 64);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x2A6F6F,
      wireframe: true,
      transparent: true,
      opacity: 0.02,
    });
    const grid = new THREE.Mesh(gridGeom, gridMat);
    globe.add(grid);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x2A6F6F, 2, 1000);
    pointLight.position.set(200, 200, 200);
    scene.add(pointLight);

    // Arcs Group
    const arcsGroup = new THREE.Group();
    globe.add(arcsGroup);
    arcsGroupRef.current = arcsGroup;

    // Indicators Group
    const indicatorsGroup = new THREE.Group();
    globe.add(indicatorsGroup);
    indicatorsGroupRef.current = indicatorsGroup;

    // Highlight Group
    const highlightGroup = new THREE.Group();
    globe.add(highlightGroup);
    highlightGroupRef.current = highlightGroup;

    // Continent Dots (Tech Style)
    const dotGeom = new THREE.CircleGeometry(0.5, 5);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x2A6F6F, transparent: true, opacity: 0.4 });
    const dotsGroup = new THREE.Group();
    globe.add(dotsGroup);

    // Simple procedural continent clusters
    const clusters = [
      { lat: 40, lon: -100, size: 40 }, // North America
      { lat: -20, lon: -60, size: 30 },  // South America
      { lat: 50, lon: 10, size: 35 },   // Europe
      { lat: 20, lon: 20, size: 40 },   // Africa
      { lat: 40, lon: 100, size: 50 },  // Asia
      { lat: -25, lon: 135, size: 25 }, // Australia
    ];

    clusters.forEach(cluster => {
      for (let i = 0; i < 200; i++) {
        const lat = cluster.lat + (Math.random() - 0.5) * cluster.size;
        const lon = cluster.lon + (Math.random() - 0.5) * cluster.size;
        const pos = latLonToVector3(lat, lon, 100.5);
        const dot = new THREE.Mesh(dotGeom, dotMat);
        dot.position.copy(pos);
        dot.lookAt(new THREE.Vector3(0, 0, 0));
        dotsGroup.add(dot);
      }
    });

    // Stars
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({ color: 0x2A6F6F, size: 0.7, transparent: true, opacity: 0.5 });
    const starVertices = [];
    for (let i = 0; i < 2000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      starVertices.push(x, y, z);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      if (controlsRef.current) controlsRef.current.update();
      
      // Pulse atmosphere
      if (glow) {
        glow.scale.setScalar(1 + Math.sin(Date.now() * 0.001) * 0.02);
      }

      // Pulse indicators
      if (indicatorsGroupRef.current) {
        indicatorsGroupRef.current.children.forEach((child) => {
          if (child.userData.isPulse) {
            const scale = 1 + Math.sin(Date.now() * 0.005) * 0.3;
            child.scale.set(scale, scale, 1);
            (child.material as THREE.MeshBasicMaterial).opacity = 0.8 - (scale - 1) * 2;
          }
        });
      }

      // Pulse highlights
      if (highlightGroupRef.current) {
        highlightGroupRef.current.children.forEach((child) => {
          if (child.userData.isBeacon) {
            child.userData.age += 0.01;
            const scale = 1 + child.userData.age * 10;
            child.scale.set(scale, scale, 1);
            (child.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - child.userData.age);
            if (child.userData.age > 1) {
              highlightGroupRef.current?.remove(child);
            }
          }
        });
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Click handler
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current || !camera || !scene) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(arcsGroup.children, true);

      if (intersects.length > 0) {
        const clickedObj = intersects[0].object;
        if (clickedObj.userData.arc) {
          onArcClick(clickedObj.userData.arc);
        }
      }
    };
    containerRef.current.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeEventListener('click', handleClick);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (rendererRef.current.domElement && rendererRef.current.domElement.parentNode) {
          rendererRef.current.domElement.parentNode.removeChild(rendererRef.current.domElement);
        }
      }
      if (sceneRef.current) {
        sceneRef.current.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            if (Array.isArray(object.material)) {
              object.material.forEach(m => (m as THREE.Material).dispose());
            } else {
              (object.material as THREE.Material).dispose();
            }
          }
        });
      }
    };
  }, []);

  // Update Indicators (Threat Scores)
  useEffect(() => {
    if (!indicatorsGroupRef.current || !countries) return;
    const group = indicatorsGroupRef.current;
    
    // Clear old indicators
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
    }

    countries.forEach(country => {
      const [lon, lat] = country.coordinates;
      const pos = latLonToVector3(lat, lon, 101);
      
      const color = country.status === 'critical' ? '#FF4444' : 
                    country.status === 'elevated' ? '#FFCC00' : '#00FFCC';
      
      // 1. Pulsating Ring
      const ringGeom = new THREE.CircleGeometry(3, 32);
      const ringMat = new THREE.MeshBasicMaterial({ 
        color: new THREE.Color(color), 
        transparent: true, 
        opacity: 0.6,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      ring.userData.isPulse = true;
      group.add(ring);

      // 2. Solid Center Dot
      const dotGeom = new THREE.CircleGeometry(0.8, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) });
      const dot = new THREE.Mesh(dotGeom, dotMat);
      dot.position.copy(pos.clone().multiplyScalar(1.001));
      dot.lookAt(new THREE.Vector3(0, 0, 0));
      group.add(dot);

      // 3. Glowing Number Label
      const texture = createTextTexture(country.threatScore.toString(), color);
      if (texture) {
        const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.position.copy(pos.clone().multiplyScalar(1.05)); // Slightly above surface
        sprite.scale.set(10, 10, 1);
        group.add(sprite);
      }
    });
  }, [countries]);

  // Update Arcs
  useEffect(() => {
    if (!arcsGroupRef.current) return;
    const group = arcsGroupRef.current;
    
    // Clear old arcs
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
    }

    const filteredArcs = arcs.filter(arc => activeFilters.includes(arc.type));

    filteredArcs.forEach(arc => {
      if (!arc.source || !arc.target) return;

      const color = arc.type === 'malware' ? 0xFF5555 :
                    arc.type === 'ddos' ? 0xFFAA55 :
                    arc.type === 'exfiltration' ? 0x55AAFF : 0xFFFF55;

      const start = latLonToVector3(arc.source[1], arc.source[0], 100);
      const end = latLonToVector3(arc.target[1], arc.target[0], 100);
      
      // Check if arc is relevant to focused region
      let isRelevant = false;
      if (focusCoords) {
        const focusVec = latLonToVector3(focusCoords[1], focusCoords[0], 100);
        const distStart = start.distanceTo(focusVec);
        const distEnd = end.distanceTo(focusVec);
        if (distStart < 50 || distEnd < 50) {
          isRelevant = true;
        }
      }

      // Create arc curve
      const mid = start.clone().lerp(end, 0.5);
      mid.normalize().multiplyScalar(100 + start.distanceTo(end) * 0.2);
      
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(50);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({ 
        color, 
        transparent: true, 
        opacity: isRelevant ? 0.8 : 0.2,
        linewidth: isRelevant ? 2 : 1
      });
      const line = new THREE.Line(geometry, material);
      line.userData.arc = arc;
      group.add(line);

      // Animated head
      const headGeom = new THREE.SphereGeometry(isRelevant ? 1.5 : 1, 8, 8);
      const headMat = new THREE.MeshBasicMaterial({ color });
      const head = new THREE.Mesh(headGeom, headMat);
      head.userData.arc = arc;
      group.add(head);

      // Impact Spike (matching reference image)
      const spikeGeom = new THREE.CylinderGeometry(0, 0.5, 15, 4);
      const spikeMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 });
      const spike = new THREE.Mesh(spikeGeom, spikeMat);
      spike.position.copy(end);
      spike.lookAt(new THREE.Vector3(0, 0, 0));
      spike.rotateX(Math.PI / 2);
      spike.translateY(7.5); // Offset to sit on surface
      spike.visible = false;
      group.add(spike);

      // Animation for head
      let t = 0;
      const animateHead = () => {
        t += 0.01;
        if (t > 1) {
          t = 0;
          // Trigger spike flash on impact
          spike.visible = true;
          setTimeout(() => { if (spike) spike.visible = false; }, 200);
        }
        const pos = curve.getPoint(t);
        head.position.copy(pos);
        if (group.children.includes(head)) {
          requestAnimationFrame(animateHead);
        }
      };
      animateHead();
    });
  }, [arcs, activeFilters, focusCoords]);

  function latLonToVector3(lat: number, lon: number, radius: number) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#050505]">
      {webglError ? (
        <TacticalMap2D arcs={arcs} onArcClick={onArcClick} />
      ) : (
        <div ref={containerRef} className="w-full h-full cursor-pointer" />
      )}
      
      {/* Layer Selector Overlay */}
      {!webglError && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#0A0C0E]/80 backdrop-blur-md border border-[#2A6F6F]/30 p-1.5 rounded-full z-20">
          {layers.map((layer) => (
            <button
              key={layer.id}
              onClick={() => onFiltersChange?.(layer.filters)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest transition-all ${
                currentLayer === layer.id
                  ? 'bg-[#2A6F6F] text-white shadow-[0_0_15px_rgba(42,111,111,0.5)]'
                  : 'text-[#2A6F6F] hover:bg-[#2A6F6F]/10'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      )}

      {/* Rotation Speed Indicator */}
      {!webglError && (
        <button 
          onClick={handleSpeedClick}
          className="absolute top-24 right-6 flex flex-col items-end gap-1 z-20 group cursor-pointer"
        >
          <span className="text-[8px] font-mono text-[#2A6F6F] uppercase tracking-widest opacity-50 group-hover:opacity-100 transition-opacity">
            Auto-Rotation: {autoRotateSpeed.toFixed(1)}x
          </span>
          <div className="flex gap-0.5">
            {rotationSpeeds.filter(s => s > 0).map((speed) => (
              <div 
                key={speed}
                className={`w-1 h-3 rounded-full transition-all ${
                  autoRotateSpeed >= speed ? 'bg-[#2A6F6F]' : 'bg-[#2A6F6F]/20'
                } group-hover:scale-y-125`}
              />
            ))}
          </div>
        </button>
      )}
    </div>
  );
};
