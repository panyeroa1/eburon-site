import React from 'react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4 p-6 bg-eburon-gray-dark/50 border border-eburon-gray-medium rounded-xl">
    <div className="flex-shrink-0 w-10 h-10 bg-eburon-gray-dark border border-eburon-gray-medium rounded-lg flex items-center justify-center text-eburon-cyan">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-lg text-white">{title}</h3>
      <p className="mt-1 text-eburon-gray-light">{description}</p>
    </div>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32">
       <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          A Showcase of Advanced AI Capabilities
        </h2>
        <p className="mt-6 text-lg md:text-xl text-eburon-gray-light max-w-3xl mx-auto">
          Explore a comprehensive suite of powerful tools demonstrating intelligent, multimodal agent capabilities powered by our state-of-the-art models.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
          title="Real-time Voice Conversation"
          description="Engage in natural, low-latency conversations with live transcription and audio responses. Perfect for dynamic, hands-free interactions."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1.586-1.586a2 2 0 00-2.828 0L6 16m6-6l2-2m-2 2l-2-2m12-2l-2 2m2-2l2 2" /></svg>}
          title="Multimodal Understanding"
          description="Analyze and understand combined inputs of text and images. Upload a photo and ask questions to get context-aware answers."
        />
         <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
          title="Grounded & Verifiable Answers"
          description="Get up-to-date, factual information with grounding in Web Search and Maps. Responses include source links for verification."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
          title="Generative Media"
          description="Create high-quality images and videos from text prompts. Edit existing images or generate video from a starting photo."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 12h1m4 0h1m4 0h1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" /></svg>}
          title="Audio & Low-Latency"
          description="Transcribe speech to text, generate lifelike speech from text (TTS), and get near-instant responses for rapid tasks."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m12.728 12.728l-.707-.707M6.343 17.657l-.707.707M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /></svg>}
          title="Advanced Reasoning"
          description="Tackle the most complex problems with a dedicated 'Thinking Mode' that allocates maximum reasoning budget for superior results."
        />
      </div>
    </section>
  );
};

export default Features;
