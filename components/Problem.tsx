import React from 'react';

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-12 h-12 bg-eburon-gray-dark border border-eburon-gray-medium rounded-lg flex items-center justify-center text-eburon-cyan">
    {children}
  </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center">
    <IconWrapper>{icon}</IconWrapper>
    <h3 className="mt-4 font-bold text-lg text-white">{title}</h3>
    <p className="mt-2 text-eburon-gray-light max-w-xs">{description}</p>
  </div>
);

const Problem: React.FC = () => {
  return (
    <section id="about" className="text-center py-20 md:py-32">
      <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
        The Problem with Current AI/LLM Voice Solutions
      </h2>
      <p className="mt-6 text-lg md:text-xl text-eburon-gray-light">
        Voice remains broken in customer service. Expensive, robotic, and hard to integrate.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 max-w-6xl mx-auto">
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>}
          title="Expensive"
          description="Per-token LLM fees and stacked ASR/TTS pipelines drive high GPU usage, streaming overhead, and costly retries."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
          title="Robotic & Untrustworthy"
          description="Lacking grounded memory, prosody, and natural turn-taking, replies feel generic, hesitant, and unreliable."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" /></svg>}
          title="Hard to Integrate"
          description="Fragmented telephony, ASR/NLU/TTS, and analytics ecosystems force brittle glue code and vendor lock-in."
        />
      </div>
    </section>
  );
};

export default Problem;