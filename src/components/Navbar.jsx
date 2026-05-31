import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple scroll spy logic
      const sections = ['hero', 'projects', 'about', 'playground', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-border/40 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between font-mono text-xs tracking-widest">
        
        {/* Left Links */}
        <div className="flex space-x-8 md:space-x-12">
          <button 
            onClick={() => scrollTo('projects')}
            className={`transition-colors uppercase duration-200 hover:text-cyber-accent ${
              activeSection === 'projects' ? 'text-cyber-accent glow-text' : 'text-cyber-textMuted'
            }`}
          >
            Projects
          </button>
          <button 
            onClick={() => scrollTo('about')}
            className={`transition-colors uppercase duration-200 hover:text-cyber-accent ${
              activeSection === 'about' ? 'text-cyber-accent glow-text' : 'text-cyber-textMuted'
            }`}
          >
            About
          </button>
        </div>

        {/* Center Logo */}
        <button 
          onClick={() => scrollTo('hero')} 
          className="flex items-center justify-center focus:outline-none"
          aria-label="Scroll to home"
        >
          {/* Stylized geometric animal face SVG matching the logo in reference */}
          <svg className="w-8 h-8 text-white fill-current transition-transform duration-300 hover:scale-110" viewBox="0 0 100 100">
            <polygon points="50,15 35,40 42,40 30,70 50,60 70,70 58,40 65,40" />
            <polygon points="50,68 45,82 50,85 55,82" />
            <polygon points="40,25 35,10 44,20" />
            <polygon points="60,25 65,10 56,20" />
          </svg>
        </button>

        {/* Right Links */}
        <div className="flex space-x-8 md:space-x-12">
          <button 
            onClick={() => scrollTo('playground')}
            className={`transition-colors uppercase duration-200 hover:text-cyber-accent ${
              activeSection === 'playground' ? 'text-cyber-accent glow-text' : 'text-cyber-textMuted'
            }`}
          >
            Playground
          </button>
          <button 
            onClick={() => scrollTo('contact')}
            className={`transition-colors uppercase duration-200 hover:text-cyber-accent ${
              activeSection === 'contact' ? 'text-cyber-accent glow-text' : 'text-cyber-textMuted'
            }`}
          >
            Contact
          </button>
        </div>

      </div>
    </nav>
  );
}
