import { useState } from "react";
import { ChessBoard, PieceColor } from "@/components/ChessBoard";
import { GameControls } from "@/components/GameControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Position } from "@/components/ChessBoard";

export default function Home() {
  const [moveCount, setMoveCount] = useState(0);
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white");

  const handleMove = (from: Position, to: Position) => {
    setMoveCount(prev => prev + 1);
    console.log(`Move #${moveCount + 1}: from (${from.row}, ${from.col}) to (${to.row}, ${to.col})`);
  };

  const handleTurnChange = (turn: PieceColor) => {
    setCurrentTurn(turn);
  };

  const handleReset = () => {
    setMoveCount(0);
    setCurrentTurn("white");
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

      <main className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-4">
            <p className="text-lg sm:text-xl font-medium text-foreground" data-testid="text-current-turn">
              {currentTurn === "white" ? "White" : "Black"}'s Turn
            </p>
            {moveCount > 0 && (
              <p className="text-sm text-muted-foreground mt-1" data-testid="text-move-count">
                Move {moveCount}
              </p>
            )}
          </div>
          
          <ChessBoard onMove={handleMove} onTurnChange={handleTurnChange} />
        </div>
      </main>
    </div>
  );
}
