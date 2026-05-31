import React, { useEffect, useRef, useState } from 'react';

const HeroCanvas = () => {
  const canvasRef = useRef(null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let t = 0; 

    const mouse = { x: window.innerWidth/2, y: window.innerHeight/2, targetX: window.innerWidth/2, targetY: window.innerHeight/2 };
    
    const squares = Array.from({ length: 40 }).map(() => ({
      x: Math.random(),
      y: Math.random(),
      size: 4 + Math.random() * 12,
      vx: (Math.random() - 0.5) * 0.002,
      vy: (Math.random() - 0.5) * 0.002,
      color: Math.random() > 0.5 ? 'rgba(40,120,220,' : 'rgba(180,220,255,',
      opacity: 0.1 + Math.random() * 0.5,
    }));

    let width, height, isMobile;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      isMobile = width < 768;
    };
    window.addEventListener('resize', resize);
    resize();

    const onMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove);

    const getFoxFaceAlpha = (x, y, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * (isMobile ? 0.35 : 0.22);
      
      const dx = Math.abs(x - cx);
      const dy = y - cy;
      
      const ryShape = dy < 0 ? R * 0.85 : R * 1.05;
      const rxShape = R;
      const ellipseDist = (dx * dx) / (rxShape * rxShape) + (dy * dy) / (ryShape * ryShape);
      
      const earApexX = R * 0.7;
      const earApexY = -R * 1.35;
      const earBaseInner = R * 0.25;
      const earBaseOuter = R * 0.95;
      
      let inside = false;
      let isBlue = false;
      
      if (ellipseDist <= 1) {
        inside = true;
      }
      
      if (dy < 0 && dx > earBaseInner && dx < earBaseOuter) {
        const slopeOuter = (earApexY - 0) / (earApexX - earBaseOuter);
        const yOuter = slopeOuter * (dx - earBaseOuter);
        
        const slopeInner = (earApexY - (-R*0.4)) / (earApexX - earBaseInner);
        const yInner = -R*0.4 + slopeInner * (dx - earBaseInner);
        
        if (dy > earApexY && dy < yOuter && dy < yInner) {
          inside = true;
        }
      }

      if (inside) {
        // Eye patches (blue)
        const eyeCx = R * 0.45;
        const eyeCy = R * 0.1;
        const ex = dx - eyeCx;
        const ey = dy - eyeCy;
        const eyeDist = (ex * ex)/(R*0.3 * R*0.3) + (ey * ey)/(R*0.35 * R*0.35);
        if (eyeDist <= 1) {
          isBlue = true;
        }
      }
      
      return { inside, isBlue };
    };

    const lats = 22;
    const lons = 28;
    const vertices = [];
    for (let i = 0; i <= lats; i++) {
      const lat = Math.PI * (-0.5 + i / lats);
      const sinLat = Math.sin(lat);
      const cosLat = Math.cos(lat);
      for (let j = 0; j <= lons; j++) {
        const lon = 2 * Math.PI * (j / lons);
        const sinLon = Math.sin(lon);
        const cosLon = Math.cos(lon);
        vertices.push({
          x: cosLat * cosLon,
          y: sinLat,
          z: cosLat * sinLon,
        });
      }
    }
    const faces = [];
    for (let i = 0; i < lats; i++) {
      for (let j = 0; j < lons; j++) {
        const p1 = i * (lons + 1) + j;
        const p2 = p1 + 1;
        const p3 = (i + 1) * (lons + 1) + j;
        const p4 = p3 + 1;
        faces.push([p1, p2, p3]);
        faces.push([p2, p4, p3]);
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 1;
      
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const loopDuration = 720; 
      const beamProgress = (t % loopDuration) / loopDuration;
      const beamY = -height * 0.05 + beamProgress * (height * 1.15);

      const gridSize = isMobile ? 12 : 8;
      
      for (let y = 0; y < height; y += gridSize) {
        if (y > beamY + height * 0.02) continue; 
        
        for (let x = 0; x < width; x += gridSize) {
          const info = getFoxFaceAlpha(x, y, width, height);
          if (info.inside) {
            let fadeOut = 1;
            if (y > beamY - height * 0.02) {
              fadeOut = Math.max(0, (beamY - y) / (height * 0.02));
            }
            if (fadeOut <= 0) continue;

            const col = x / gridSize;
            const row = y / gridSize;
            const baseRadius = gridSize * 0.35;
            
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            let mouseInflate = 0;
            if (dist < 150) {
              mouseInflate = (1 - dist / 150) * 0.55;
            }
            
            const sineAnim = (1 + Math.sin(t*0.05 + col*0.28 + row*0.22) * 0.12);
            const radius = baseRadius * sineAnim * (1 + mouseInflate) * fadeOut;

            ctx.beginPath();
            ctx.arc(x, y, Math.max(0, radius), 0, Math.PI * 2);
            if (info.isBlue) {
              ctx.fillStyle = `rgba(74, 184, 240, ${fadeOut})`;
            } else {
              ctx.fillStyle = `rgba(255, 255, 255, ${fadeOut})`;
            }
            ctx.fill();
          }
        }
      }

      squares.forEach(sq => {
        sq.x += sq.vx;
        sq.y += sq.vy;
        if (sq.x < 0) sq.x += 1;
        if (sq.x > 1) sq.x -= 1;
        if (sq.y < 0) sq.y += 1;
        if (sq.y > 1) sq.y -= 1;

        const px = sq.x * width;
        const py = sq.y * height;
        
        const info = getFoxFaceAlpha(px, py, width, height);
        if (!info.inside) {
          ctx.fillStyle = sq.color + sq.opacity + ')';
          ctx.fillRect(px, py, sq.size, sq.size);
        }
      });

      const gradBelow = ctx.createLinearGradient(0, beamY, 0, beamY + height * 0.25);
      gradBelow.addColorStop(0, 'rgba(20, 80, 180, 0.18)');
      gradBelow.addColorStop(1, 'rgba(20, 80, 180, 0)');
      ctx.fillStyle = gradBelow;
      ctx.fillRect(0, beamY, width, height * 0.25);

      const beamGrad = ctx.createLinearGradient(0, 0, width, 0);
      beamGrad.addColorStop(0, 'rgba(255,255,255,0)');
      beamGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
      beamGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, beamY - 2, width, 4);

      const cx = width / 2;
      const glowGrad = ctx.createRadialGradient(cx, beamY, 0, cx, beamY, width * 0.38);
      glowGrad.addColorStop(0, 'rgba(120, 200, 255, 0.18)');
      glowGrad.addColorStop(1, 'rgba(120, 200, 255, 0)');
      ctx.fillStyle = glowGrad;
      ctx.save();
      ctx.translate(0, beamY);
      ctx.scale(1, 0.2);
      ctx.fillRect(0, -width * 0.38, width, width * 0.76);
      ctx.restore();

      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fillRect(0, beamY - 8, width, 1);
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(0, beamY + 8, width, 1);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(0, beamY + 16, width, 1);

      const rotY = (mouse.x - width/2) * 0.001 + t * 0.008;
      const rotX = (mouse.y - height/2) * 0.001 + Math.sin(t * 0.05) * 0.04;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const cxWire = width * 0.5;
      const cyWire = height * 0.53;
      const rxWire = isMobile ? width * 0.35 : width * 0.26;
      const ryWire = isMobile ? height * 0.25 : height * 0.30;
      
      const projected = vertices.map(v => {
        let x1 = v.x * cosY - v.z * sinY;
        let z1 = v.z * cosY + v.x * sinY;
        let y1 = v.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + v.y * sinX;
        
        return {
          x: cxWire + x1 * rxWire,
          y: cyWire + y1 * ryWire,
          z: z2,
        };
      });

      ctx.lineWidth = 0.5;
      
      faces.forEach(face => {
        const v1 = projected[face[0]];
        const v2 = projected[face[1]];
        const v3 = projected[face[2]];
        
        const avgY = (v1.y + v2.y + v3.y) / 3;
        
        if (avgY > beamY - height * 0.04) {
          let fadeIn = 1;
          if (avgY < beamY) {
            fadeIn = (avgY - (beamY - height * 0.04)) / (height * 0.04);
          }
          
          const avgZ = (v1.z + v2.z + v3.z) / 3;
          const depthAlpha = 0.15 + 0.55 * (avgZ + 0.5);
          
          ctx.strokeStyle = `rgba(160, 200, 255, ${Math.max(0, depthAlpha * fadeIn)})`;
          ctx.beginPath();
          ctx.moveTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.lineTo(v3.x, v3.y);
          ctx.closePath();
          ctx.stroke();

          ctx.fillStyle = `rgba(200, 230, 255, ${Math.max(0, depthAlpha * 0.8 * fadeIn)})`;
          ctx.beginPath();
          ctx.arc(v1.x, v1.y, 0.8, 0, Math.PI*2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const timeStr = time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second:'2-digit' });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      
      <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 font-mono text-[11px] text-white/55 tracking-wider leading-relaxed">
        <div>{timeStr} KERALA</div>
        <div>CLEAR, 0%</div>
      </div>
      
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 font-mono text-[11px] text-white/55 text-right tracking-wider leading-relaxed">
        <div>NANDHU T S</div>
        <div>FULL STACK DEV</div>
      </div>
    </div>
  );
};

export default HeroCanvas;
