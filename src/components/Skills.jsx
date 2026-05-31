import React from 'react';
import { Code2, LayoutTemplate, Server, Database, BrainCircuit, Terminal } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: [
        { name: 'Python', level: '90%' },
        { name: 'PHP', level: '85%' },
        { name: 'Java', level: '80%' },
        { name: 'C++', level: '75%' }
      ]
    },
    {
      title: 'Frontend',
      icon: LayoutTemplate,
      skills: [
        { name: 'React.js', level: '88%' },
        { name: 'JavaScript (ES6+)', level: '90%' },
        { name: 'HTML5 / CSS3', level: '95%' },
        { name: 'Tailwind CSS', level: '92%' }
      ]
    },
    {
      title: 'Backend & APIs',
      icon: Server,
      skills: [
        { name: 'Flask', level: '90%' },
        { name: 'Django', level: '80%' },
        { name: 'RESTful API Design', level: '92%' },
        { name: 'MVC Architecture', level: '88%' }
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      skills: [
        { name: 'MySQL', level: '88%' },
        { name: 'MongoDB', level: '85%' },
        { name: 'SQLite', level: '82%' }
      ]
    },
    {
      title: 'ML / AI & Vision',
      icon: BrainCircuit,
      skills: [
        { name: 'OpenCV', level: '88%' },
        { name: 'TensorFlow MoveNet', level: '85%' },
        { name: 'KNN & SVM Classifiers', level: '80%' },
        { name: 'Decision Trees', level: '82%' }
      ]
    },
    {
      title: 'Testing & Tooling',
      icon: Terminal,
      skills: [
        { name: 'Git & GitHub', level: '88%' },
        { name: 'Postman API Testing', level: '90%' },
        { name: 'Playwright Testing', level: '78%' },
        { name: 'VS Code & Colab', level: '92%' }
      ]
    }
  ];

  return (
    <section id="skills" className="relative py-28 px-6 md:px-12 flex flex-col justify-center bg-cyber-bg/50">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Title */}
        <div className="space-y-2">
          <p className="font-mono text-xs text-cyber-accent uppercase tracking-widest">// Engine Stack</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">Technical Skills</h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-cyber-border hover:border-cyber-accent/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Category Title */}
                  <div className="flex items-center gap-3 border-b border-zinc-900 pb-3">
                    <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-cyber-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-100 uppercase tracking-wider">{category.title}</h3>
                  </div>

                  {/* Skill Bars */}
                  <div className="space-y-4">
                    {category.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-slate-300">{skill.name}</span>
                          <span className="text-cyber-accent glow-text">{skill.level}</span>
                        </div>
                        {/* Progress Bar Container */}
                        <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
                          <div 
                            className="h-full bg-gradient-to-r from-cyber-accentBlue to-cyber-accent rounded-full transition-all duration-1000 ease-out"
                            style={{ width: skill.level }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech chip footer */}
                <div className="font-mono text-[9px] text-cyber-textMuted tracking-wider mt-6 pt-3 border-t border-zinc-900/50 text-right">
                  // {category.title.toUpperCase()}_ENGINE
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
