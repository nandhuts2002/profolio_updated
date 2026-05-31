import React, { useState, useEffect } from 'react';
import { X, Download, FileText, ChevronRight, BookOpen, ChevronLeft } from 'lucide-react';

export default function ResumeDiary({ isOpen, onClose }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFlipped, setIsFlipped] = useState(false); // Controls 3D cover open transition
  const [isVisible, setIsVisible] = useState(false); // Controls fade-in

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Auto-open the diary cover after a brief delay for a premium reveal
      const timer = setTimeout(() => {
        setIsFlipped(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      setIsFlipped(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCloseDiary = () => {
    setIsFlipped(false);
    // Wait for the swing-close transition to complete before closing modal
    setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 800);
  };

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center bg-black/90 backdrop-blur-md z-50 p-4 transition-opacity duration-500 pointer-events-auto ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      
      {/* Top Right Close Button */}
      <button 
        onClick={handleCloseDiary}
        className="absolute top-6 right-6 p-2.5 bg-zinc-900 border border-zinc-800 text-cyber-textMuted hover:text-white rounded-full transition-all duration-300 hover:border-red-500/50 hover:text-red-400 z-50 focus:outline-none cursor-pointer"
        aria-label="Close diary"
      >
        <X className="w-5 h-5" />
      </button>

      {/* 3D Scene Wrapper */}
      <div 
        className="relative w-full max-w-4xl h-[550px] flex items-center justify-center"
        style={{ perspective: '2000px' }}
      >
        
        {/* The 3D Book Container */}
        <div 
          className="relative w-full h-full flex transition-transform duration-1000 ease-in-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'translateX(0%)' : 'translateX(-25%)', // center the cover when closed
          }}
        >
          
          {/* STATIC RIGHT PAGE (Underneath the cover, revealed when open) */}
          <div 
            className="absolute right-0 top-0 w-1/2 h-full bg-zinc-950 rounded-r-2xl border-y-2 border-r-2 border-zinc-900 shadow-2xl flex flex-col justify-between p-6 md:p-8"
            style={{ zIndex: 5 }}
          >
            {/* Page content switcher */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">
              {currentPage === 1 && (
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-cyber-accent border-b border-zinc-900 pb-2">
                    02 / TECHNICAL_SKILLS
                  </div>
                  
                  <div className="space-y-3.5 text-xs">
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">Languages</h4>
                      <p className="text-cyber-textMuted font-mono text-[10px] mt-0.5">Python, PHP, Java, C++</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">Frontend</h4>
                      <p className="text-cyber-textMuted font-mono text-[10px] mt-0.5">React.js, JavaScript, HTML5, CSS3, Tailwind CSS</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">Backend & DB</h4>
                      <p className="text-cyber-textMuted font-mono text-[10px] mt-0.5">Flask, Django, RESTful APIs, MySQL, MongoDB, SQLite</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">AI/ML & Vision</h4>
                      <p className="text-cyber-textMuted font-mono text-[10px] mt-0.5">Decision Trees, SVM, KNN, MoveNet, OpenCV</p>
                    </div>
                  </div>
                </div>
              )}

              {currentPage === 2 && (
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-cyber-accent border-b border-zinc-900 pb-2">
                    03 / EXPERIENCE_TIMELINE
                  </div>
                  
                  <div className="space-y-4 text-xs">
                    <div className="border-l-2 border-cyber-accent/40 pl-3 py-0.5 space-y-1">
                      <div className="flex justify-between font-bold text-slate-200">
                        <span>Cyber Security Intern</span>
                        <span className="text-cyber-accent font-mono text-[9px] bg-cyber-darkAccent border border-cyber-accent/15 px-1.5 rounded">2023</span>
                      </div>
                      <p className="text-[10px] text-cyber-textMuted font-mono">Wahy Lab Solutions, Ernakulam</p>
                      <p className="text-[11px] text-slate-400 font-light leading-relaxed mt-1">Conducted web vulnerability testing, firewall configurations, and traffic analysis.</p>
                    </div>

                    <div className="border-l-2 border-zinc-800 pl-3 py-0.5 space-y-1">
                      <div className="flex justify-between font-bold text-slate-200">
                        <span>Master of Computer Applications</span>
                        <span className="text-cyber-accent font-mono text-[9px] bg-cyber-darkAccent border border-cyber-accent/15 px-1.5 rounded">22-26</span>
                      </div>
                      <p className="text-[10px] text-cyber-textMuted font-mono">Amal Jyothi College | CGPA: 8.36</p>
                    </div>

                    <div className="border-l-2 border-zinc-800 pl-3 py-0.5 space-y-1">
                      <div className="flex justify-between font-bold text-slate-200">
                        <span>Bachelor of Computer Applications</span>
                        <span className="text-cyber-accent font-mono text-[9px] bg-cyber-darkAccent border border-cyber-accent/15 px-1.5 rounded">20-23</span>
                      </div>
                      <p className="text-[10px] text-cyber-textMuted font-mono">St. George's College | CGPA: 6.04</p>
                    </div>
                  </div>
                </div>
              )}

              {currentPage === 3 && (
                <div className="space-y-4">
                  <div className="font-mono text-[9px] text-cyber-accent border-b border-zinc-900 pb-2">
                    04 / PROJECT_BADGES
                  </div>
                  
                  <div className="space-y-3.5 text-xs font-light">
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">FitHub Fitness Platform</h4>
                      <p className="text-[11px] text-cyber-textMuted leading-relaxed mt-0.5">Developed skeleton tracking for posture analysis using MoveNet and Flask.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">Fall Detection System</h4>
                      <p className="text-[11px] text-cyber-textMuted leading-relaxed mt-0.5">Designed IoT OpenCV camera pipeline to identify posture collapses in real-time.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 uppercase tracking-wide">Key Achievements</h4>
                      <p className="text-[11px] text-cyber-textMuted leading-relaxed mt-0.5">Wikimedia database group lead, NASA Space Apps participant, Principal Honours Academic Merit Award.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls inside the right page */}
            <div className="border-t border-zinc-900 pt-4 flex justify-between items-center gap-3">
              {/* Page Flippers */}
              <div className="flex gap-2">
                {[1, 2, 3].map((page) => (
                  <button 
                    key={page}
                    onClick={() => isFlipped && setCurrentPage(page)}
                    disabled={!isFlipped}
                    className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-mono border transition-colors cursor-pointer ${
                      currentPage === page 
                        ? 'bg-cyber-accent/10 border-cyber-accent text-cyber-accent font-bold' 
                        : 'border-zinc-800 text-cyber-textMuted hover:text-white'
                    }`}
                  >
                    {page + 1}
                  </button>
                ))}
              </div>

              {/* Close helper inside diary */}
              <button 
                onClick={handleCloseDiary}
                className="px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-cyber-textMuted font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close Log
              </button>
            </div>

          </div>

          {/* THE FLIPPING COVER PAGE (Sits on the right side closed, swings left to reveal interior) */}
          <div 
            className="absolute right-0 top-0 w-1/2 h-full origin-left transition-transform duration-1000 ease-in-out shadow-2xl pointer-events-auto"
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
              zIndex: isFlipped ? 10 : 20, // Sit behind when flipped, on top when closed
            }}
          >
            {/* Front Cover (Visible when closed) */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black rounded-r-2xl border-y-2 border-r-2 border-cyber-accent/30 flex flex-col justify-between p-8"
              style={{ 
                backfaceVisibility: 'hidden',
                zIndex: isFlipped ? 1 : 2
              }}
            >
              {/* Header decoration */}
              <div className="flex justify-between items-center font-mono text-[9px] text-cyber-accent/60 tracking-widest border-b border-zinc-900/60 pb-4">
                <span>SECURE DATA LOG</span>
                <span>DECRYPTED_ACCESS</span>
              </div>

              {/* Cover Art */}
              <div className="my-auto space-y-6 text-center flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-cyber-darkAccent border border-cyber-accent/30 flex items-center justify-center text-cyber-accent shadow-[0_0_20px_rgba(0,240,255,0.15)] animate-pulse">
                  <BookOpen className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-mono text-xs text-cyber-textMuted uppercase tracking-widest">// SECURE ARCHIVE</h3>
                  <h2 className="text-3xl font-extrabold text-white tracking-tighter uppercase leading-none">
                    NANDHU T S<br/>
                    <span className="text-cyber-accent text-lg font-light glow-text">RESUME JOURNAL</span>
                  </h2>
                </div>
              </div>

              {/* Manual Open Trigger (Backup) */}
              <button 
                onClick={() => setIsFlipped(true)}
                className="w-full py-3.5 rounded-xl bg-cyber-accent border border-cyber-accent text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-white hover:border-white hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                OPEN JOURNAL <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Back of Cover / Left Page Inner (Visible when open) */}
            <div 
              className="absolute inset-0 bg-zinc-950 rounded-l-2xl border-y-2 border-l-2 border-zinc-900 flex flex-col justify-between p-6 md:p-8"
              style={{ 
                backfaceVisibility: 'hidden', 
                transform: 'rotateY(180deg)',
                zIndex: isFlipped ? 2 : 1
              }}
            >
              <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-thin">
                <div className="font-mono text-[9px] text-cyber-accent border-b border-zinc-900 pb-2">
                  01 / PROFILE_SUMMARY
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight leading-none">Nandhu T S</h3>
                <p className="font-mono text-[10px] text-cyber-textMuted">Full Stack Developer & ML Enthusiast</p>
                
                <p className="text-xs text-slate-300 font-light leading-relaxed pt-2 border-t border-zinc-900/60">
                  MCA graduate and Full Stack Developer with strong foundations in backend development, RESTful API design, and database-driven systems.
                  Proficient in Python, PHP, and Java with hands-on experience in MVC architecture, OOP, and software lifecycle. 
                  Knowledgeable in Machine Learning (Decision Trees, SVM, KNN) and computer vision implementations.
                </p>

                <div className="space-y-2 pt-4">
                  <span className="font-mono text-[9px] text-cyber-accent block uppercase">// Contact Credentials</span>
                  <div className="text-[11px] text-cyber-textMuted space-y-1 font-mono">
                    <div><span className="text-slate-400">EMAIL:</span> nandhunandhuts@gmail.com</div>
                    <div><span className="text-slate-400">PHONE:</span> +91 7306276438</div>
                    <div><span className="text-slate-400">LINKEDIN:</span> nanchu-ts-59a7a6327</div>
                    <div><span className="text-slate-400">LOCATION:</span> Kerala, India</div>
                  </div>
                </div>
              </div>

              {/* PDF Download Trigger */}
              <div className="flex border-t border-zinc-900 pt-4 justify-between items-center font-mono text-[9px]">
                <span className="text-cyber-accent">PAGE 1 / 3</span>
                <a 
                  href="/Nandhu_TS_Resume.pdf"
                  download="Nandhu_TS_Resume.pdf"
                  className="inline-flex items-center gap-1 text-cyber-accent hover:underline cursor-pointer"
                >
                  DOWNLOAD PDF <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
