
import type { BoardState, Scores } from './types';

// The initial empty state of the Tic-Tac-Toe board
export const INITIAL_BOARD: BoardState = Array(9).fill(null);

// The initial scores for a new game
export const INITIAL_SCORES: Scores = { X: 0, O: 0, Draw: 0 };
