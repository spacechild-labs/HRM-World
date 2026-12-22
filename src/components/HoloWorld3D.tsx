import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { WorldRegion } from '../types';
import { sound } from '../services/soundSynthesizer';

interface HoloWorld3DProps {
  regions: WorldRegion[];
  activeRegion: WorldRegion | null;
  onSelectRegion: (region: WorldRegion) => void;
  soundEnabled: boolean;
  baseResonance: number;
}

export const HoloWorld3D: React.FC<HoloWorld3DProps> = ({
  regions,
  activeRegion,
  onSelectRegion,
  soundEnabled,
  baseResonance
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // References to keep Three.js state across renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const nodeMeshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const waveMeshRef = useRef<THREE.Points | null>(null);
  const targetCamPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 28, 55));
  const currentCamPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 28, 55));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Setup Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 28, 55);
    camera.lookAt(0, 4, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 2. Ambient & Hologram Accent Lights
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.5);
    scene.add(ambientLight);

    const coreLight = new THREE.PointLight(0x22d3ee, 3.5, 90);
    coreLight.position.set(0, 10, 0);
    scene.add(coreLight);

    const purpleLight = new THREE.PointLight(0x8b5cf6, 2.5, 80);
    purpleLight.position.set(-20, 15, -15);
    scene.add(purpleLight);

    // 3. Central Hologram Core (Kannaka HRM Core Lattice)
    const coreGeo = new THREE.IcosahedronGeometry(5.5, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 10, 0);
    scene.add(coreMesh);

    // Inner glowing sphere
    const innerGeo = new THREE.SphereGeometry(3, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.6,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.position.set(0, 10, 0);
    scene.add(innerMesh);

    // 4. Harmonic Orbital Rings
    const ringGroup = new THREE.Group();
    const ringRadii = [18, 28, 38];
    const ringColors = [0x06b6d4, 0x8b5cf6, 0x10b981];

    ringRadii.forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r, r + 0.15, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColors[idx],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 + (idx * 0.12);
      ring.rotation.y = idx * 0.2;
      ringGroup.add(ring);
    });
    scene.add(ringGroup);

    // 5. Procedural Wave Interference Particle Field
    const particleCount = 2400;
    const waveGeo = new THREE.BufferGeometry();
    const wavePositions = new Float32Array(particleCount * 3);
    const waveColors = new Float32Array(particleCount * 3);

    const baseCol = new THREE.Color(0x38bdf8);
    const altCol = new THREE.Color(0xc084fc);

    for (let i = 0; i < particleCount; i++) {
      const radius = 8 + Math.random() * 45;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 14;

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      wavePositions[i * 3] = x;
      wavePositions[i * 3 + 1] = y;
      wavePositions[i * 3 + 2] = z;

      const mixedCol = baseCol.clone().lerp(altCol, Math.random());
      waveColors[i * 3] = mixedCol.r;
      waveColors[i * 3 + 1] = mixedCol.g;
      waveColors[i * 3 + 2] = mixedCol.b;
    }

    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);
    waveMeshRef.current = wavePoints;

    // 6. Regional World Nodes
    const nodeMap = new Map<string, THREE.Mesh>();
    regions.forEach((reg) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(reg.coordinates[0], reg.coordinates[1], reg.coordinates[2]);

      // Outer crystal prism
      const prismGeo = new THREE.OctahedronGeometry(2.4, 0);
      const prismMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(reg.color),
        metalness: 0.2,
        roughness: 0.1,
        wireframe: true,
      });
      const prismMesh = new THREE.Mesh(prismGeo, prismMat);
      prismMesh.userData = { regionId: reg.id, regionName: reg.name };

      // Core solid sphere
      const coreNodeGeo = new THREE.SphereGeometry(1.2, 16, 16);
      const coreNodeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(reg.accentColor),
        transparent: true,
        opacity: 0.85,
      });
      const coreNodeMesh = new THREE.Mesh(coreNodeGeo, coreNodeMat);
      coreNodeMesh.userData = { regionId: reg.id };

      nodeGroup.add(prismMesh);
      nodeGroup.add(coreNodeMesh);

      // Connecting holographic beam to plane
      const beamGeo = new THREE.CylinderGeometry(0.04, 0.04, 30, 8);
      const beamMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(reg.color),
        transparent: true,
        opacity: 0.18,
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.y = -15;
      nodeGroup.add(beam);

      scene.add(nodeGroup);
      nodeMap.set(reg.id, prismMesh);
    });
    nodeMeshesRef.current = nodeMap;

    // 7. Raycasting for Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshesToTest: THREE.Mesh[] = [];
      nodeMap.forEach((m) => meshesToTest.push(m));
      const intersects = raycaster.intersectObjects(meshesToTest);

      if (intersects.length > 0) {
        const id = intersects[0].object.userData.regionId;
        setHoveredNode(id);
        container.style.cursor = 'pointer';
      } else {
        setHoveredNode(null);
        container.style.cursor = 'default';
      }
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const meshesToTest: THREE.Mesh[] = [];
      nodeMap.forEach((m) => meshesToTest.push(m));
      const intersects = raycaster.intersectObjects(meshesToTest);

      if (intersects.length > 0) {
        const id = intersects[0].object.userData.regionId;
        const matched = regions.find((r) => r.id === id);
        if (matched) {
          onSelectRegion(matched);
          if (soundEnabled) {
            sound.playHarmonicChord(matched.resonanceFrequency, [1, 1.25, 1.5, 2]);
          }
        }
      }
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('click', handleClick);

    // 8. Animation Loop with Dynamic Holographic Harmonics
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Rotate core & rings
      coreMesh.rotation.y = elapsed * 0.15;
      coreMesh.rotation.x = elapsed * 0.08;
      ringGroup.rotation.y = elapsed * 0.06;

      // Pulse wave particles with harmonic sine wave equations
      if (waveMeshRef.current) {
        const posAttr = waveMeshRef.current.geometry.attributes.position;
        const arr = posAttr.array as Float32Array;
        const harmonicFactor = (baseResonance / 432) * 1.5;

        for (let i = 0; i < particleCount; i++) {
          const x = arr[i * 3];
          const z = arr[i * 3 + 2];
          const dist = Math.sqrt(x * x + z * z);
          // Wave ripple: A * sin(k*r - w*t)
          arr[i * 3 + 1] = Math.sin(dist * 0.2 - elapsed * harmonicFactor) * 2.2 +
                           Math.cos(x * 0.1 + elapsed) * 1.2;
        }
        posAttr.needsUpdate = true;
      }

      // Spin regional crystal nodes
      nodeMap.forEach((mesh) => {
        mesh.rotation.y += 0.015;
        mesh.rotation.x += 0.008;
      });

      // Smooth camera interpolation toward selected region
      currentCamPos.current.lerp(targetCamPos.current, 0.05);
      camera.position.copy(currentCamPos.current);
      camera.lookAt(0, 6, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('click', handleClick);

      // Cleanly traverse and dispose all scene geometries and materials
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          if (object.geometry) {
            object.geometry.dispose();
          }
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach((mat) => mat.dispose());
            } else {
              object.material.dispose();
            }
          }
        }
      });

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [regions]);

  // Update target camera position when selected region changes
  useEffect(() => {
    if (activeRegion) {
      const [x, y, z] = activeRegion.coordinates;
      targetCamPos.current.set(x * 0.7, y + 16, z * 0.7 + 24);
    } else {
      targetCamPos.current.set(0, 28, 55);
    }
  }, [activeRegion]);

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-space-950/90 shadow-2xl glow-cyan holo-scanlines">
      {/* 3D WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Holographic Overlay Controls & HUD */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center gap-2 bg-space-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/40 text-xs font-mono text-cyan-300">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping inline-block" />
          <span>HRM LATTICE SIMULATION: ACTIVE</span>
          <span className="text-slate-400">|</span>
          <span className="text-purple-300">{baseResonance.toFixed(1)} Hz</span>
        </div>
      </div>

      {hoveredNode && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-space-900/90 border border-cyan-400/60 px-4 py-2 rounded-xl backdrop-blur-md text-xs font-mono text-cyan-200 shadow-lg pointer-events-none animate-pulse">
          Click node to focus: <span className="text-white font-bold">{regions.find(r => r.id === hoveredNode)?.name}</span>
        </div>
      )}

      {/* Navigation Quick Selector Bar at Bottom */}
      <div className="absolute bottom-3 right-4 z-10 flex items-center gap-1.5 bg-space-900/85 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/60 text-xs">
        <button
          onClick={() => {
            targetCamPos.current.set(0, 28, 55);
            // Deselect
            const dummy = null as unknown as WorldRegion;
            onSelectRegion(dummy);
          }}
          className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-space-800 transition text-[11px] font-mono"
        >
          Reset Cam
        </button>
        {regions.map((reg) => (
          <button
            key={reg.id}
            onClick={() => {
              onSelectRegion(reg);
              if (soundEnabled) {
                sound.playHarmonicChord(reg.resonanceFrequency, [1, 1.25, 1.5]);
              }
            }}
            className={`px-2.5 py-1 rounded-lg transition font-mono text-[11px] ${
              activeRegion?.id === reg.id
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-space-800/80'
            }`}
          >
            {reg.name.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  );
};