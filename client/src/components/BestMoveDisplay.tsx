import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2, TrendingUp, TrendingDown, Minus, ChevronLeft, ChevronRight } from "lucide-react";

interface BestMoveDisplayProps {
  fen: string;
  disabled?: boolean;
  currentTurn: "white" | "black";
  moveCount: number;
  onBestMoveChange?: (bestMove: string | null) => void;
  showPanel: boolean;
  onTogglePanel: () => void;
}

interface StockfishResponse {
  success: boolean;
  bestmove?: string;
  evaluation?: number | null;
  mate?: number | null;
  continuation?: string;
}

export function BestMoveDisplay({ fen, disabled, currentTurn, moveCount, onBestMoveChange, showPanel, onTogglePanel }: BestMoveDisplayProps) {
  const [evaluation, setEvaluation] = useState<{ score: number; mate?: number } | null>(null);
  const [prevEvaluation, setPrevEvaluation] = useState<{ score: number; mate?: number } | null>(null);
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
        onBestMoveChange?.(move);
        
        const newEval = data.mate !== null && data.mate !== undefined
          ? { score: 0, mate: data.mate }
          : data.evaluation !== null && data.evaluation !== undefined
          ? { score: data.evaluation }
          : { score: 0 };
        
        setPrevEvaluation(evaluation);
        setEvaluation(newEval);

        if (data.continuation) {
          const moves = data.continuation.split(' ').slice(1, 6);
          setContinuation(moves);
        } else {
          setContinuation([]);
        }
      } else {
        setError("No evaluation available");
        onBestMoveChange?.(null);
      }
    } catch (err) {
      setError("API error");
      setBestMove(null);
      onBestMoveChange?.(null);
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

  const getEvaluationTrend = () => {
    if (!evaluation || !prevEvaluation) return null;
    
    const convertToComparable = (evalData: { score: number; mate?: number }) => {
      if (evalData.mate !== undefined) {
        return evalData.mate > 0 
          ? 100 - evalData.mate
          : -100 - evalData.mate;
      }
      return evalData.score;
    };
    
    const currentScore = convertToComparable(evaluation);
    const prevScore = convertToComparable(prevEvaluation);
    
    const diff = currentScore - prevScore;
    
    if (Math.abs(diff) < 0.1) return { icon: Minus, text: "Stable", color: "text-muted-foreground" };
    if (diff > 0) return { icon: TrendingUp, text: `+${diff.toFixed(2)}`, color: "text-green-600 dark:text-green-400" };
    return { icon: TrendingDown, text: diff.toFixed(2), color: "text-red-600 dark:text-red-400" };
  };

  const trend = getEvaluationTrend();

  return (
    <div className="relative">
      <Button
        onClick={onTogglePanel}
        variant="outline"
        size="sm"
        className="absolute -left-2 top-4 z-10 rounded-l-md rounded-r-none border-r-0"
        data-testid="button-toggle-analysis"
      >
        {showPanel ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </Button>
      
      {showPanel && (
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
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold" data-testid="text-evaluation">
                    {formatEvaluation()}
                  </p>
                  {trend && (
                    <div className={`flex items-center gap-1 text-sm ${trend.color}`} data-testid="text-eval-trend">
                      <trend.icon className="w-4 h-4" />
                      <span>{trend.text}</span>
                    </div>
                  )}
                </div>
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
      )}
    </div>
  );
}
