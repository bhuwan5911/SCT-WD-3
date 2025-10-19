import React from 'react';
import type { Scores, GameMode } from '../types';

interface ScoreboardProps {
  scores: Scores;
  gameMode: GameMode;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ scores, gameMode }) => {
  const playerXLabel = gameMode === 'PVC' ? 'You (X)' : 'Player X';
  const playerOLabel = gameMode === 'PVC' ? 'Computer (O)' : 'Player O';

  return (
    <div className="flex justify-around items-center p-4 mb-4 bg-slate-800 rounded-lg text-lg w-full">
      <div className="text-center">
        <p className="font-semibold text-red-500">{playerXLabel}</p>
        <p className="text-2xl md:text-3xl font-bold">{scores.X}</p>
      </div>
      <div className="text-center">
        <p className="font-semibold text-slate-400">Draws</p>
        <p className="text-2xl md:text-3xl font-bold">{scores.Draw}</p>
      </div>
      <div className="text-center">
        <p className="font-semibold text-blue-400">{playerOLabel}</p>
        <p className="text-2xl md:text-3xl font-bold">{scores.O}</p>
      </div>
    </div>
  );
};

export default Scoreboard;