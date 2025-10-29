// FIX: Implemented the Loader component to resolve module import errors.
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-eburon-black">
      <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
