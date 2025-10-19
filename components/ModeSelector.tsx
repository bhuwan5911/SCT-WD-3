
import React from 'react';

interface ModeSelectorProps {
  onSelectMode: (mode: 'PVP' | 'PVC') => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => {
  return (
    <div className="flex flex-col items-center gap-6 mt-8 animate-fade-in">
      <h2 className="text-2xl font-semibold text-yellow-400">Select Game Mode</h2>
      <button
        onClick={() => onSelectMode('PVP')}
        className="w-full max-w-xs bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-4 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 shadow-lg"
      >
        Player vs Player
      </button>
      <button
        onClick={() => onSelectMode('PVC')}
        className="w-full max-w-xs bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 shadow-lg"
      >
        Player vs Computer
      </button>
    </div>
  );
};

export default ModeSelector;
