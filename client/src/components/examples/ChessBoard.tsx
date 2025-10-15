import { ChessBoard } from "../ChessBoard";

export default function ChessBoardExample() {
  return (
    <ChessBoard
      onMove={(from, to) => {
        console.log(`Moved from ${from.row},${from.col} to ${to.row},${to.col}`);
      }}
    />
  );
}
