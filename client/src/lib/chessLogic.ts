import { Piece, Position } from "@/components/ChessBoard";

export function isValidMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  piece: Piece
): boolean {
  if (from.row === to.row && from.col === to.col) return false;
  
  const targetPiece = board[to.row][to.col];
  if (targetPiece && targetPiece.color === piece.color) return false;

  switch (piece.type) {
    case "pawn":
      return isValidPawnMove(board, from, to, piece.color);
    case "rook":
      return isValidRookMove(board, from, to);
    case "knight":
      return isValidKnightMove(from, to);
    case "bishop":
      return isValidBishopMove(board, from, to);
    case "queen":
      return isValidQueenMove(board, from, to);
    case "king":
      return isValidKingMove(from, to);
    default:
      return false;
  }
}

function isValidPawnMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  color: "white" | "black"
): boolean {
  const direction = color === "white" ? -1 : 1;
  const startRow = color === "white" ? 6 : 1;
  const rowDiff = to.row - from.row;
  const colDiff = Math.abs(to.col - from.col);

  if (colDiff === 0) {
    if (rowDiff === direction && !board[to.row][to.col]) {
      return true;
    }
    if (
      from.row === startRow &&
      rowDiff === 2 * direction &&
      !board[to.row][to.col] &&
      !board[from.row + direction][from.col]
    ) {
      return true;
    }
  }

  if (colDiff === 1 && rowDiff === direction) {
    const targetPiece = board[to.row][to.col];
    if (targetPiece && targetPiece.color !== color) {
      return true;
    }
  }

  return false;
}

function isValidRookMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position
): boolean {
  if (from.row !== to.row && from.col !== to.col) return false;
  return isPathClear(board, from, to);
}

function isValidKnightMove(from: Position, to: Position): boolean {
  const rowDiff = Math.abs(to.row - from.row);
  const colDiff = Math.abs(to.col - from.col);
  return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
}

function isValidBishopMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position
): boolean {
  const rowDiff = Math.abs(to.row - from.row);
  const colDiff = Math.abs(to.col - from.col);
  if (rowDiff !== colDiff) return false;
  return isPathClear(board, from, to);
}

function isValidQueenMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position
): boolean {
  return isValidRookMove(board, from, to) || isValidBishopMove(board, from, to);
}

function isValidKingMove(from: Position, to: Position): boolean {
  const rowDiff = Math.abs(to.row - from.row);
  const colDiff = Math.abs(to.col - from.col);
  return rowDiff <= 1 && colDiff <= 1;
}

function isPathClear(
  board: (Piece | null)[][],
  from: Position,
  to: Position
): boolean {
  const rowStep = to.row > from.row ? 1 : to.row < from.row ? -1 : 0;
  const colStep = to.col > from.col ? 1 : to.col < from.col ? -1 : 0;

  let currentRow = from.row + rowStep;
  let currentCol = from.col + colStep;

  while (currentRow !== to.row || currentCol !== to.col) {
    if (board[currentRow][currentCol]) return false;
    currentRow += rowStep;
    currentCol += colStep;
  }

  return true;
}

export function getValidMoves(
  board: (Piece | null)[][],
  position: Position
): Position[] {
  const piece = board[position.row][position.col];
  if (!piece) return [];

  const validMoves: Position[] = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const to = { row, col };
      if (isValidMove(board, position, to, piece)) {
        validMoves.push(to);
      }
    }
  }

  return validMoves;
}
