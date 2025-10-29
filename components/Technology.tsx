import React from 'react';

const TechComponent: React.FC<{ icon: React.ReactNode; title: string; subtitle: string }> = ({ icon, title, subtitle }) => (
  <div className="flex flex-col items-center text-center p-6 bg-eburon-gray-dark/50 border border-eburon-gray-medium rounded-xl">
    <div className="text-eburon-cyan w-12 h-12 mb-4">{icon}</div>
    <p className="font-bold text-white">{title}</p>
    <p className="text-sm text-eburon-gray-light">{subtitle}</p>
  </div>
);

const PlusIcon = () => (
    <div className="text-4xl text-eburon-gray-medium hidden md:flex items-center justify-center mx-8">
        +
    </div>
);

const Technology: React.FC = () => {
  return (
    <section id="tech" className="py-20 md:py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Our Breakthrough Technology Stack
        </h2>
        <p className="mt-6 text-lg md:text-xl text-eburon-gray-light max-w-3xl mx-auto">
          Our proprietary LLM delivers superior, human-grade conversations while cutting inference costs by 3-5x. Integration is plug-and-play, so teams can go live fast without rewiring their stack.
        </p>
      </div>
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
        <TechComponent
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" /></svg>}
          title="Quantization"
          subtitle="LLM Compression Technique"
        />
        <PlusIcon />
        <TechComponent
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>}
          title="NoCode Studio"
          subtitle="Voice Coding Applications"
        />
      </div>
    </section>
  );
};

export default Technology;