
import type { BoardState, Player } from '../types';

/**
 * Checks if there is a winner on the board.
 * @param board The current state of the game board.
 * @returns An object with the winner and winning line, or null if no winner.
 */
export const checkWinner = (board: BoardState): { winner: Player; line: number[] } | null => {
  const winningCombinations = [
    // Rows
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    // Columns
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    // Diagonals
    [0, 4, 8], [2, 4, 6],
  ];

  for (const line of winningCombinations) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line };
    }
  }

  return null;
};

/**
 * Calculates the best move for the AI player ('O').
 * The AI follows a specific priority:
 * 1. Win if possible.
 * 2. Block the opponent from winning.
 * 3. Take the center square.
 * 4. Take a corner square.
 * 5. Take any remaining side square.
 * @param board The current state of the game board.
 * @returns The index of the best move, or null if no moves are possible.
 */
export const calculateAIMove = (board: BoardState): number | null => {
  const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];

  // 1. Check for a winning move for 'O'
  for (const index of emptyIndices) {
    const tempBoard = [...board];
    tempBoard[index] = 'O';
    if (checkWinner(tempBoard)?.winner === 'O') {
      return index;
    }
  }

  // 2. Check to block 'X' from winning
  for (const index of emptyIndices) {
    const tempBoard = [...board];
    tempBoard[index] = 'X';
    if (checkWinner(tempBoard)?.winner === 'X') {
      return index;
    }
  }

  // 3. Take the center if available
  if (emptyIndices.includes(4)) {
    return 4;
  }

  // 4. Take a random corner
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(index => emptyIndices.includes(index));
  if (availableCorners.length > 0) {
    return availableCorners[Math.floor(Math.random() * availableCorners.length)];
  }

  // 5. Take a random side
  const sides = [1, 3, 5, 7];
  const availableSides = sides.filter(index => emptyIndices.includes(index));
  if (availableSides.length > 0) {
     return availableSides[Math.floor(Math.random() * availableSides.length)];
  }

  // Fallback (shouldn't be reached in a normal game)
  return emptyIndices.length > 0 ? emptyIndices[0] : null;
};
