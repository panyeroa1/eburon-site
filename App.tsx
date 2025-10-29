import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Features from './components/GeminiTools';
import Technology from './components/Technology';
import Team from './components/Team';
import Loader from './components/Loader';
import Footer from './components/Footer';
import InteractiveDemo from './components/InteractiveDemo';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate content loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-eburon-black min-h-screen text-eburon-gray-light overflow-x-hidden">
      <Header />
      <main className="px-6 md:px-12 lg:px-24">
        <Hero />
        <Clients />
        <Technology />
        <Features />
        <InteractiveDemo />
        <Team />
      </main>
      <Footer />
    </div>
  );
};

export default App;
