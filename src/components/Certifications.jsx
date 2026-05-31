import React from 'react';

const Certifications = () => {
  const certifications = [
    "NPTEL: Cloud Computing",
    "NPTEL: IoT",
    "NPTEL: Human Computer Interaction",
    "Wikimedia: Movie website using Wikidata API + SPARQL",
    "Cybersecurity: NMAP training",
    "ML Workshop: Decision Trees, SVM, KNN with Scikit-learn",
    "NASA Hackathon: 48-hour open-data challenge participant"
  ];

  return (
    <section className="relative z-10 py-12 overflow-hidden">
      <div className="flex overflow-x-auto space-x-4 pb-6 px-6 md:px-12">
        {certifications.map((cert, i) => (
          <div 
            key={i} 
            className="whitespace-nowrap px-6 py-3 rounded-full bg-white/5 border border-white/10 text-textMain/80 text-sm font-medium hover:border-primary/50 hover:text-white transition-colors flex-shrink-0"
          >
            {cert}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
