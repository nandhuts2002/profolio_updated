import React from 'react';
import { ExternalLink, Dumbbell, ShieldAlert, Train, Bus, Library } from 'lucide-react';

export default function Projects() {
  const projectList = [
    {
      id: '01',
      title: 'FitHub - Integrated Fitness Platform',
      category: 'Computer Vision & Full Stack',
      desc: 'A full-stack fitness application incorporating real-time skeleton tracking for workout posture correction, joint angle analysis, and personalized workout recommendations.',
      bullets: [
        'Developed RESTful APIs in Flask for authentication and workout management.',
        'Built dynamic React UI with real-time skeleton overlay using TensorFlow MoveNet.',
        'Engineered a custom KNN recommendation engine based on user fitness profiles.',
        'Integrated MongoDB for user stats, posture logs, and database integrity.'
      ],
      tags: ['React', 'Flask', 'MoveNet', 'MongoDB', 'TensorFlow.js', 'KNN'],
      icon: Dumbbell,
      color: 'from-cyan-500/20 to-blue-500/10'
    },
    {
      id: '02',
      title: 'Fall Detection System for Elders',
      category: 'IoT & Computer Vision',
      desc: 'An automated computer vision safety pipeline that analyzes video feeds to detect sudden posture collapses and triggers alert notifications.',
      bullets: [
        'Developed a real-time fall detection pipeline using OpenCV for pose and angle analysis.',
        'Created a Python-based background worker to trigger alert notifications upon alert flags.',
        'Designed lightweight thresholds to run on edge CPU devices without lag.'
      ],
      tags: ['Python', 'OpenCV', 'IoT', 'Alert Systems', 'Computer Vision'],
      icon: ShieldAlert,
      color: 'from-red-500/20 to-amber-500/10'
    },
    {
      id: '03',
      title: 'Train Ticket & Food Booking App',
      category: 'Backend & SQL Database',
      desc: 'A comprehensive travel utility consolidating railway operations, seat selection, and digital pantry ordering during active journeys.',
      bullets: [
        'Built reliable booking systems and tracking engines using Flask.',
        'Stored dynamic schedules and reservation logs inside optimized SQLite schemas.',
        'Constructed clean, responsive HTML/JS dashboards representing coach layouts.'
      ],
      tags: ['Python', 'Flask', 'SQLite', 'HTML5', 'TailwindCSS'],
      icon: Train,
      color: 'from-blue-500/20 to-purple-500/10'
    },
    {
      id: '04',
      title: 'Bus Ticket Booking System',
      category: 'Relational Database Design',
      desc: 'A multi-tier PHP system facilitating seat reservations, query transactions, and dynamic payment validations.',
      bullets: [
        'Developed custom PHP controllers for session tracking and payment workflows.',
        'Optimized complex SQL queries in MySQL to ensure atomicity during seat locking.',
        'Conducted functional and concurrent tests to prevent double-booking issues.'
      ],
      tags: ['PHP', 'MySQL', 'JavaScript', 'SQL Optimization', 'CSS3'],
      icon: Bus,
      color: 'from-emerald-500/20 to-teal-500/10'
    },
    {
      id: '05',
      title: 'Library Management System',
      category: 'Access Control & Auth',
      desc: 'Secure academic inventory management dashboard supporting tokenized login sessions and hierarchical dashboards.',
      bullets: [
        'Implemented JWT-style session authentication mechanisms in PHP.',
        'Created granular role-based access control (Admin, Librarian, Student).',
        'Built full CRUD operations to track book allocations and fine histories.'
      ],
      tags: ['PHP', 'MySQL', 'Session Auth', 'JWT', 'CRUD Design'],
      icon: Library,
      color: 'from-violet-500/20 to-pink-500/10'
    }
  ];

  return (
    <section id="projects" className="relative min-h-screen w-full py-28 px-6 md:px-12 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Title */}
        <div className="space-y-2">
          <p className="font-mono text-xs text-cyber-accent uppercase tracking-widest">// Product Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">Featured Projects</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectList.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div 
                key={idx}
                className={`glass-panel p-6 md:p-8 rounded-2xl border border-cyber-border hover:border-cyber-accent/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                  project.id === '01' ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Visual Glow Gradient Accent */}
                <div className={`absolute -right-16 -top-16 w-48 h-48 bg-gradient-to-br ${project.color} rounded-full blur-[80px] opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-cyber-accent uppercase tracking-wider">{project.category}</span>
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyber-accent transition-colors">{project.title}</h3>
                    </div>
                    <span className="font-mono text-sm text-cyber-textMuted/60 font-bold">{project.id} /</span>
                  </div>

                  {/* Icon and Description */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-cyber-accent shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-cyber-textMuted leading-relaxed font-light mt-1">{project.desc}</p>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="list-disc list-inside space-y-2 pl-2 text-xs text-cyber-textMuted font-light leading-relaxed border-t border-zinc-900/60 pt-4">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-slate-300">
                        <span className="text-cyber-textMuted font-light">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags and CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-4 border-t border-zinc-900/60">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800/80 text-[10px] font-mono text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {project.id === '01' && (
                    <button 
                      onClick={() => {
                        const el = document.getElementById('playground');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-cyber-accent hover:underline uppercase transition-all duration-200"
                    >
                      TRY LIVE SIMULATOR <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
