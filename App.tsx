import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import Scoreboard from './components/Scoreboard';
import ModeSelector from './components/ModeSelector';
import { checkWinner, calculateAIMove } from './utils/gameLogic';
import type { GameMode, BoardState, Player, Scores } from './types';
import { INITIAL_BOARD, INITIAL_SCORES } from './constants';

function App() {
  // State for the game mode: 'PVP', 'PVC', or null (not selected)
  const [gameMode, setGameMode] = useState<GameMode>(null);
  // State for the 3x3 board cells
  const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
  // State for the current player: 'X' or 'O'
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  // State for the game winner: 'X', 'O', 'Draw', or null
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  // State to track winning cell indices for highlighting
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  // State for tracking scores
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);

  /**
   * Main game logic handler for a player's move.
   */
  const handlePlay = useCallback((index: number) => {
    // Prevent moves if the cell is taken or the game has a winner
    if (board[index] || winner) return;

    // Create a new board state with the current move
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    // Check for a winner or draw
    const gameResult = checkWinner(newBoard);
    if (gameResult) {
      setWinner(gameResult.winner);
      setWinningLine(gameResult.line);
      // Update scores
      setScores(prevScores => ({
        ...prevScores,
        [gameResult.winner]: prevScores[gameResult.winner] + 1,
      }));
    } else if (newBoard.every(cell => cell !== null)) {
      setWinner('Draw');
      setScores(prevScores => ({ ...prevScores, Draw: prevScores.Draw + 1 }));
    } else {
      // If no winner, switch to the next player
      setCurrentPlayer(prevPlayer => (prevPlayer === 'X' ? 'O' : 'X'));
    }
  }, [board, currentPlayer, winner]);

  /**
   * useEffect hook to trigger the AI's move in PVC mode.
   */
  useEffect(() => {
    // Conditions for AI to make a move
    if (gameMode === 'PVC' && currentPlayer === 'O' && !winner) {
      const timer = setTimeout(() => {
        const aiMove = calculateAIMove(board);
        if (aiMove !== null) {
          handlePlay(aiMove);
        }
      }, 700); // A short delay to simulate "thinking"

      return () => clearTimeout(timer); // Cleanup timeout on component unmount
    }
  }, [currentPlayer, board, gameMode, winner, handlePlay]);

  /**
   * Resets the game to the mode selection screen.
   */
  const newGame = () => {
    setGameMode(null);
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
    setScores(INITIAL_SCORES);
  };

  /**
   * Resets the board for another round but keeps the mode and scores.
   */
  const playAgain = () => {
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
  };

  /**
   * Gets the current game status message.
   */
  const getStatusMessage = () => {
    if (winner) {
      return winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`;
    }
    return `Player ${currentPlayer}'s Turn`;
  };

  /**
   * Handles game mode selection.
   */
  const handleModeSelect = (mode: 'PVP' | 'PVC') => {
    setGameMode(mode);
  };

  return (
    <main className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans antialiased">
      <div className="w-full max-w-md mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 text-cyan-400">
          Tic-Tac-Toe
        </h1>
        <p className="text-slate-400 mb-8">Powered by React & Tailwind CSS</p>

        {!gameMode ? (
          <ModeSelector onSelectMode={handleModeSelect} />
        ) : (
          <>
            <Scoreboard scores={scores} gameMode={gameMode} />
            <p className="text-2xl font-semibold text-yellow-400 h-8 my-4 transition-all duration-300">
              {getStatusMessage()}
            </p>
            <GameBoard board={board} onCellClick={handlePlay} winningLine={winningLine} />
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={playAgain} className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 shadow-lg">
                Play Again
              </button>
              <button onClick={newGame} className="w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 shadow-lg">
                New Game
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default App;