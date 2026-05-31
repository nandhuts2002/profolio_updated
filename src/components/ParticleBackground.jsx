import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scene = new THREE.Scene();
    
    // Transparent background to blend with CSS gradient
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0); // fully transparent
    containerRef.current.appendChild(renderer.domElement);

    // --- Particle System Configuration ---
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    
    const positions = new Float32Array(particleCount * 3);
    const targetPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Color Palette: neon cyan (0.0, 0.94, 1.0) and electric blue (0.23, 0.51, 0.96)
    const colorCyan = new THREE.Color(0x00f0ff);
    const colorBlue = new THREE.Color(0x2563eb);

    // --- Shape Definitions (Precalculations) ---
    
    // Shape 1: Humanoid / Cybernetic Face Point Cloud (Computer Vision style)
    const generateFacePoints = (i) => {
      // Synthesize a 3D facial mask mathematically (nose, eyes, brow, chin)
      const u = Math.random() * Math.PI - Math.PI / 2; // latitude -pi/2 to pi/2
      const v = Math.random() * Math.PI * 2; // longitude 0 to 2pi
      
      let x = 6 * Math.sin(v) * Math.cos(u);
      let y = 8 * Math.sin(u);
      let z = 5 * Math.cos(v) * Math.cos(u);
      
      // Model eye hollows
      const eyeHoleLeft = Math.pow(x + 2, 2) + Math.pow(y - 2, 2);
      const eyeHoleRight = Math.pow(x - 2, 2) + Math.pow(y - 2, 2);
      if (eyeHoleLeft < 2.5) {
        z -= (2.5 - eyeHoleLeft) * 1.2;
      }
      if (eyeHoleRight < 2.5) {
        z -= (2.5 - eyeHoleRight) * 1.2;
      }

      // Model nose bridge projection
      if (Math.abs(x) < 1.0 && y > -2 && y < 2.5) {
        z += (1.0 - Math.abs(x)) * 2.2;
      }

      // Model mouth opening
      const mouthHole = Math.pow(x, 2) + Math.pow(y + 2.5, 2);
      if (mouthHole < 1.8) {
        z -= (1.8 - mouthHole) * 0.8;
      }
      
      // Squeeze cheeks
      if (y < 1 && y > -4 && Math.abs(x) > 2) {
        x *= 0.85;
      }

      return { x, y, z: z - 1 };
    };

    // Shape 2: Double Helix Structure (Algorithm Data representation)
    const generateHelixPoints = (i) => {
      const angle = (i / particleCount) * Math.PI * 40; // many rotations
      const strand = i % 2 === 0 ? 1 : -1;
      const radius = 4.5;
      
      const x = Math.cos(angle) * radius * strand;
      const y = (i / particleCount) * 18 - 9; // extend vertically
      const z = Math.sin(angle) * radius * strand;
      
      return { x, y, z };
    };

    // Shape 3: Wave Grid (representing data layers and databases)
    const generateWavePoints = (i) => {
      const columns = Math.sqrt(particleCount);
      const row = Math.floor(i / columns);
      const col = i % columns;
      
      const spacing = 0.65;
      const x = (col - columns / 2) * spacing;
      const z = (row - columns / 2) * spacing;
      
      // Calculate initial ripple height
      const r = Math.sqrt(x*x + z*z);
      const y = Math.sin(r * 0.4) * 2;
      
      return { x, y: y - 2, z };
    };

    // Store shapes in matrices
    const shapes = {
      face: new Float32Array(particleCount * 3),
      helix: new Float32Array(particleCount * 3),
      wave: new Float32Array(particleCount * 3)
    };

    for (let i = 0; i < particleCount; i++) {
      // Shape 1 (Face)
      const pFace = generateFacePoints(i);
      shapes.face[i * 3] = pFace.x;
      shapes.face[i * 3 + 1] = pFace.y;
      shapes.face[i * 3 + 2] = pFace.z;

      // Shape 2 (Helix)
      const pHelix = generateHelixPoints(i);
      shapes.helix[i * 3] = pHelix.x;
      shapes.helix[i * 3 + 1] = pHelix.y;
      shapes.helix[i * 3 + 2] = pHelix.z;

      // Shape 3 (Wave)
      const pWave = generateWavePoints(i);
      shapes.wave[i * 3] = pWave.x;
      shapes.wave[i * 3 + 1] = pWave.y;
      shapes.wave[i * 3 + 2] = pWave.z;

      // Set initial positions (start as Face shape)
      positions[i * 3] = pFace.x;
      positions[i * 3 + 1] = pFace.y;
      positions[i * 3 + 2] = pFace.z;

      // Initial targets
      targetPositions[i * 3] = pFace.x;
      targetPositions[i * 3 + 1] = pFace.y;
      targetPositions[i * 3 + 2] = pFace.z;

      // Color mapping (depth gradient blending)
      const mixRatio = Math.random();
      const finalColor = new THREE.Color().lerpColors(colorCyan, colorBlue, mixRatio);
      colors[i * 3] = finalColor.r;
      colors[i * 3 + 1] = finalColor.g;
      colors[i * 3 + 2] = finalColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom Shader Material for premium halftone circular look
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouseX: { value: 0 },
        uMouseY: { value: 0 }
      },
      vertexShader: `
        uniform float uTime;
        uniform float uMouseX;
        uniform float uMouseY;
        varying vec3 vColor;
        varying float vDepth;
        varying vec3 vPos;
        
        void main() {
          vColor = color;
          
          vec3 pos = position;
          
          // Subtle holographic breathing shimmer
          pos.x += sin(uTime * 0.4 + position.y * 0.2) * 0.08;
          pos.y += cos(uTime * 0.5 + position.x * 0.2) * 0.08;
          pos.z += sin(uTime * 0.3 + position.x * position.y * 0.05) * 0.12;
          
          vPos = pos;
          
          // Hover distortion based on mouse position
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          
          // Calculate distance to projected cursor coords in 3D
          vec2 mouse = vec2(uMouseX, uMouseY) * 12.0;
          float dist = distance(pos.xy, mouse);
          if (dist < 4.0) {
            float strength = (1.0 - dist / 4.0) * 1.5;
            pos.z += strength * sin(uTime * 3.0 + pos.x);
            pos.x += strength * 0.3 * cos(uTime + pos.y);
          }
          
          // Re-project after mouse interaction
          mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          
          // High-end Halftone size scaling: Attenuate with depth, slightly animate sizes
          float baseSize = 34.0;
          gl_PointSize = (baseSize / -mvPosition.z) * (0.8 + 0.25 * sin(uTime + pos.x * 2.0));
          vDepth = mvPosition.z;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vDepth;
        varying vec3 vPos;
        
        void main() {
          // Force dots to render as smooth circles (halftone pattern)
          vec2 coords = gl_PointCoord - vec2(0.5);
          float distSq = dot(coords, coords);
          if (distSq > 0.25) {
            discard;
          }
          
          // Radial glow intensity inside the halftone dot
          float alpha = 1.0 - (distSq * 4.0);
          
          // Color shift based on depth/position to give volumetric feeling
          vec3 shiftedColor = vColor;
          shiftedColor.g += sin(vPos.y * 0.15 + vPos.z * 0.1) * 0.15;
          shiftedColor.r += cos(vPos.x * 0.1) * 0.05;
          
          gl_FragColor = vec4(shiftedColor, alpha * 0.8);
        }
      `
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- Drifting Space Dust Particles ---
    const dustCount = 800;
    const dustGeometry = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSpeeds = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 50; // X
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 50; // Y
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10; // Z
      dustSpeeds[i] = 0.015 + Math.random() * 0.035;
    }

    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMaterial = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.45,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const dustParticles = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustParticles);

    // --- State & Morph Management ---
    let currentShape = 'face';
    let morphTime = 0;
    const morphDuration = 120; // frames
    let isMorphing = false;
    let oldSource = new Float32Array(particleCount * 3);

    const startMorph = (targetShapeName) => {
      if (currentShape === targetShapeName) return;
      oldSource.set(geometry.attributes.position.array);
      currentShape = targetShapeName;
      morphTime = 0;
      isMorphing = true;
    };

    // Scroll listener to morph shape based on screen position
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      const scrollPct = scrollPos / (scrollHeight || 1);

      if (scrollPct < 0.25) {
        startMorph('face');
      } else if (scrollPct >= 0.25 && scrollPct < 0.65) {
        startMorph('helix');
      } else {
        startMorph('wave');
      }
    };
    window.addEventListener('scroll', handleScroll);

    // --- Interaction Details ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    const handleMouseMove = (event) => {
      // Normalize coords between -1 and 1
      mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- Animation Loop ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      
      material.uniforms.uTime.value = time;

      // Smooth mouse interpolation (inertia)
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      
      material.uniforms.uMouseX.value = mouse.x;
      material.uniforms.uMouseY.value = mouse.y;

      // Rotate whole particle cloud slowly for interactive 3D effect
      if (currentShape === 'face') {
        particles.rotation.y = mouse.x * 0.4 + Math.sin(time * 0.1) * 0.15;
        particles.rotation.x = -mouse.y * 0.2;
        particles.rotation.z = Math.sin(time * 0.05) * 0.05;
      } else if (currentShape === 'helix') {
        particles.rotation.y = time * 0.15 + mouse.x * 0.2;
        particles.rotation.x = mouse.y * 0.1;
        particles.rotation.z = 0;
      } else { // wave
        particles.rotation.y = mouse.x * 0.2;
        particles.rotation.x = 0.5 + mouse.y * 0.15; // tilt wave grid towards camera
        particles.rotation.z = 0;
      }

      // Morphing interpolation
      const positionAttr = geometry.attributes.position;
      const posArray = positionAttr.array;
      const targetArray = shapes[currentShape];

      if (isMorphing) {
        morphTime += 1;
        // Cosine interpolation for organic, smooth acceleration/deceleration
        const t = morphTime / morphDuration;
        const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);

        for (let i = 0; i < particleCount * 3; i++) {
          posArray[i] = oldSource[i] + (targetArray[i] - oldSource[i]) * ease;
        }

        if (morphTime >= morphDuration) {
          isMorphing = false;
          posArray.set(targetArray);
        }
        positionAttr.needsUpdate = true;
      } else if (currentShape === 'wave') {
        // Run standard ripple algorithm on wave state
        for (let i = 0; i < particleCount; i++) {
          const columns = Math.sqrt(particleCount);
          const col = i % columns;
          const row = Math.floor(i / columns);
          const spacing = 0.65;
          const x = (col - columns / 2) * spacing;
          const z = (row - columns / 2) * spacing;
          
          const r = Math.sqrt(x*x + z*z);
          // ripple is based on distance and current timestamp
          posArray[i * 3 + 1] = Math.sin(r * 0.45 - time * 2.2) * 1.4 - 2;
        }
        positionAttr.needsUpdate = true;
      }

      // Animate drifting dust particles
      const dustPosAttr = dustGeometry.attributes.position;
      const dustArray = dustPosAttr.array;

      for (let i = 0; i < dustCount; i++) {
        dustArray[i * 3 + 1] -= dustSpeeds[i]; // move Y down
        dustArray[i * 3] += Math.sin(time * 0.05 + i) * 0.003; // slight drift
        
        if (dustArray[i * 3 + 1] < -25) {
          dustArray[i * 3 + 1] = 25;
          dustArray[i * 3] = (Math.random() - 0.5) * 50;
        }
      }
      dustPosAttr.needsUpdate = true;
      dustParticles.rotation.y = time * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // --- Window Resize Handling ---
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- Cleanup ---
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 w-full h-full pointer-events-none -z-20 bg-cyber-bg overflow-hidden"
    />
  );
}
