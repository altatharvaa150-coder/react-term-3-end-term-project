import React from 'react';
import { Globe2 } from 'lucide-react';

const MainMenu = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white relative overflow-hidden p-6">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="z-10 flex flex-col items-center max-w-2xl text-center">
        <div className="w-24 h-24 bg-gradient-to-tr from-blue-500 to-emerald-400 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20 shadow-emerald-400/20">
          <Globe2 size={48} className="text-white" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Geo</span>Explorer
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12">
          Test your geography skills. Observe the location, drop a pin on the map. The closer you are, the more points you score.
        </p>

        <button 
          onClick={onStart}
          className="group relative px-8 py-4 bg-white text-slate-950 text-xl font-bold rounded-2xl overflow-hidden shadow-2xl transition-transform hover:scale-105 active:scale-95"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-500 to-emerald-400 opacity-0 group-hover:opacity-10 transition-opacity" />
          Start Game
        </button>
      </div>
    </div>
  );
};

export default MainMenu;
