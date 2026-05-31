import React from 'react';
import { ShieldCheck, GraduationCap, Award, BrainCircuit, Globe, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About({ onOpenResume }) {
  const experiences = [
    {
      type: 'internship',
      role: 'Cyber Security Intern',
      company: 'Wahy Lab Solutions, Ernakulam',
      period: '2023',
      points: [
        'Conducted vulnerability assessments on web applications, identifying and documenting critical security flaws.',
        'Assisted in firewall configuration testing and network traffic analysis using industry-standard tools.',
        'Prepared detailed security audit reports and remediation documentation for client review.',
        'Gained hands-on exposure to penetration testing methodologies and OWASP Top 10 vulnerabilities.'
      ],
      icon: ShieldCheck
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'Amal Jyothi College of Engineering (Autonomous)',
      period: '2024 — 2026',
      details: 'Specialization in software architecture, database management, and advanced computation. CGPA: 8.36 / 10',
      icon: GraduationCap
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: "St. George's College, Aruvithura",
      period: '2020 — 2023',
      details: 'Foundations of computer science, OOP languages, and web programming. CGPA: 6.04 / 10',
      icon: GraduationCap
    }
  ];

  const achievements = [
    { title: 'NASA Space Apps Hackathon', desc: 'Developed a prototype addressing a NASA open-data challenge in a 48-hour sprint.' },
    { title: 'Wikimedia Contributor', desc: 'Led a project building a movie website using the Wikidata API and SPARQL queries.' },
    { title: 'Merit Award (2024–25)', desc: 'Received the Principal\'s Honours Award for academic excellence and outstanding contributions.' },
    { title: 'Cybersecurity NMAP Training', desc: 'Hands-on network scanning, host discovery, port scanning, and vulnerability assessment.' }
  ];

  return (
    <section id="about" className="relative min-h-screen w-full py-28 px-6 md:px-12 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Title */}
        <div className="space-y-2">
          <p className="font-mono text-xs text-cyber-accent uppercase tracking-widest">// Profile & Trajectory</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">About Me</h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Summary & Core Strengths */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-cyber-border space-y-6">
              <h3 className="text-xl font-semibold text-cyber-accent flex items-center gap-2">
                <BrainCircuit className="w-5 h-5" /> Executive Summary
              </h3>
              <p className="text-sm text-cyber-textMuted leading-relaxed font-light">
                I am an MCA graduate and Full Stack Developer with strong foundations in backend design, RESTful API development, and database systems. 
                I bridge frontend aesthetics with data-driven models, holding hands-on experience in machine learning architectures (Decision Trees, SVM, KNN) and computer vision frameworks (MoveNet, OpenCV).
              </p>
              
              <div className="pt-2">
                <button 
                  onClick={onOpenResume}
                  className="px-5 py-2.5 rounded-xl bg-cyber-accent/15 border border-cyber-accent/80 text-cyber-accent font-mono text-[10px] uppercase tracking-wider hover:bg-cyber-accent hover:text-black hover:shadow-[0_0_12px_rgba(0,240,255,0.3)] transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4" /> Decrypt Resume Journal
                </button>
              </div>
              
              <div className="border-t border-cyber-border/40 pt-6 space-y-4">
                <h4 className="font-mono text-xs text-cyber-accent uppercase tracking-wider">Core Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {['Problem Solving', 'Full Stack Thinking', 'Team Collaboration', 'Adaptability', 'Continuous Learning'].map((strength) => (
                    <span 
                      key={strength}
                      className="px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-slate-300 font-mono"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievements Card */}
            <div className="glass-panel p-8 rounded-2xl border border-cyber-border space-y-6">
              <h3 className="text-xl font-semibold text-cyber-accent flex items-center gap-2">
                <Award className="w-5 h-5" /> Achievements & Milestones
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((item, idx) => (
                  <div key={idx} className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/40 space-y-1">
                    <h4 className="text-xs font-semibold text-slate-200">{item.title}</h4>
                    <p className="text-[10px] text-cyber-textMuted leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience and Education Timeline */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Internship */}
            <div className="space-y-6">
              <h3 className="font-mono text-sm text-cyber-accent uppercase tracking-widest">// Experience</h3>
              <div className="space-y-6">
                {experiences.map((exp, idx) => {
                  const Icon = exp.icon;
                  return (
                    <div key={idx} className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-cyber-accent/30 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-cyber-darkAccent rounded-lg text-cyber-accent">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className="text-lg font-bold text-white leading-tight">{exp.role}</h4>
                            <span className="font-mono text-xs text-cyber-accent bg-cyber-darkAccent border border-cyber-accent/20 px-2 py-0.5 rounded">{exp.period}</span>
                          </div>
                          <p className="text-xs font-mono text-cyber-textMuted">{exp.company}</p>
                          <ul className="list-disc list-outside ml-4 mt-4 space-y-2 text-xs text-cyber-textMuted font-light leading-relaxed">
                            {exp.points.map((pt, pIdx) => (
                              <li key={pIdx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-6">
              <h3 className="font-mono text-sm text-cyber-accent uppercase tracking-widest">// Education</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {education.map((edu, idx) => {
                  const Icon = edu.icon;
                  return (
                    <div key={idx} className="glass-panel p-6 rounded-2xl border border-cyber-border hover:border-cyber-accent/20 transition-all duration-300 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-cyber-accent">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[10px] text-cyber-accent bg-cyber-darkAccent border border-cyber-accent/20 px-2 py-0.5 rounded">{edu.period}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-100 leading-snug">{edu.degree}</h4>
                        <p className="text-[11px] font-mono text-cyber-textMuted">{edu.school}</p>
                      </div>
                      <p className="text-xs text-cyber-textMuted font-light mt-4 leading-relaxed border-t border-zinc-900 pt-3">
                        {edu.details}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
