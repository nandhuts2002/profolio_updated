import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, RefreshCw, Cpu, Activity, ShieldAlert, Award } from 'lucide-react';

export default function MLPlayground() {
  const [activeTab, setActiveTab] = useState('posture');
  
  // Posture Simulator State
  const [workout, setWorkout] = useState('squat');
  const [formAngle, setFormAngle] = useState(120); // Joint angle in degrees
  const [postureAnalysis, setPostureAnalysis] = useState({
    status: 'EXCELLENT',
    score: 95,
    suggestion: 'Form is perfect. Keep back straight and core tight.',
    jointColor: '#00f0ff'
  });
  const [isCapturing, setIsCapturing] = useState(true);
  
  // Fall Simulator State
  const [isSimulatingFall, setIsSimulatingFall] = useState(false);
  const [sensorStatus, setSensorStatus] = useState('NORMAL');
  const [sensorLog, setSensorLog] = useState([]);
  
  const skeletonCanvasRef = useRef(null);
  const sensorCanvasRef = useRef(null);
  const chartAnimationFrameRef = useRef(null);
  const logContainerRef = useRef(null);

  // --- POSTURE SIMULATOR: Canvas Skeleton Drawing ---
  useEffect(() => {
    if (activeTab !== 'posture' || !skeletonCanvasRef.current) return;
    const canvas = skeletonCanvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const drawSkeleton = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid lines (tech decoration)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }

      if (!isCapturing) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '10px monospace';
        ctx.fillText('CAMERA FEED ACTIVE: PAUSED', 10, 20);
        return;
      }

      // Convert slider formAngle to radians for geometry calculations
      const rad = (formAngle * Math.PI) / 180;
      
      // Coordinates
      const head = { x: 150, y: 55 };
      const neck = { x: 150, y: 80 };
      const lShoulder = { x: 110, y: 90 };
      const rShoulder = { x: 190, y: 90 };
      const hip = { x: 150, y: 150 };
      
      // Calculate knee joint based on hip position and joint angle slider
      const thighLength = 55;
      const shinLength = 55;
      
      // Hip to knee (moves outward/downward)
      const kneeY = hip.y + thighLength * Math.cos(rad / 2);
      const kneeX = hip.x - thighLength * Math.sin(rad / 2);
      
      // Knee to ankle
      const ankleY = kneeY + shinLength * Math.cos(rad / 2);
      const ankleX = kneeX + shinLength * Math.sin(rad / 3);

      // Draw Keypoints
      const accentColor = postureAnalysis.jointColor;
      
      // Helper function to draw joint dot
      const drawJoint = (p, size = 5) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, 2 * Math.PI);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      };

      // Helper function to draw bone
      const drawBone = (p1, p2) => {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      };

      // Draw Spine/Shoulders
      drawBone(head, neck);
      drawBone(neck, lShoulder);
      drawBone(neck, rShoulder);
      drawBone(neck, hip);
      
      // Draw Squat specific legs
      drawBone(hip, { x: kneeX, y: kneeY });
      drawBone({ x: kneeX, y: kneeY }, { x: ankleX, y: ankleY });
      
      // Mirror leg for balance
      const mirrorKneeX = hip.x + thighLength * Math.sin(rad / 2);
      const mirrorAnkleX = hip.x - thighLength * Math.sin(rad / 3);
      drawBone(hip, { x: mirrorKneeX, y: kneeY });
      drawBone({ x: mirrorKneeX, y: kneeY }, { x: mirrorAnkleX, y: ankleY });

      // Draw joint dots
      drawJoint(head, 8);
      drawJoint(neck, 4);
      drawJoint(lShoulder, 4);
      drawJoint(rShoulder, 4);
      drawJoint(hip, 5);
      drawJoint({ x: kneeX, y: kneeY }, 6); // primary tracked knee
      drawJoint({ x: mirrorKneeX, y: kneeY }, 4);
      drawJoint({ x: ankleX, y: ankleY }, 4);
      drawJoint({ x: mirrorAnkleX, y: ankleY }, 4);

      // Label Joint Angle in real-time
      ctx.fillStyle = accentColor;
      ctx.font = '10px monospace';
      ctx.fillText(`KNEE_ANGLE: ${Math.round(formAngle)}°`, kneeX - 70, kneeY - 10);
      
      // Draw angular arc overlay
      ctx.beginPath();
      ctx.arc(kneeX, kneeY, 15, -Math.PI / 2, rad / 2);
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Camera Box overlay
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
      
      // Scanning horizontal line effect
      const scanY = (Date.now() / 8) % canvas.height;
      ctx.fillStyle = 'rgba(0, 240, 255, 0.05)';
      ctx.fillRect(0, scanY, canvas.width, 2);

      animationId = requestAnimationFrame(drawSkeleton);
    };

    drawSkeleton();
    return () => cancelAnimationFrame(animationId);
  }, [activeTab, formAngle, postureAnalysis, isCapturing]);

  // Query Backend for Posture Analysis
  const analyzePostureOnBackend = async (angleVal) => {
    try {
      const response = await fetch('/_/backend/analyze-posture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exercise: workout, angle: parseFloat(angleVal) })
      });
      if (response.ok) {
        const data = await response.json();
        setPostureAnalysis({
          status: data.status,
          score: data.score,
          suggestion: data.suggestion,
          jointColor: data.status === 'EXCELLENT' ? '#10b981' : data.status === 'WARNING' ? '#f59e0b' : '#ef4444'
        });
      }
    } catch (e) {
      // Fallback local calculations if backend is not started yet
      const score = Math.round(100 - Math.abs(angleVal - 90) * 0.8);
      const isExcellent = angleVal >= 85 && angleVal <= 105;
      const isCritical = angleVal < 65 || angleVal > 145;
      setPostureAnalysis({
        status: isExcellent ? 'EXCELLENT' : isCritical ? 'CRITICAL' : 'WARNING',
        score: Math.max(0, Math.min(100, score)),
        suggestion: isExcellent ? 'Form is perfect. Keep back straight and core tight.' : isCritical ? 'ALERT: Knee angle dangerous! Avoid collapsing depth.' : 'Warning: Adjust torso angle to match hip load.',
        jointColor: isExcellent ? '#10b981' : isCritical ? '#ef4444' : '#f59e0b'
      });
    }
  };

  const handleAngleChange = (e) => {
    const val = e.target.value;
    setFormAngle(val);
    analyzePostureOnBackend(val);
  };

  // --- FALL SIMULATOR: Canvas Chart Loop ---
  useEffect(() => {
    if (activeTab !== 'fall' || !sensorCanvasRef.current) return;
    const canvas = sensorCanvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Historical points container
    let points = Array.from({ length: 80 }, (_, i) => 1.0); // starts resting at 1.0G (gravity)
    let index = 0;

    const renderChart = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(255,255,255,0.02)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 25) {
        ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
      }

      // Add a random noise or fall spike
      let nextVal = 1.0 + (Math.random() - 0.5) * 0.12; // normal baseline noise
      
      if (isSimulatingFall) {
        // Generate spike curve
        const fallStep = index % 25;
        if (fallStep < 5) {
          // Free fall phase (g goes to near 0)
          nextVal = 0.1 + Math.random() * 0.1;
        } else if (fallStep >= 5 && fallStep < 10) {
          // Impact phase (g spikes up to 4.5G)
          nextVal = 3.8 + Math.random() * 0.8;
        } else if (fallStep >= 10 && fallStep < 20) {
          // Inertia / horizontal layout
          nextVal = 0.5 + Math.random() * 0.2;
        } else {
          // end simulation
          setIsSimulatingFall(false);
        }
      }

      points.push(nextVal);
      if (points.length > 100) points.shift();

      // Draw line graph
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = sensorStatus === 'FALL_DETECTED' ? '#ef4444' : '#00f0ff';
      
      const step = canvas.width / 99;
      points.forEach((val, idx) => {
        // Map G unit (0G to 5G) to canvas height (bottom to top)
        const y = canvas.height - (val / 5.0) * canvas.height;
        const x = idx * step;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Trigger text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '9px monospace';
      ctx.fillText('LIVE STREAM: ACCELEROMETER_Z (units: G)', 10, 15);

      index++;
      chartAnimationFrameRef.current = requestAnimationFrame(renderChart);
    };

    renderChart();
    return () => cancelAnimationFrame(chartAnimationFrameRef.current);
  }, [activeTab, isSimulatingFall, sensorStatus]);

  // Query Backend for Fall Detection
  const triggerFallEvent = async () => {
    setIsSimulatingFall(true);
    setSensorStatus('SIMULATING');
    
    // Simulate raw vectors to post
    const accel = 4.2;
    const angle = 82;

    try {
      const response = await fetch('/_/backend/detect-fall', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ acceleration: accel, angle: angle })
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.alert) {
          setSensorStatus('FALL_DETECTED');
          addLog(`[SYSTEM ALERT] Fall Detected: Accel: ${accel}G, Tilt: ${angle}°`);
          addLog(`[BACKEND LOG] Threat: ${data.threat_level.toUpperCase()}. Notification Dispatched.`);
        }
      }
    } catch (e) {
      // Fallback
      setTimeout(() => {
        setSensorStatus('FALL_DETECTED');
        addLog(`[SYSTEM ALERT] Fall Detected: Accel: 4.2G, Tilt: 82°`);
        addLog(`[LOCAL LOG] Threat: HIGH. Dispatched backup local warning.`);
      }, 500);
    }
  };

  const addLog = (text) => {
    const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
    setSensorLog(prev => [...prev, `[${timestamp}] ${text}`]);
  };

  // Scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [sensorLog]);

  return (
    <section id="playground" className="relative py-28 px-6 md:px-12 flex flex-col justify-center bg-[#020202]">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Title & Description */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs text-cyber-accent uppercase tracking-widest">// Interactive Lab</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">ML Playground</h2>
          </div>
          <p className="text-sm text-cyber-textMuted max-w-md font-light leading-relaxed">
            Test Nandhu's computer vision and posture analysis algorithms using live simulations communicating with the Flask server.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-zinc-900 font-mono text-xs">
          <button 
            onClick={() => setActiveTab('posture')}
            className={`px-6 py-3 border-b-2 transition-all duration-300 ${
              activeTab === 'posture' 
                ? 'border-cyber-accent text-cyber-accent font-bold glow-text' 
                : 'border-transparent text-cyber-textMuted hover:text-white'
            }`}
          >
            01 / POSTURE CORRECTOR (FITHUB)
          </button>
          <button 
            onClick={() => setActiveTab('fall')}
            className={`px-6 py-3 border-b-2 transition-all duration-300 ${
              activeTab === 'fall' 
                ? 'border-cyber-accent text-cyber-accent font-bold glow-text' 
                : 'border-transparent text-cyber-textMuted hover:text-white'
            }`}
          >
            02 / ELDER FALL DETECTOR (IoT)
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Visualizer Panel */}
          <div className="lg:col-span-7 glass-panel p-6 rounded-2xl border border-cyber-border flex flex-col justify-between space-y-6">
            
            {/* Visualizer Header */}
            <div className="flex justify-between items-center font-mono text-[10px] text-cyber-textMuted border-b border-zinc-900 pb-3">
              <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-cyber-accent" /> CAMERA_INPUT_STREAM</span>
              <span>RESOLVED: 300x240 @ 30FPS</span>
            </div>

            {/* Canvas Container */}
            <div className="relative flex items-center justify-center bg-black/90 border border-zinc-900 rounded-xl overflow-hidden aspect-[4/3] max-w-lg mx-auto w-full">
              {activeTab === 'posture' ? (
                <>
                  <canvas ref={skeletonCanvasRef} width={300} height={240} className="w-full h-full object-contain" />
                  {/* Neon HUD Overlay */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded border border-cyber-accent/20 bg-cyber-card/80 font-mono text-[8px] text-cyber-accent uppercase tracking-widest animate-pulse">
                    MoveNet Live
                  </div>
                </>
              ) : (
                <>
                  <canvas ref={sensorCanvasRef} width={400} height={300} className="w-full h-full object-stretch p-4" />
                  <div className={`absolute top-3 right-3 px-2 py-0.5 rounded border font-mono text-[8px] uppercase tracking-widest ${
                    sensorStatus === 'FALL_DETECTED' 
                      ? 'border-red-500 bg-red-950/80 text-red-400 animate-bounce' 
                      : 'border-cyber-accent/20 bg-cyber-card/80 text-cyber-accent'
                  }`}>
                    {sensorStatus}
                  </div>
                </>
              )}
            </div>

            {/* Interactive Controller Slider/Buttons */}
            <div className="border-t border-zinc-900 pt-4 space-y-4">
              {activeTab === 'posture' ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-center font-mono text-xs">
                    <span className="text-slate-300">Simulate Squat Depth (Joint Knee Angle):</span>
                    <span className="text-cyber-accent font-semibold">{formAngle}°</span>
                  </div>
                  <input 
                    type="range" 
                    min={50} 
                    max={160} 
                    value={formAngle} 
                    onChange={handleAngleChange}
                    className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-cyber-textMuted">
                    <span>50° (Deep Squat)</span>
                    <span>90° (Parallel Form)</span>
                    <span>160° (Standing)</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={triggerFallEvent}
                    disabled={isSimulatingFall || sensorStatus === 'SIMULATING'}
                    className="px-6 py-2.5 rounded bg-red-950 border border-red-500 text-red-400 text-xs font-mono tracking-widest uppercase hover:bg-red-900 disabled:opacity-50 transition-colors"
                  >
                    Trigger Fall Event
                  </button>
                  <button 
                    onClick={() => {
                      setSensorStatus('NORMAL');
                      setSensorLog([]);
                      setIsSimulatingFall(false);
                    }}
                    className="px-6 py-2.5 rounded bg-zinc-900 border border-zinc-800 text-slate-300 text-xs font-mono tracking-widest uppercase hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Side Info & Terminal Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Upper Diagnostic Card */}
            <div className="glass-panel p-6 rounded-2xl border border-cyber-border space-y-4">
              <h3 className="text-sm font-mono text-cyber-accent uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Classifier Output
              </h3>
              
              {activeTab === 'posture' ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-cyber-textMuted font-light">Classification Status:</span>
                    <span 
                      className="font-mono text-xs px-2 py-0.5 rounded font-bold"
                      style={{ 
                        color: postureAnalysis.jointColor, 
                        backgroundColor: `${postureAnalysis.jointColor}15`,
                        border: `1px solid ${postureAnalysis.jointColor}30`
                      }}
                    >
                      {postureAnalysis.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-cyber-textMuted font-light">Posture Score:</span>
                    <span 
                      className="font-mono text-base font-bold"
                      style={{ color: postureAnalysis.jointColor }}
                    >
                      {postureAnalysis.score}%
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-cyber-textMuted uppercase tracking-wider block">Coaching Instruction</span>
                    <p className="text-xs text-slate-200 font-light leading-relaxed bg-zinc-950 p-3 rounded-lg border border-zinc-900">
                      {postureAnalysis.suggestion}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-cyber-textMuted font-light">Sensor Stream State:</span>
                    <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold border ${
                      sensorStatus === 'FALL_DETECTED' 
                        ? 'text-red-400 bg-red-950/40 border-red-500/30' 
                        : 'text-cyber-accent bg-cyber-darkAccent border-cyber-accent/30'
                    }`}>
                      {sensorStatus}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-cyber-textMuted uppercase tracking-wider block">Fall Threat Matrix</span>
                    <div className="text-xs text-slate-200 bg-zinc-950 p-3 rounded-lg border border-zinc-900 grid grid-cols-2 gap-2">
                      <div><span className="text-cyber-textMuted">Free-fall G:</span> 0.1G</div>
                      <div><span className="text-cyber-textMuted">Impact Max:</span> 4.5G</div>
                      <div><span className="text-cyber-textMuted">Z-Angle Shift:</span> 82°</div>
                      <div><span className="text-cyber-textMuted">Method:</span> Sensor Fusion</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Lower Diagnostics Log Terminal */}
            <div className="glass-panel p-6 rounded-2xl border border-cyber-border flex-1 flex flex-col justify-between min-h-[220px]">
              <div className="space-y-3 flex-1 flex flex-col">
                <span className="text-xs font-mono text-cyber-accent uppercase tracking-wider block border-b border-zinc-900 pb-2">
                  // SIMULATOR_TERMINAL_LOG
                </span>
                
                {/* Console Log Area */}
                <div 
                  ref={logContainerRef}
                  className="flex-1 overflow-y-auto font-mono text-[10px] text-zinc-400 space-y-2 bg-black/40 p-3 rounded-lg border border-zinc-900 max-h-[160px]"
                >
                  {activeTab === 'posture' ? (
                    <>
                      <div>[SYSTEM] Initializing MoveNet pose estimation model...</div>
                      <div>[SYSTEM] Keypoint mappings resolved successfully.</div>
                      <div>[SYSTEM] Listening on local socket...</div>
                      <div>[LOG] Exercise selected: {workout.toUpperCase()}</div>
                      <div>[LOG] Current knee angle read: {formAngle}°</div>
                      <div>[API_RES] Score: {postureAnalysis.score}% | Classification: {postureAnalysis.status}</div>
                    </>
                  ) : (
                    <>
                      <div>[SYSTEM] Accel sensors calibrated at Z: 1.02G</div>
                      <div>[SYSTEM] Fall recognition buffer active...</div>
                      {sensorLog.map((log, lIdx) => (
                        <div key={lIdx} className={log.includes('ALERT') ? 'text-red-400' : 'text-emerald-400'}>
                          {log}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
