import React from 'react';
import { Target, Trophy } from 'lucide-react';

const ScoreBoard = ({ score, round, maxRounds, lastDistance, phase }) => {
  return (
    <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
      {/* Current Score / Rounds */}
      <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-xl shadow-lg ring-1 ring-white/20 text-white min-w-[150px]">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs uppercase tracking-wider text-gray-400">Round</span>
          <span className="font-bold">{round} / {maxRounds}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs uppercase tracking-wider text-gray-400">Score</span>
          <span className="font-bold text-lg text-emerald-400 flex items-center gap-1">
            <Trophy size={16} />
            {score.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Distance notification (shown only after a guess) */}
      {phase === 'RESULT' && lastDistance !== null && (
        <div className="bg-slate-900/90 backdrop-blur-md p-3 rounded-xl shadow-lg ring-1 ring-white/20 text-white animate-bounce-short">
          <div className="flex items-center gap-2">
            <Target size={20} className="text-red-400" />
            <div>
              <p className="text-xs text-gray-400">You guessed</p>
              <p className="font-bold">
                {lastDistance < 1 
                  ? "Bullseye! (<1 km)" 
                  : `${Math.round(lastDistance).toLocaleString()} km away`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScoreBoard;
