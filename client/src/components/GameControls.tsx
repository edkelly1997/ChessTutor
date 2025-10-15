import { Button } from "@/components/ui/button";
import { RotateCcw, Settings } from "lucide-react";

export interface GameControlsProps {
  onReset?: () => void;
  onSettings?: () => void;
}

export function GameControls({ onReset, onSettings }: GameControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="default"
        onClick={onReset}
        data-testid="button-reset"
        className="gap-2"
      >
        <RotateCcw className="w-4 h-4" />
        <span className="hidden sm:inline">New Game</span>
        <span className="sm:hidden">Reset</span>
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={onSettings}
        data-testid="button-settings"
      >
        <Settings className="w-4 h-4" />
      </Button>
    </div>
  );
}
