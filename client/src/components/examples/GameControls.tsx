import { GameControls } from "../GameControls";

export default function GameControlsExample() {
  return (
    <GameControls
      onReset={() => console.log("Reset game")}
      onSettings={() => console.log("Open settings")}
    />
  );
}
