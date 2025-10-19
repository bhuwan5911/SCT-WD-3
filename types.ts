
// Represents the player marks
export type Player = 'X' | 'O';

// Represents the value of a single cell on the board
export type CellValue = Player | null;

// Represents the entire 3x3 game board as a flat array
export type BoardState = CellValue[];

// Represents the available game modes
export type GameMode = 'PVP' | 'PVC' | null;

// Interface for the scores object
export interface Scores {
  X: number;
  O: number;
  Draw: number;
}
