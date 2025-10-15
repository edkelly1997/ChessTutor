import { ChessPiece } from "../ChessPiece";

export default function ChessPieceExample() {
  return (
    <div className="flex gap-8 p-8 bg-background">
      <div className="relative w-20 h-20 bg-[hsl(35,45%,88%)] rounded-md">
        <ChessPiece type="king" color="white" />
      </div>
      <div className="relative w-20 h-20 bg-[hsl(25,35%,45%)] rounded-md">
        <ChessPiece type="queen" color="black" />
      </div>
      <div className="relative w-20 h-20 bg-[hsl(35,45%,88%)] rounded-md">
        <ChessPiece type="knight" color="white" selected />
      </div>
    </div>
  );
}
