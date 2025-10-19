
import React from 'react';
import Cell from './Cell';
import type { BoardState } from '../types';

interface GameBoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
}

const GameBoard: React.FC<GameBoardProps> = ({ board, onCellClick, winningLine }) => {
  return (
    <div className="grid grid-cols-3 gap-3 p-3 bg-slate-800 rounded-lg shadow-2xl">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onCellClick(index)}
          isWinningCell={winningLine?.includes(index) ?? false}
        />
      ))}
    </div>
  );
};

export default GameBoard;
