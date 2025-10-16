import { useState } from "react";
import { ChessBoard, PieceColor, Piece, type GameState } from "@/components/ChessBoard";
import { GameControls } from "@/components/GameControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Position } from "@/components/ChessBoard";
import { BestMoveDisplay } from "@/components/BestMoveDisplay";
import { generateFEN } from "@/lib/chessLogic";

export default function Home() {
  const [moveCount, setMoveCount] = useState(0);
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white");
  const [gameResult, setGameResult] = useState<{ winner: PieceColor | "draw"; reason: string } | null>(null);
  const [isCheck, setIsCheck] = useState(false);
  const [currentFEN, setCurrentFEN] = useState("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");

  const handleMove = (from: Position, to: Position) => {
    setMoveCount(prev => prev + 1);
    console.log(`Move #${moveCount + 1}: from (${from.row}, ${from.col}) to (${to.row}, ${to.col})`);
  };

  const handleTurnChange = (turn: PieceColor) => {
    setCurrentTurn(turn);
  };

  const handleGameEnd = (winner: PieceColor | "draw", reason: string) => {
    setGameResult({ winner, reason });
  };

  const handleCheckChange = (inCheck: boolean) => {
    setIsCheck(inCheck);
  };

  const handleBoardStateChange = (board: (Piece | null)[][], gameState: GameState, turn: PieceColor) => {
    const fen = generateFEN(board, turn, gameState, 0, Math.floor(moveCount / 2) + 1);
    setCurrentFEN(fen);
  };

  const handleReset = () => {
    setMoveCount(0);
    setCurrentTurn("white");
    setGameResult(null);
    setIsCheck(false);
    setCurrentFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
    window.location.reload();
  };

  const handleSettings = () => {
    console.log("Settings clicked");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-serif font-semibold text-foreground truncate" data-testid="text-title">
              Wooden Chess
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block" data-testid="text-subtitle">
              Classic elegance meets modern web
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <GameControls onReset={handleReset} onSettings={handleSettings} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
            <div className="flex flex-col items-center">
              {gameResult ? (
                <div className="text-center mb-4" data-testid="text-game-result">
                  <p className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                    {gameResult.winner === "draw" 
                      ? "Draw!" 
                      : `${gameResult.winner === "white" ? "White" : "Black"} Wins!`
                    }
                  </p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {gameResult.reason}
                  </p>
                </div>
              ) : isCheck && (
                <div className="text-center mb-4">
                  <p className="text-lg font-medium text-red-600 dark:text-red-400" data-testid="text-check">
                    Check!
                  </p>
                </div>
              )}
              
              <ChessBoard 
                onMove={handleMove} 
                onTurnChange={handleTurnChange} 
                onGameEnd={handleGameEnd}
                onCheckChange={handleCheckChange}
                onBoardStateChange={handleBoardStateChange}
              />
            </div>

            <div className="lg:sticky lg:top-4">
              <BestMoveDisplay 
                fen={currentFEN} 
                disabled={!!gameResult}
                currentTurn={currentTurn}
                moveCount={moveCount}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
