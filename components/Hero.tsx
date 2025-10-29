import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="text-center py-20 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="inline-block bg-eburon-gray-dark border border-eburon-gray-medium rounded-full px-4 py-1.5 text-sm mb-6">
          LLM STUDIO FOR CONVERSATIONAL AGENTS
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight">
          Human-Quality Conversations at <span className="text-eburon-cyan">3-5x Lower Cost</span>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-eburon-gray-light max-w-2xl mx-auto">
          Rooted in Belgium. Built for the World. Deploy advanced conversational AI at the edge with plug-and-play integration and predictable NoTokens pricing.
        </p>
        <div className="mt-10 flex justify-center items-center space-x-4">
          <button className="bg-eburon-cyan text-eburon-black font-bold py-3 px-8 rounded-lg hover:bg-eburon-cyan-dark transition-colors duration-300">
            Start Building
          </button>
          <button className="border border-eburon-gray-medium text-white font-bold py-3 px-8 rounded-lg hover:bg-eburon-gray-dark transition-colors duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;