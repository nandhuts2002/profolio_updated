import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import MLPlayground from './components/MLPlayground';
import Contact from './components/Contact';
import ResumeDiary from './components/ResumeDiary';

function App() {
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [isDiaryOpen, setIsDiaryOpen] = useState(false);

  useEffect(() => {
    const updateMouse = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, []);

  return (
    <div className="relative min-h-screen bg-cyber-bg text-cyber-text select-none overflow-x-hidden">
      
      {/* 3D Halftone Particle WebGL Canvas */}
      <ParticleBackground />

      {/* 3D Interactive Resume Diary Modal */}
      <ResumeDiary isOpen={isDiaryOpen} onClose={() => setIsDiaryOpen(false)} />

      {/* Interactive Cursor Spotlight Glow */}
      <div 
        className="fixed pointer-events-none z-30 w-32 h-32 rounded-full bg-cyber-accent/15 blur-[60px] transition-all duration-300 ease-out hidden md:block"
        style={{
          left: `${mousePos.x - 64}px`,
          top: `${mousePos.y - 64}px`,
        }}
      />

      {/* Floating Spy Navigation Menu */}
      <Navbar />

      {/* Structured Sections */}
      <main className="relative z-10">
        
        {/* Landing/Identity Page */}
        <Hero onOpenResume={() => setIsDiaryOpen(true)} />
        
        {/* Core Project Cards */}
        <Projects />

        {/* Timeline & Professional Profile */}
        <About onOpenResume={() => setIsDiaryOpen(true)} />

        {/* Technical Competency Matrix */}
        <Skills />

        {/* Interactive ML Posture & Fall Simulators */}
        <MLPlayground />

        {/* Handshake Submission Form */}
        <Contact />

      </main>

      {/* Technical Dashboard Footer */}
      <footer className="relative z-10 border-t border-zinc-900 bg-black/60 py-8 px-6 text-center font-mono text-[10px] text-cyber-textMuted select-none">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            &copy; {new Date().getFullYear()} NANDHU T S. ALL SYSTEM PORTS ENGAGED.
          </div>
          <div className="flex gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-cyber-accent transition-colors"
            >
              // GITHUB
            </a>
            <a 
              href="https://linkedin.com/in/nandhu-ts-59a7a6327" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-cyber-accent transition-colors"
            >
              // LINKEDIN
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
