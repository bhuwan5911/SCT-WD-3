import React from 'react';
import type { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinningCell: boolean;
}

const Cell: React.FC<CellProps> = ({ value, onClick, isWinningCell }) => {
  // Determine text color based on the player
  const textColor = value === 'X' ? 'text-red-500' : 'text-blue-400';
  
  // Determine background color for winning cells
  const bgColor = isWinningCell ? 'bg-green-500 !text-white' : 'bg-slate-700 hover:bg-slate-600';

  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-lg flex items-center justify-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-105 ${bgColor} ${textColor}`}
      aria-label={`Cell ${value ? `with value ${value}` : 'empty'}`}
      disabled={!!value}
    >
      {value}
    </button>
  );
};

export default Cell;