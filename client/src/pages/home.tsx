import { useState } from "react";
import { ChessBoard } from "@/components/ChessBoard";
import { GameControls } from "@/components/GameControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Position } from "@/components/ChessBoard";

export default function Home() {
  const [moveCount, setMoveCount] = useState(0);

  const handleMove = (from: Position, to: Position) => {
    setMoveCount(prev => prev + 1);
    console.log(`Move #${moveCount + 1}: from (${from.row}, ${from.col}) to (${to.row}, ${to.col})`);
  };

  const handleReset = () => {
    setMoveCount(0);
    window.location.reload();
  };

  const handleSettings = () => {
    console.log("Settings clicked");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold text-foreground" data-testid="text-title">
              Wooden Chess
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="text-subtitle">
              Classic elegance meets modern web
            </p>
          </div>
          <div className="flex items-center gap-4">
            <GameControls onReset={handleReset} onSettings={handleSettings} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <ChessBoard onMove={handleMove} />
          
          {moveCount > 0 && (
            <div className="text-center mt-4" data-testid="text-move-count">
              <p className="text-sm text-muted-foreground">
                Moves: {moveCount}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
