import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";

interface BestMoveDisplayProps {
  fen: string;
  disabled?: boolean;
}

interface StockfishResponse {
  success: boolean;
  bestmove?: string;
  evaluation?: number;
  mate?: number;
}

export function BestMoveDisplay({ fen, disabled }: BestMoveDisplayProps) {
  const [bestMove, setBestMove] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBestMove = async () => {
    setLoading(true);
    setError(null);
    setBestMove(null);

    try {
      const response = await fetch(`https://stockfish.online/api/s/v2.php?fen=${encodeURIComponent(fen)}&depth=15`);
      const data: StockfishResponse = await response.json();

      if (data.success && data.bestmove) {
        setBestMove(data.bestmove);
      } else {
        setError("No move found");
      }
    } catch (err) {
      setError("Failed to fetch best move");
      console.error("Stockfish API error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={fetchBestMove}
        disabled={disabled || loading}
        variant="outline"
        size="sm"
        data-testid="button-get-hint"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Thinking...
          </>
        ) : (
          <>
            <Lightbulb className="w-4 h-4 mr-2" />
            Get Hint
          </>
        )}
      </Button>

      {bestMove && (
        <div className="text-sm" data-testid="text-best-move">
          <span className="text-muted-foreground">Best move: </span>
          <span className="font-mono font-semibold text-foreground">{bestMove}</span>
        </div>
      )}

      {error && (
        <div className="text-sm text-red-600 dark:text-red-400" data-testid="text-hint-error">
          {error}
        </div>
      )}
    </div>
  );
}
