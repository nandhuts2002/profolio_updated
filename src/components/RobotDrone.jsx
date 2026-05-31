import React, { useState, useEffect } from 'react';

export default function RobotDrone() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Find center of the screen
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      
      // Distance from center (-1 to 1)
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      
      setMousePos({ x: dx * 15, y: dy * 15 });
      setTilt({ x: -dy * 20, y: dx * 20 }); // tilt angles
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center pointer-events-none select-none z-25 transition-transform duration-500 ease-out"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${Math.sin(Date.now() / 1200) * 8}px)`,
      }}
    >
      {/* Outer Rotating HUD Rings (Telemetry detail) */}
      <div className="absolute inset-0 border border-cyber-accent/15 rounded-full animate-[spin_12s_linear_infinite]" />
      <div className="absolute inset-4 border border-dashed border-zinc-800 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
      
      {/* Tech Target Crosshairs */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cyber-accent/5" />
      <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cyber-accent/5" />

      {/* Sweeping Laser Scanner Beam (Computer Vision motif) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 w-32 h-40 origin-top opacity-30 blur-[2px] transition-all duration-300 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,240,255,0.4) 0%, rgba(0,240,255,0.02) 100%)',
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          transform: `translateX(-50%) rotate(${mousePos.x * 0.8}deg)`,
        }}
      />

      {/* Floating Side Antennas / Thrusters (Out-of-phase oscillation) */}
      {/* Left Winglet */}
      <div 
        className="absolute left-[-20px] w-6 h-20 bg-gradient-to-b from-zinc-900 to-black border border-zinc-800 rounded-l-full shadow-lg transition-transform duration-300"
        style={{
          transform: `translateY(${Math.cos(Date.now() / 1000) * 6}px)`,
        }}
      >
        <div className="absolute top-4 right-1 w-1.5 h-1.5 rounded-full bg-cyber-accent/30" />
        <div className="absolute bottom-4 right-1 w-1.5 h-1.5 rounded-full bg-cyber-accent/30" />
      </div>

      {/* Right Winglet */}
      <div 
        className="absolute right-[-20px] w-6 h-20 bg-gradient-to-b from-zinc-900 to-black border border-zinc-800 rounded-r-full shadow-lg transition-transform duration-300"
        style={{
          transform: `translateY(${Math.sin(Date.now() / 1000) * 6}px)`,
        }}
      >
        <div className="absolute top-4 left-1.5 w-1.5 h-1.5 rounded-full bg-cyber-accent/30" />
        <div className="absolute bottom-4 left-1.5 w-1.5 h-1.5 rounded-full bg-cyber-accent/30" />
      </div>

      {/* Main Core Sphere */}
      <div className="relative w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-black via-zinc-950 to-zinc-800 border-2 border-zinc-800/80 shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.95),_inset_10px_10px_20px_rgba(255,255,255,0.1),_0_15px_30px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden">
        
        {/* Subtle grid lines inside chassis */}
        <div className="absolute inset-0 bg-grid-bg opacity-15 pointer-events-none" />

        {/* Glossy Reflection Highlight */}
        <div className="absolute top-[8%] left-[8%] w-[45%] h-[45%] bg-white/10 rounded-full blur-[3px]" />

        {/* Tracking Lens Assembly */}
        <div 
          className="relative w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
          }}
        >
          {/* Inner glass aperture */}
          <div className="w-14 h-14 rounded-full bg-black border border-zinc-900 relative overflow-hidden flex items-center justify-center">
            {/* Deep lens reflections */}
            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-cyan-950/40 to-blue-900/10" />
            
            {/* Holographic Crosshair Overlay */}
            <div className="absolute inset-2 border border-cyber-accent/20 rounded-full" />
            <div className="absolute inset-4 border border-cyber-accent/10 rounded-full" />

            {/* Glowing Laser Core Eye */}
            <div 
              className="w-4 h-4 rounded-full bg-cyber-accent shadow-[0_0_15px_#00f0ff,_0_0_5px_#ffffff] transition-transform duration-200"
              style={{
                transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`,
              }}
            />
          </div>
        </div>

        {/* Small Telemetry Text inside core */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[6px] text-cyber-accent/40 tracking-wider">
          CV_SENTINEL_v1.0
        </div>
      </div>

      {/* Tiny blinking green/cyan LED on top */}
      <div className="absolute top-[10%] w-2 h-2 rounded-full bg-cyber-accent border border-white/50 animate-ping" />
      <div className="absolute top-[10%] w-2 h-2 rounded-full bg-cyber-accent border border-white/50" />
    </div>
  );
}
