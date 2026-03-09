import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";

interface PlayerLabelDialogProps {
  open: boolean;
  onClose: () => void;
  playerId: number;
  playerPosition: string;
  currentName: string;
  currentNumber: number;
  onSave: (name: string, number: number) => void;
}

export function PlayerLabelDialog({
  open,
  onClose,
  playerPosition,
  currentName,
  currentNumber,
  onSave,
}: PlayerLabelDialogProps) {
  const [name, setName] = useState(currentName);
  const [number, setNumber] = useState(currentNumber.toString());

  useEffect(() => {
    if (open) {
      setName(currentName);
      setNumber(currentNumber.toString());
    }
  }, [open, currentName, currentNumber]);

  const handleSave = () => {
    const num = Number.parseInt(number, 10);
    const validNum = Number.isNaN(num) ? 1 : Math.min(99, Math.max(1, num));
    onSave(name.trim(), validNum);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-sm"
        style={{
          background: "oklch(0.17 0.018 240)",
          borderColor: "oklch(0.28 0.025 240)",
        }}
        data-ocid="player.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            Edit Player —{" "}
            <span
              style={{ color: "oklch(0.75 0.19 145)" }}
              className="font-bold"
            >
              {playerPosition}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label
              htmlFor="player-name"
              className="text-sm text-muted-foreground"
            >
              Player Name
            </Label>
            <Input
              id="player-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. M. Salah"
              maxLength={20}
              autoFocus
              data-ocid="player.name.input"
              style={{
                background: "oklch(0.22 0.022 240)",
                borderColor: "oklch(0.28 0.025 240)",
                color: "oklch(0.94 0.01 240)",
              }}
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="player-number"
              className="text-sm text-muted-foreground"
            >
              Jersey Number
            </Label>
            <Input
              id="player-number"
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              onKeyDown={handleKeyDown}
              min={1}
              max={99}
              data-ocid="player.number.input"
              style={{
                background: "oklch(0.22 0.022 240)",
                borderColor: "oklch(0.28 0.025 240)",
                color: "oklch(0.94 0.01 240)",
              }}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="ghost"
            onClick={onClose}
            data-ocid="player.close_button"
            style={{ color: "oklch(0.58 0.015 240)" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            data-ocid="player.save_button"
            style={{
              background: "oklch(0.65 0.22 145)",
              color: "oklch(0.1 0.02 145)",
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
