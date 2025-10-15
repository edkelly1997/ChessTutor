import { useState } from "react";
import { ChessPiece } from "./ChessPiece";

export type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";
export type PieceColor = "white" | "black";

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export interface Position {
  row: number;
  col: number;
}

export interface ChessBoardProps {
  onMove?: (from: Position, to: Position) => void;
}

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

const initialBoard: (Piece | null)[][] = [
  [
    { type: "rook", color: "black" },
    { type: "knight", color: "black" },
    { type: "bishop", color: "black" },
    { type: "queen", color: "black" },
    { type: "king", color: "black" },
    { type: "bishop", color: "black" },
    { type: "knight", color: "black" },
    { type: "rook", color: "black" },
  ],
  Array(8).fill({ type: "pawn", color: "black" }),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill({ type: "pawn", color: "white" }),
  [
    { type: "rook", color: "white" },
    { type: "knight", color: "white" },
    { type: "bishop", color: "white" },
    { type: "queen", color: "white" },
    { type: "king", color: "white" },
    { type: "bishop", color: "white" },
    { type: "knight", color: "white" },
    { type: "rook", color: "white" },
  ],
];

export function ChessBoard({ onMove }: ChessBoardProps) {
  const [board, setBoard] = useState<(Piece | null)[][]>(initialBoard);
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Position; to: Position } | null>(null);

  const handleSquareClick = (row: number, col: number) => {
    const clickedPiece = board[row][col];

    if (selectedSquare) {
      const from = selectedSquare;
      const to = { row, col };

      const newBoard = board.map(r => [...r]);
      newBoard[to.row][to.col] = newBoard[from.row][from.col];
      newBoard[from.row][from.col] = null;
      
      setBoard(newBoard);
      setLastMove({ from, to });
      setSelectedSquare(null);
      
      onMove?.(from, to);
    } else if (clickedPiece) {
      setSelectedSquare({ row, col });
    }
  };

  const isSelected = (row: number, col: number) => {
    return selectedSquare?.row === row && selectedSquare?.col === col;
  };

  const isLastMove = (row: number, col: number) => {
    return (
      (lastMove?.from.row === row && lastMove?.from.col === col) ||
      (lastMove?.to.row === row && lastMove?.to.col === col)
    );
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 w-full max-w-2xl mx-auto">
      <div className="relative w-full">
        <div 
          className="relative bg-gradient-to-br from-[hsl(25,40%,25%)] to-[hsl(25,35%,20%)] p-3 sm:p-6 rounded-sm w-full"
          style={{
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.3), 0 8px 16px rgba(0,0,0,0.4)"
          }}
        >
          <div className="grid grid-cols-8 gap-0 border-2 border-[hsl(25,35%,18%)] aspect-square w-full">
            {ranks.map((rank, rowIndex) => (
              files.map((file, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0;
                const piece = board[rowIndex][colIndex];
                const selected = isSelected(rowIndex, colIndex);
                const isLastMoveSquare = isLastMove(rowIndex, colIndex);

                return (
                  <button
                    key={`${file}${rank}`}
                    data-testid={`square-${file}${rank}`}
                    onClick={() => handleSquareClick(rowIndex, colIndex)}
                    className={`
                      relative w-full aspect-square transition-all duration-200
                      ${isLight 
                        ? "bg-[hsl(35,45%,88%)]" 
                        : "bg-[hsl(25,35%,45%)]"
                      }
                      ${selected ? "ring-2 sm:ring-4 ring-[hsl(45,85%,60%)] ring-inset" : ""}
                      ${isLastMoveSquare ? "bg-[hsl(200,60%,70%)]/30" : ""}
                      hover:brightness-95 active:brightness-90
                    `}
                    style={{
                      backgroundImage: isLight 
                        ? "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)"
                        : "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)"
                    }}
                  >
                    {piece && (
                      <ChessPiece
                        type={piece.type}
                        color={piece.color}
                        selected={selected}
                      />
                    )}
                    
                    {rowIndex === 7 && (
                      <span className="absolute bottom-0.5 right-0.5 sm:bottom-1 sm:right-1 text-[10px] sm:text-xs font-medium opacity-40">
                        {file}
                      </span>
                    )}
                    {colIndex === 0 && (
                      <span className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 text-[10px] sm:text-xs font-medium opacity-40">
                        {rank}
                      </span>
                    )}
                  </button>
                );
              })
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
