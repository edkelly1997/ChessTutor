import { Piece, Position, PieceType } from "@/components/ChessBoard";

export interface GameState {
  kingMoved: { white: boolean; black: boolean };
  rookMoved: {
    white: { kingside: boolean; queenside: boolean };
    black: { kingside: boolean; queenside: boolean };
  };
}

export function isValidMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  piece: Piece,
  gameState?: GameState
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
      return isValidKingMove(board, from, to, piece.color, gameState);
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

function canCastle(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  color: "white" | "black",
  gameState?: GameState
): boolean {
  if (!gameState) return false;
  if (gameState.kingMoved[color]) return false;
  
  const row = color === "white" ? 7 : 0;
  if (from.row !== row || to.row !== row) return false;
  
  const colDiff = to.col - from.col;
  
  if (colDiff === 2) {
    if (gameState.rookMoved[color].kingside) return false;
    
    const rook = board[row][7];
    if (!rook || rook.type !== "rook" || rook.color !== color) return false;
    
    if (board[row][5] || board[row][6]) return false;
    
    if (isSquareUnderAttack(board, { row, col: 4 }, color === "white" ? "black" : "white")) return false;
    if (isSquareUnderAttack(board, { row, col: 5 }, color === "white" ? "black" : "white")) return false;
    if (isSquareUnderAttack(board, { row, col: 6 }, color === "white" ? "black" : "white")) return false;
    
    return true;
  }
  
  if (colDiff === -2) {
    if (gameState.rookMoved[color].queenside) return false;
    
    const rook = board[row][0];
    if (!rook || rook.type !== "rook" || rook.color !== color) return false;
    
    if (board[row][1] || board[row][2] || board[row][3]) return false;
    
    if (isSquareUnderAttack(board, { row, col: 4 }, color === "white" ? "black" : "white")) return false;
    if (isSquareUnderAttack(board, { row, col: 3 }, color === "white" ? "black" : "white")) return false;
    if (isSquareUnderAttack(board, { row, col: 2 }, color === "white" ? "black" : "white")) return false;
    
    return true;
  }
  
  return false;
}

function isValidKingMove(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  color: "white" | "black",
  gameState?: GameState
): boolean {
  const rowDiff = Math.abs(to.row - from.row);
  const colDiff = Math.abs(to.col - from.col);
  
  if (rowDiff <= 1 && colDiff <= 1) return true;
  
  return canCastle(board, from, to, color, gameState);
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

function findKing(board: (Piece | null)[][], color: "white" | "black"): Position | null {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece?.type === "king" && piece.color === color) {
        return { row, col };
      }
    }
  }
  return null;
}

function canPawnAttackSquare(
  pawnPos: Position,
  targetPos: Position,
  pawnColor: "white" | "black"
): boolean {
  const direction = pawnColor === "white" ? -1 : 1;
  const rowDiff = targetPos.row - pawnPos.row;
  const colDiff = Math.abs(targetPos.col - pawnPos.col);
  
  return rowDiff === direction && colDiff === 1;
}

function isSquareUnderAttack(
  board: (Piece | null)[][],
  position: Position,
  byColor: "white" | "black"
): boolean {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === byColor) {
        if (piece.type === "pawn") {
          if (canPawnAttackSquare({ row, col }, position, piece.color)) {
            return true;
          }
        } else {
          if (isValidMove(board, { row, col }, position, piece)) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

export function isKingInCheck(
  board: (Piece | null)[][],
  color: "white" | "black",
  gameState?: GameState
): boolean {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  
  const opponentColor = color === "white" ? "black" : "white";
  return isSquareUnderAttack(board, kingPos, opponentColor);
}

function wouldMoveLeaveKingInCheck(
  board: (Piece | null)[][],
  from: Position,
  to: Position,
  piece: Piece,
  gameState?: GameState
): boolean {
  const newBoard = board.map(r => [...r]);
  newBoard[to.row][to.col] = newBoard[from.row][from.col];
  newBoard[from.row][from.col] = null;
  
  return isKingInCheck(newBoard, piece.color, gameState);
}

export function getValidMoves(
  board: (Piece | null)[][],
  position: Position,
  gameState?: GameState
): Position[] {
  const piece = board[position.row][position.col];
  if (!piece) return [];

  const validMoves: Position[] = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const to = { row, col };
      if (isValidMove(board, position, to, piece, gameState) && 
          !wouldMoveLeaveKingInCheck(board, position, to, piece, gameState)) {
        validMoves.push(to);
      }
    }
  }

  return validMoves;
}

export function isCheckmate(
  board: (Piece | null)[][],
  color: "white" | "black",
  gameState?: GameState
): boolean {
  if (!isKingInCheck(board, color, gameState)) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, { row, col }, gameState);
        if (moves.length > 0) return false;
      }
    }
  }
  
  return true;
}

export function isStalemate(
  board: (Piece | null)[][],
  color: "white" | "black",
  gameState?: GameState
): boolean {
  if (isKingInCheck(board, color, gameState)) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, { row, col }, gameState);
        if (moves.length > 0) return false;
      }
    }
  }
  
  return true;
}

export function isCastlingMove(from: Position, to: Position, piece: Piece): boolean {
  if (piece.type !== "king") return false;
  const colDiff = Math.abs(to.col - from.col);
  return colDiff === 2;
}

export function generateFEN(
  board: (Piece | null)[][],
  currentTurn: "white" | "black",
  gameState: GameState,
  halfmoveClock: number = 0,
  fullmoveNumber: number = 1
): string {
  const pieceToFEN: Record<PieceType, Record<"white" | "black", string>> = {
    king: { white: "K", black: "k" },
    queen: { white: "Q", black: "q" },
    rook: { white: "R", black: "r" },
    bishop: { white: "B", black: "b" },
    knight: { white: "N", black: "n" },
    pawn: { white: "P", black: "p" },
  };

  let fen = "";
  
  for (let row = 0; row < 8; row++) {
    let emptyCount = 0;
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece) {
        if (emptyCount > 0) {
          fen += emptyCount;
          emptyCount = 0;
        }
        fen += pieceToFEN[piece.type][piece.color];
      } else {
        emptyCount++;
      }
    }
    if (emptyCount > 0) {
      fen += emptyCount;
    }
    if (row < 7) {
      fen += "/";
    }
  }
  
  fen += " " + (currentTurn === "white" ? "w" : "b");
  
  let castling = "";
  if (!gameState.kingMoved.white) {
    if (!gameState.rookMoved.white.kingside) castling += "K";
    if (!gameState.rookMoved.white.queenside) castling += "Q";
  }
  if (!gameState.kingMoved.black) {
    if (!gameState.rookMoved.black.kingside) castling += "k";
    if (!gameState.rookMoved.black.queenside) castling += "q";
  }
  fen += " " + (castling || "-");
  
  fen += " -";
  
  fen += " " + halfmoveClock;
  
  fen += " " + fullmoveNumber;
  
  return fen;
}
