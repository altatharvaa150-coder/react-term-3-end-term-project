import React, { useState } from 'react';
import MainMenu from './components/MainMenu';
import GameScreen from './components/GameScreen';
import { locations } from './data/locations';
import { Trophy, RefreshCcw } from 'lucide-react';

const MAX_ROUNDS = 5;

// Fisher-Yates shuffle algorithm for true randomness
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

function App() {
  const [gameState, setGameState] = useState('MENU'); // 'MENU', 'PLAYING', 'GAME_OVER'
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [gameLocations, setGameLocations] = useState([]);

  const startGame = () => {
    // Pick 5 true random locations for this game
    const shuffled = shuffleArray(locations);
    setGameLocations(shuffled.slice(0, MAX_ROUNDS));
    
    setScore(0);
    setRound(1);
    setGameState('PLAYING');
  };

  const handleScoreUpdate = (points) => {
    setScore((prev) => prev + points);
  };

  const handleNextRound = () => {
    if (round >= MAX_ROUNDS) {
      setGameState('GAME_OVER');
    } else {
      setRound((prev) => prev + 1);
    }
  };

  return (
    <div className="font-sans antialiased text-slate-900">
      {gameState === 'MENU' && <MainMenu onStart={startGame} />}
      
      {gameState === 'PLAYING' && (
        <GameScreen
          key={round}
          location={gameLocations[round - 1]}
          round={round}
          maxRounds={MAX_ROUNDS}
          score={score}
          onScoreUpdate={handleScoreUpdate}
          onNextRound={handleNextRound}
        />
      )}

      {gameState === 'GAME_OVER' && (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white relative">
          <div className="z-10 flex flex-col items-center max-w-md p-8 bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-2xl ring-1 ring-white/10 text-center">
            <Trophy size={64} className="text-emerald-400 mb-6" />
            
            <h1 className="text-4xl font-bold mb-2">Game Over!</h1>
            <p className="text-gray-400 mb-6">Here is how you did</p>
            
            <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-8">
              {score.toLocaleString()} <span className="text-xl">pts</span>
            </div>
            
            <button 
              onClick={startGame}
              className="flex items-center gap-2 px-8 py-4 bg-white text-slate-950 text-xl font-bold rounded-2xl shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
              <RefreshCcw size={24} />
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
