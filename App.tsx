
import React, { useState, useEffect } from 'react';
import HologramInterface from './components/HologramInterface';

const App: React.FC = () => {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBooted(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!booted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-[#00ff41] p-10 font-mono">
        <div className="max-w-md w-full">
          <p className="mb-2">&gt; BOOTING STYLIZER_ENGINE v.X.1.0...</p>
          <p className="mb-2">&gt; BYPASSING STANDARD FILTERS...</p>
          <p className="mb-2">&gt; INJECTING CUSTOM SAFETY_LAYER...</p>
          <p className="mb-2">&gt; MARSHALL'S PROMPT STYLIZER READY.</p>
          <div className="w-full h-1 bg-gray-900 mt-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-[#00ff41] animate-[loading_2s_ease-in-out]"></div>
          </div>
        </div>
        <style>{`
          @keyframes loading {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <header className="w-full max-w-6xl mb-8 border-b border-[#00ff41]/30 pb-4 flex justify-between items-end">
        <div>
          <h1 className="orbitron text-2xl md:text-4xl font-black text-[#00ff41] tracking-tighter">
            MARSHALL'S PROMPT STYLIZER
          </h1>
          <p className="text-xs opacity-60 uppercase tracking-widest mt-1">
            User prompt passed through MY health and safety layer
          </p>
        </div>
        <div className="hidden md:block text-right text-xs opacity-40">
          <p>STATION: MARSHALL_CORE</p>
          <p>STATUS: OPTIMIZED</p>
        </div>
      </header>
      
      <main className="w-full max-w-6xl flex-grow">
        <HologramInterface />
      </main>

      <footer className="w-full max-w-6xl mt-8 pt-4 border-t border-[#00ff41]/30 text-[10px] opacity-40 flex justify-between">
        <p>&copy; 2104 MARSHALL NETWORKS // CUSTOM SYNTHESIS</p>
        <p>CAUTION: HIGH-FIDELITY DECAY EMULATION ACTIVE</p>
      </footer>
    </div>
  );
};

export default App;
