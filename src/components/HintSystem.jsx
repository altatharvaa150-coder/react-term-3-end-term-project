import React, { useState } from 'react';
import { Lightbulb, CheckCircle2 } from 'lucide-react';

const HintSystem = ({ hints }) => {
  const [unlockedHints, setUnlockedHints] = useState(0);

  const getHintLabel = (index) => {
    if (index === 0) return 'Hard Hint';
    if (index === 1) return 'Medium Hint';
    return 'Obvious Hint';
  };

  return (
    <div className="absolute top-4 left-4 z-[400] flex flex-col gap-2 max-w-sm">
      {hints.map((hint, index) => {
        const isUnlocked = index < unlockedHints;
        const isNextToUnlock = index === unlockedHints;

        return (
          <div 
            key={index}
            className={`
              p-3 rounded-lg backdrop-blur-lg shadow-xl ring-1 ring-white/5 transition-all duration-300
              ${isUnlocked ? 'bg-slate-900/95 text-white' : 'bg-slate-900/80 text-gray-400 cursor-pointer hover:bg-slate-900/95 hover:text-gray-200'}
              ${!isUnlocked && !isNextToUnlock && 'opacity-50 pointer-events-none'}
            `}
            onClick={() => {
              if (isNextToUnlock) {
                setUnlockedHints(unlockedHints + 1);
              }
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              {isUnlocked ? (
                <CheckCircle2 size={16} className="text-green-400" />
              ) : (
                <Lightbulb size={16} className={isNextToUnlock ? 'text-yellow-400' : 'text-gray-500'} />
              )}
              <span className="text-xs font-bold uppercase tracking-wider">
                {getHintLabel(index)}
              </span>
            </div>
            {isUnlocked ? (
              <p className="text-sm font-medium animate-fadeIn">{hint}</p>
            ) : (
              <p className="text-xs italic">
                {isNextToUnlock ? 'Click to reveal...' : 'Locked'}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default HintSystem;
