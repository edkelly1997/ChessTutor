import { PieceType, PieceColor } from "./ChessBoard";

export interface ChessPieceProps {
  type: PieceType;
  color: PieceColor;
  selected?: boolean;
}

const pieceSymbols: Record<PieceColor, Record<PieceType, string>> = {
  white: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
  black: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
};

export function ChessPiece({ type, color, selected }: ChessPieceProps) {
  const symbol = pieceSymbols[color][type];

  return (
    <div
      className={`
        absolute inset-0 flex items-center justify-center text-3xl sm:text-5xl md:text-6xl
        transition-all duration-200
        ${selected ? "scale-110" : "scale-100"}
        ${color === "white" ? "text-[hsl(0,0%,98%)]" : "text-[hsl(0,0%,20%)]"}
      `}
      style={{
        filter: color === "white" 
          ? "drop-shadow(0 2px 4px rgba(0,0,0,0.4))"
          : "drop-shadow(0 2px 4px rgba(255,255,255,0.3))",
        textShadow: color === "white" 
          ? "-0.5px -0.5px 0 rgba(0,0,0,0.5), 0.5px -0.5px 0 rgba(0,0,0,0.5), -0.5px 0.5px 0 rgba(0,0,0,0.5), 0.5px 0.5px 0 rgba(0,0,0,0.5), 0 2px 3px rgba(0,0,0,0.5)" 
          : "-0.5px -0.5px 0 rgba(255,255,255,0.4), 0.5px -0.5px 0 rgba(255,255,255,0.4), -0.5px 0.5px 0 rgba(255,255,255,0.4), 0.5px 0.5px 0 rgba(255,255,255,0.4), 0 1px 2px rgba(255,255,255,0.2)",
        WebkitTextStroke: color === "white" ? "0.5px rgba(0,0,0,0.6)" : "0.5px rgba(255,255,255,0.3)"
      }}
    >
      {symbol}
    </div>
  );
}
