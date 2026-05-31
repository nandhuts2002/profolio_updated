import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldAlert, Cpu } from 'lucide-react';
import RobotDrone from './RobotDrone';

export default function Hero({ onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-6 md:px-12 py-24 select-none"
    >
      {/* Background grid texture */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-cyber-darkAccent rounded-full blur-[120px] pointer-events-none" />

      {/* Interactive Robot Drone (Desktop/Tablet absolute view) */}
      <div className="hidden md:block absolute top-[20%] md:top-[25%] right-[2%] md:right-[8%] z-20">
        <RobotDrone />
      </div>

      {/* Decorative Ring Orbit (Desktop/Tablet only, hidden on mobile) */}
      <div className="hidden md:flex absolute top-[35%] left-[2%] md:left-[8%] w-28 h-28 md:w-40 md:h-40 pointer-events-none float-slow-reverse z-0 opacity-20 items-center justify-center">
        {/* Render interactive 3D style double orbital loops */}
        <div className="w-full h-full border border-cyber-accent/20 rounded-full animate-[spin_10s_linear_infinite] relative">
          <div className="absolute inset-2 border-2 border-cyber-accent/10 border-t-cyber-accent/60 rounded-full animate-[spin_6s_linear_infinite_reverse]" />
          <div className="absolute inset-6 border border-zinc-800 rounded-full flex items-center justify-center">
            {/* Core glowing sphere */}
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-zinc-900 shadow-[0_0_15px_rgba(0,240,255,0.2)] border border-cyber-accent/30" />
          </div>
        </div>
      </div>

      {/* Top Tagline Spacer (Aligns with layout) */}
      <div className="w-full flex justify-between items-start font-mono text-[10px] text-cyber-textMuted tracking-wider mt-12">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-accent animate-ping" />
          <span>STATUS: OPEN FOR NEW OPPORTUNITIES</span>
        </div>
        <div className="hidden sm:block text-right">
          <span>PORTFOLIO v2.6.0 (REACT + FLASK)</span>
        </div>
      </div>

      {/* Center content - Minimalist introduction */}
      <div className="my-auto max-w-3xl z-10">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-border bg-cyber-card text-[10px] font-mono tracking-widest text-cyber-accent uppercase">
            <Cpu className="w-3.5 h-3.5" /> Full Stack & Intelligence
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-tight text-slate-100">
            Designing and engineering <span className="font-medium text-cyber-accent glow-text">interactive web systems</span> and secure full-stack applications.
          </h2>
          
          <p className="text-sm md:text-base text-cyber-textMuted font-light max-w-xl">
            MCA Graduate specializing in bridging complex backend systems with highly-interactive frontends and lightweight computer vision inference.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap gap-4 z-20 relative">
            <button 
              onClick={onOpenResume}
              className="px-6 py-2.5 rounded-xl bg-cyber-accent/15 border border-cyber-accent text-cyber-accent font-mono text-xs tracking-widest uppercase hover:bg-cyber-accent hover:text-black hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 cursor-pointer"
            >
              Decrypt Resume Journal
            </button>
            <button 
              onClick={() => scrollTo('projects')}
              className="px-6 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-slate-300 font-mono text-xs tracking-widest uppercase hover:bg-zinc-800 transition-all duration-200 cursor-pointer"
            >
              View Projects
            </button>
          </div>

          {/* Mobile-only centered Robot Drone (Relative layout, centers between text and footer) */}
          <div className="block md:hidden py-4 flex justify-center w-full">
            <div className="scale-75 origin-center">
              <RobotDrone />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Layout: Title and Details */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
        
        {/* Name and Tagline */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-y-2 text-left"
        >
          <p className="font-mono text-xs text-cyber-accent tracking-widest uppercase glow-text-blue">
            / Full Stack Developer — ML & CV Enthusiast
          </p>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter uppercase leading-[0.8] text-white">
            Nandhu T S
          </h1>
        </motion.div>

        {/* Scroll down & Stats */}
        <div className="flex justify-between items-end md:gap-16">
          {/* Scroll */}
          <button 
            onClick={() => scrollTo('projects')}
            className="flex flex-col items-center gap-3 font-mono text-[9px] text-cyber-textMuted hover:text-cyber-accent transition-colors focus:outline-none"
          >
            <span>SCROLL</span>
            <div className="w-[1px] h-10 bg-gradient-to-b from-cyber-accent to-transparent animate-bounce" />
          </button>

          {/* Date since */}
          <div className="font-mono text-[10px] text-cyber-textMuted text-right">
            <div>2020</div>
            <div className="text-cyber-accent font-semibold glow-text">SINCE</div>
          </div>
        </div>

      </div>
    </section>
  );
}
