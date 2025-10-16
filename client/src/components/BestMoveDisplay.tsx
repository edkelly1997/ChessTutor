import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";

interface BestMoveDisplayProps {
  fen: string;
  disabled?: boolean;
  currentTurn: "white" | "black";
  moveCount: number;
}

interface StockfishResponse {
  success: boolean;
  bestmove?: string;
  evaluation?: number | null;
  mate?: number | null;
  continuation?: string;
}

export function BestMoveDisplay({ fen, disabled, currentTurn, moveCount }: BestMoveDisplayProps) {
  const [evaluation, setEvaluation] = useState<{ score: number; mate?: number } | null>(null);
  const [bestMove, setBestMove] = useState<string | null>(null);
  const [continuation, setContinuation] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastFenRef = useRef<string>("");

  const fetchEvaluation = async () => {
    if (lastFenRef.current === fen) return;
    
    setLoading(true);
    setError(null);
    lastFenRef.current = fen;

    try {
      const response = await fetch(`https://stockfish.online/api/s/v2.php?fen=${encodeURIComponent(fen)}&depth=15`);
      const data: StockfishResponse = await response.json();

      console.log("Stockfish response:", data);

      if (data.success && data.bestmove) {
        const move = data.bestmove.replace('bestmove ', '').split(' ')[0];
        setBestMove(move);
        
        if (data.mate !== null && data.mate !== undefined) {
          setEvaluation({ score: 0, mate: data.mate });
        } else if (data.evaluation !== null && data.evaluation !== undefined) {
          setEvaluation({ score: data.evaluation });
        } else {
          setEvaluation({ score: 0 });
        }

        if (data.continuation) {
          const moves = data.continuation.split(' ').slice(0, 3);
          setContinuation(moves);
        } else {
          setContinuation([move]);
        }
      } else {
        setError("No evaluation available");
      }
    } catch (err) {
      setError("API error");
      console.error("Stockfish API error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!disabled && fen !== lastFenRef.current) {
      fetchEvaluation();
    }
  }, [fen, disabled]);

  const formatEvaluation = () => {
    if (!evaluation) return "...";
    if (evaluation.mate !== undefined) {
      return `M${evaluation.mate > 0 ? '+' : ''}${evaluation.mate}`;
    }
    return evaluation.score > 0 ? `+${evaluation.score.toFixed(2)}` : evaluation.score.toFixed(2);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center justify-between">
          <span>Analysis</span>
          <Button
            onClick={fetchEvaluation}
            disabled={disabled || loading}
            variant="ghost"
            size="sm"
            data-testid="button-refresh-eval"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Lightbulb className="w-4 h-4" />
            )}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Position</p>
          <p className="text-lg font-semibold" data-testid="text-turn-indicator">
            {currentTurn === "white" ? "White" : "Black"} to move
          </p>
          <p className="text-sm text-muted-foreground">Move {moveCount + 1}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Evaluation</p>
          {loading ? (
            <p className="text-sm text-muted-foreground" data-testid="text-eval-status">Evaluating...</p>
          ) : error ? (
            <p className="text-sm text-red-600 dark:text-red-400" data-testid="text-eval-error">{error}</p>
          ) : (
            <p className="text-2xl font-bold" data-testid="text-evaluation">
              {formatEvaluation()}
            </p>
          )}
        </div>

        {bestMove && !loading && (
          <>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Best Move</p>
              <p className="font-mono font-semibold" data-testid="text-best-move">
                {bestMove}
              </p>
            </div>

            {continuation.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Continuation</p>
                <p className="font-mono text-sm" data-testid="text-continuation">
                  {continuation.join(' ')}
                </p>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
