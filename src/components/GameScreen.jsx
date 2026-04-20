import React, { useState } from 'react';
import Map from './Map';
import ImageViewer from './ImageViewer';
import ScoreBoard from './ScoreBoard';
import HintSystem from './HintSystem';
import LocationDetails from './LocationDetails';
import { calculateScore, getDistance } from '../utils/distance';

const GameScreen = ({ location, round, maxRounds, score, onScoreUpdate, onNextRound }) => {
  const [phase, setPhase] = useState('GUESSING'); // 'GUESSING', 'RESULT'
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [lastScore, setLastScore] = useState(null);
  const [lastDistance, setLastDistance] = useState(null);

  // Handle user clicking on the map
  const handleMapClick = (latlng) => {
    if (phase === 'GUESSING') {
      setSelectedPoint(latlng);
    }
  };

  // Lock in the guess
  const handleGuess = () => {
    if (!selectedPoint) return;
    
    const distance = getDistance(
      selectedPoint.lat, selectedPoint.lng,
      location.coords.lat, location.coords.lng
    );
    
    const points = calculateScore(distance);
    
    setLastDistance(distance);
    setLastScore(points);
    setPhase('RESULT');
    onScoreUpdate(points);
  };

  // Move to next round
  const handleNext = () => {
    setPhase('GUESSING');
    setSelectedPoint(null);
    setLastScore(null);
    setLastDistance(null);
    onNextRound();
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      <ImageViewer imageUrl={location.imageUrl} />
      
      <ScoreBoard 
        score={score} 
        round={round} 
        maxRounds={maxRounds} 
        lastDistance={lastDistance} 
        phase={phase}
      />
      
      <HintSystem hints={location.hints} key={`hints-${location.id}`} />

      {/* The Map overlay - Bottom Right */}
      <div 
        className={`
          absolute z-[500] bottom-6 right-6 transition-all duration-500 rounded-xl overflow-hidden shadow-2xl
          hover:w-[600px] hover:h-[400px] hover:opacity-100 group
          ${phase === 'RESULT' 
            ? 'w-[80vw] h-[70vh] md:w-[800px] md:h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-fadeIn' 
            : 'w-[300px] h-[200px] opacity-80'}
          ring-4 ring-white/20
        `}
      >
        {/* Subtle overlay hint on small map */}
        {phase === 'GUESSING' && (
          <div className="absolute inset-0 z-[600] pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-0 transition-opacity bg-black/20 backdrop-blur-[1px]">
            <span className="text-white font-bold drop-shadow-md">Hover to expand</span>
          </div>
        )}

        <Map 
          phase={phase}
          selectedPoint={selectedPoint}
          actualPoint={phase === 'RESULT' ? location.coords : null}
          onMapClick={handleMapClick}
        />
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[600]">
        {phase === 'GUESSING' ? (
          <button
            onClick={handleGuess}
            disabled={!selectedPoint}
            className={`
              px-8 py-3 rounded-full font-bold text-lg shadow-xl transition-all
              ${selectedPoint 
                ? 'bg-gradient-to-r from-blue-600 to-emerald-500 hover:scale-105 active:scale-95 cursor-pointer text-white' 
                : 'bg-slate-800 text-gray-500 cursor-not-allowed'}
            `}
          >
            {selectedPoint ? 'Lock Guess' : 'Place Pin on Map'}
          </button>
        ) : (
          <div className="flex flex-col items-center gap-4 animate-slideUp w-full px-4 mb-4">
            <div className="bg-slate-900/90 backdrop-blur-md px-8 py-4 rounded-full shadow-xl border border-slate-700/50">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text text-transparent">
                You scored {lastScore > 0 ? "+" : ""}{lastScore} pts!
              </h2>
            </div>
            
            <LocationDetails location={location} />
            
            <button
              onClick={handleNext}
              className="mt-2 px-10 py-4 bg-white text-slate-900 hover:bg-slate-100 rounded-full font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              Continue to Next Round
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default GameScreen;
