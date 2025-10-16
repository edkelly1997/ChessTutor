import { useState } from "react";
import { ChessPiece } from "./ChessPiece";
import { 
  isValidMove, 
  getValidMoves, 
  isKingInCheck, 
  isCheckmate, 
  isStalemate, 
  isCastlingMove,
  type GameState 
} from "@/lib/chessLogic";

export type { GameState } from "@/lib/chessLogic";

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
  onTurnChange?: (turn: PieceColor) => void;
  onGameEnd?: (winner: PieceColor | "draw", reason: string) => void;
  onCheckChange?: (inCheck: boolean) => void;
  onBoardStateChange?: (board: (Piece | null)[][], gameState: GameState, turn: PieceColor) => void;
  bestMoveArrow?: { from: Position; to: Position } | null;
  showBestMoveArrow?: boolean;
}

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

const createInitialBoard = (): (Piece | null)[][] => [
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
  Array.from({ length: 8 }, () => ({ type: "pawn", color: "black" })),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array.from({ length: 8 }, () => ({ type: "pawn", color: "white" })),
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

interface Arrow {
  from: Position;
  to: Position;
}

export function ChessBoard({ onMove, onTurnChange, onGameEnd, onCheckChange, onBoardStateChange, bestMoveArrow, showBestMoveArrow }: ChessBoardProps) {
  const [board, setBoard] = useState<(Piece | null)[][]>(createInitialBoard);
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Position; to: Position } | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white");
  const [gameState, setGameState] = useState<GameState>({
    kingMoved: { white: false, black: false },
    rookMoved: {
      white: { kingside: false, queenside: false },
      black: { kingside: false, queenside: false }
    }
  });
  const [isCheck, setIsCheck] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [arrowStart, setArrowStart] = useState<Position | null>(null);
  const [touchEndSquare, setTouchEndSquare] = useState<Position | null>(null);
  const [dragStart, setDragStart] = useState<Position | null>(null);
  const [rightMouseDown, setRightMouseDown] = useState(false);

  const handleSquareMouseDown = (e: React.MouseEvent, row: number, col: number) => {
    if (e.button === 0) {
      if (gameOver) return;
      
      if (arrows.length > 0) {
        setArrows([]);
      }
      
      const piece = board[row][col];
      if (piece && piece.color === currentTurn) {
        setDragStart({ row, col });
        setSelectedSquare({ row, col });
        setValidMoves(getValidMoves(board, { row, col }, gameState));
      }
    } else if (e.button === 2) {
      e.preventDefault();
      setRightMouseDown(true);
      setArrowStart({ row, col });
      
      if (selectedSquare) {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    }
  };

  const handleSquareMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 2 && !arrowStart) {
      setRightMouseDown(true);
    }
  };

  const handleSquareContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleTouchStart = (e: React.TouchEvent, row: number, col: number) => {
    const touch = e.touches[0];
    if (touch) {
      e.preventDefault();
      setArrowStart({ row, col });
      setTouchEndSquare(null);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!arrowStart) return;
    e.preventDefault();
    const touch = e.touches[0];
    if (touch) {
      const element = document.elementFromPoint(touch.clientX, touch.clientY);
      if (element) {
        const testId = element.getAttribute('data-testid');
        if (testId?.startsWith('square-')) {
          const file = testId[7];
          const rank = testId[8];
          const col = files.indexOf(file);
          const row = ranks.indexOf(rank);
          if (col >= 0 && row >= 0) {
            setTouchEndSquare({ row, col });
          }
        }
      }
    }
  };

  const handleTouchEnd = () => {
    if (arrowStart && touchEndSquare && (arrowStart.row !== touchEndSquare.row || arrowStart.col !== touchEndSquare.col)) {
      const newArrow = { from: arrowStart, to: touchEndSquare };
      const existingIndex = arrows.findIndex(
        a => a.from.row === newArrow.from.row && 
             a.from.col === newArrow.from.col && 
             a.to.row === newArrow.to.row && 
             a.to.col === newArrow.to.col
      );
      
      if (existingIndex >= 0) {
        setArrows(arrows.filter((_, i) => i !== existingIndex));
      } else {
        setArrows([...arrows, newArrow]);
      }
    }
    setArrowStart(null);
    setTouchEndSquare(null);
  };

  const handleSquareMouseUp = (e: React.MouseEvent, row: number, col: number) => {
    if (e.button === 0) {
      if (dragStart && (dragStart.row !== row || dragStart.col !== col)) {
        handlePieceMove(dragStart.row, dragStart.col, row, col);
      } else if (dragStart && dragStart.row === row && dragStart.col === col) {
        setDragStart(null);
      }
    } else if (e.button === 2) {
      if (rightMouseDown && arrowStart && (arrowStart.row !== row || arrowStart.col !== col)) {
        const newArrow = { from: arrowStart, to: { row, col } };
        const existingIndex = arrows.findIndex(
          a => a.from.row === newArrow.from.row && 
               a.from.col === newArrow.from.col && 
               a.to.row === newArrow.to.row && 
               a.to.col === newArrow.to.col
        );
        
        if (existingIndex >= 0) {
          setArrows(arrows.filter((_, i) => i !== existingIndex));
        } else {
          setArrows([...arrows, newArrow]);
        }
      }
      setArrowStart(null);
      setRightMouseDown(false);
    }
  };

  const handlePieceMove = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    if (gameOver) return;
    
    if (arrows.length > 0) {
      setArrows([]);
    }

    const from = { row: fromRow, col: fromCol };
    const to = { row: toRow, col: toCol };
    const piece = board[from.row][from.col];

    if (!piece || piece.color !== currentTurn) return;

    if (isValidMove(board, from, to, piece, gameState)) {
      const newBoard = board.map(r => [...r]);
      const newGameState = { ...gameState };
      
      if (isCastlingMove(from, to, piece)) {
        newBoard[to.row][to.col] = newBoard[from.row][from.col];
        newBoard[from.row][from.col] = null;
        
        const kingSide = to.col > from.col;
        if (kingSide) {
          newBoard[to.row][5] = newBoard[to.row][7];
          newBoard[to.row][7] = null;
        } else {
          newBoard[to.row][3] = newBoard[to.row][0];
          newBoard[to.row][0] = null;
        }
      } else {
        newBoard[to.row][to.col] = newBoard[from.row][from.col];
        newBoard[from.row][from.col] = null;
      }
      
      if (piece.type === "king") {
        newGameState.kingMoved[piece.color] = true;
      }
      if (piece.type === "rook") {
        if (from.col === 0) {
          newGameState.rookMoved[piece.color].queenside = true;
        } else if (from.col === 7) {
          newGameState.rookMoved[piece.color].kingside = true;
        }
      }
      
      setBoard(newBoard);
      setGameState(newGameState);
      setLastMove({ from, to });
      setSelectedSquare(null);
      setValidMoves([]);
      setArrows([]);
      
      const nextTurn = currentTurn === "white" ? "black" : "white";
      const inCheck = isKingInCheck(newBoard, nextTurn, newGameState);
      setIsCheck(inCheck);
      onCheckChange?.(inCheck);
      
      if (isCheckmate(newBoard, nextTurn, newGameState)) {
        setGameOver(true);
        onGameEnd?.(currentTurn, "checkmate");
      } else if (isStalemate(newBoard, nextTurn, newGameState)) {
        setGameOver(true);
        onGameEnd?.("draw", "stalemate");
      }
      
      setCurrentTurn(nextTurn);
      onTurnChange?.(nextTurn);
      onBoardStateChange?.(newBoard, newGameState, nextTurn);
      
      onMove?.(from, to);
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

  const isValidMoveSquare = (row: number, col: number) => {
    return validMoves.some(move => move.row === row && move.col === col);
  };

  const getSquareCenter = (row: number, col: number) => {
    return {
      x: (col + 0.5) * 12.5,
      y: (row + 0.5) * 12.5
    };
  };

  const renderArrow = (arrow: Arrow, color: string = "rgba(255, 170, 0, 0.8)", key?: string) => {
    const from = getSquareCenter(arrow.from.row, arrow.from.col);
    const to = getSquareCenter(arrow.to.row, arrow.to.col);
    
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const angle = Math.atan2(dy, dx);
    const length = Math.sqrt(dx * dx + dy * dy);
    
    const arrowHeadLength = 2;
    const arrowHeadWidth = 1.5;
    const endX = to.x - Math.cos(angle) * arrowHeadLength;
    const endY = to.y - Math.sin(angle) * arrowHeadLength;
    
    return (
      <g key={key || `${arrow.from.row}-${arrow.from.col}-${arrow.to.row}-${arrow.to.col}`}>
        <line
          x1={from.x}
          y1={from.y}
          x2={endX}
          y2={endY}
          stroke={color}
          strokeWidth="0.6"
          strokeLinecap="round"
        />
        <polygon
          points={`
            ${to.x},${to.y}
            ${to.x - arrowHeadLength * Math.cos(angle) - arrowHeadWidth * Math.sin(angle)},${to.y - arrowHeadLength * Math.sin(angle) + arrowHeadWidth * Math.cos(angle)}
            ${to.x - arrowHeadLength * Math.cos(angle) + arrowHeadWidth * Math.sin(angle)},${to.y - arrowHeadLength * Math.sin(angle) - arrowHeadWidth * Math.cos(angle)}
          `}
          fill={color}
        />
      </g>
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
          <div 
            className="relative grid grid-cols-8 gap-0 border-2 border-[hsl(25,35%,18%)] aspect-square w-full"
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {ranks.map((rank, rowIndex) => (
              files.map((file, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0;
                const piece = board[rowIndex][colIndex];
                const selected = isSelected(rowIndex, colIndex);
                const isLastMoveSquare = isLastMove(rowIndex, colIndex);
                const isValidMove = isValidMoveSquare(rowIndex, colIndex);

                return (
                  <button
                    key={`${file}${rank}`}
                    data-testid={`square-${file}${rank}`}
                    onMouseDown={(e) => handleSquareMouseDown(e, rowIndex, colIndex)}
                    onMouseMove={handleSquareMouseMove}
                    onMouseUp={(e) => handleSquareMouseUp(e, rowIndex, colIndex)}
                    onContextMenu={handleSquareContextMenu}
                    onTouchStart={(e) => handleTouchStart(e, rowIndex, colIndex)}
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
                    
                    {isValidMove && (
                      <div
                        className={`absolute inset-0 flex items-center justify-center pointer-events-none`}
                        data-testid={`valid-move-${file}${rank}`}
                      >
                        <div
                          className={`
                            ${piece ? "w-full h-full rounded-md ring-4 ring-[hsl(140,45%,55%)]/70" : "w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[hsl(140,45%,55%)]/70"}
                          `}
                        />
                      </div>
                    )}
                    
                    {rowIndex === 7 && (
                      <span 
                        className="absolute bottom-0.5 right-0.5 sm:bottom-1 sm:right-1 text-[10px] sm:text-xs font-medium opacity-80"
                        style={{ color: isLight ? '#333' : '#fff' }}
                      >
                        {file}
                      </span>
                    )}
                    {colIndex === 0 && (
                      <span 
                        className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 text-[10px] sm:text-xs font-medium opacity-80"
                        style={{ color: isLight ? '#333' : '#fff' }}
                      >
                        {rank}
                      </span>
                    )}
                  </button>
                );
              })
            ))}
            
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {arrows.map(arrow => renderArrow(arrow))}
              {showBestMoveArrow && bestMoveArrow && renderArrow(bestMoveArrow, "rgba(76, 175, 80, 0.9)", "best-move-arrow")}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
