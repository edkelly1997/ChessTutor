import { useState } from "react";
import { ChessBoard, PieceColor, Piece, type GameState } from "@/components/ChessBoard";
import { GameControls } from "@/components/GameControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Position } from "@/components/ChessBoard";
import { BestMoveDisplay } from "@/components/BestMoveDisplay";
import { generateFEN } from "@/lib/chessLogic";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Lightbulb, ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  const [moveCount, setMoveCount] = useState(0);
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white");
  const [gameResult, setGameResult] = useState<{ winner: PieceColor | "draw"; reason: string } | null>(null);
  const [isCheck, setIsCheck] = useState(false);
  const [currentFEN, setCurrentFEN] = useState("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
  const [bestMoveString, setBestMoveString] = useState<string | null>(null);
  const [showBestMoveArrow, setShowBestMoveArrow] = useState(false);
  const [showAnalysisPanel, setShowAnalysisPanel] = useState(true);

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

  const parseBestMove = (moveString: string): { from: Position; to: Position } | null => {
    if (!moveString || moveString.length < 4) return null;
    
    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];
    
    const fromFile = moveString[0];
    const fromRank = moveString[1];
    const toFile = moveString[2];
    const toRank = moveString[3];
    
    const fromCol = files.indexOf(fromFile);
    const fromRow = ranks.indexOf(fromRank);
    const toCol = files.indexOf(toFile);
    const toRow = ranks.indexOf(toRank);
    
    if (fromCol === -1 || fromRow === -1 || toCol === -1 || toRow === -1) {
      return null;
    }
    
    return {
      from: { row: fromRow, col: fromCol },
      to: { row: toRow, col: toCol }
    };
  };

  const bestMoveArrow = bestMoveString ? parseBestMove(bestMoveString) : null;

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

      <div className="lg:hidden flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">
            Desktop Only
          </h2>
          <p className="text-muted-foreground">
            Please open this application on a desktop computer for the best experience and correct functionality.
          </p>
        </div>
      </div>

      <main className="hidden lg:flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-2 items-start">
            <div className="flex flex-col items-center flex-1">
              <div className="w-full flex flex-col items-center">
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
                
                <div className="flex items-center gap-2 mb-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowBestMoveArrow(!showBestMoveArrow)}
                    disabled={!bestMoveString || !!gameResult}
                    data-testid="button-toggle-best-move"
                  >
                    {showBestMoveArrow ? <Eye className="w-4 h-4 mr-2" /> : <EyeOff className="w-4 h-4 mr-2" />}
                    Best Move
                  </Button>
                </div>
                
                <ChessBoard 
                  onMove={handleMove} 
                  onTurnChange={handleTurnChange} 
                  onGameEnd={handleGameEnd}
                  onCheckChange={handleCheckChange}
                  onBoardStateChange={handleBoardStateChange}
                  bestMoveArrow={bestMoveArrow}
                  showBestMoveArrow={showBestMoveArrow}
                />
              </div>
            </div>

            <div className="lg:w-80 w-full">
              <BestMoveDisplay 
                fen={currentFEN} 
                disabled={!!gameResult}
                currentTurn={currentTurn}
                moveCount={moveCount}
                onBestMoveChange={setBestMoveString}
                showPanel={showAnalysisPanel}
                onTogglePanel={() => setShowAnalysisPanel(!showAnalysisPanel)}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
