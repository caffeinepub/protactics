import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Camera, ChevronDown, Link2, RotateCcw } from "lucide-react";
import type { RefObject } from "react";
import { FORMATIONS } from "../data/formations";
import { useExport } from "../hooks/useExport";
import type { FormationState } from "../hooks/useFormation";

interface SidebarProps {
  state: FormationState;
  pitchRef: RefObject<HTMLDivElement | null>;
  onFormationChange: (id: string) => void;
  onTeamNameChange: (name: string) => void;
  onResetPositions: () => void;
  className?: string;
}

export function Sidebar({
  state,
  pitchRef,
  onFormationChange,
  onTeamNameChange,
  onResetPositions,
  className = "",
}: SidebarProps) {
  const { saveAsImage, copyLink } = useExport();

  return (
    <aside
      className={`flex flex-col gap-5 ${className}`}
      style={{
        background: "oklch(0.15 0.018 240)",
        borderRight: "1px solid oklch(0.28 0.025 240)",
      }}
    >
      {/* Logo + Title */}
      <div className="flex items-center gap-3 px-5 pt-5 pb-1">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0"
          style={{ background: "oklch(0.65 0.22 145)" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="ProTactics logo"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="oklch(0.1 0.02 145)"
              strokeWidth="2"
            />
            <polygon
              points="12,4 14.5,10 21,10 15.5,14 17.5,20 12,16 6.5,20 8.5,14 3,10 9.5,10"
              fill="oklch(0.1 0.02 145)"
              stroke="oklch(0.1 0.02 145)"
              strokeWidth="0.5"
            />
          </svg>
        </div>
        <div>
          <h1
            className="font-display font-extrabold text-xl tracking-tight leading-none"
            style={{ color: "oklch(0.94 0.01 240)" }}
          >
            ProTactics
          </h1>
          <p
            className="text-xs font-medium leading-none mt-0.5"
            style={{ color: "oklch(0.65 0.22 145)" }}
          >
            Formation Architect
          </p>
        </div>
      </div>

      <Separator style={{ borderColor: "oklch(0.28 0.025 240)" }} />

      {/* Controls */}
      <div className="flex flex-col gap-4 px-5">
        {/* Team Name */}
        <div className="space-y-1.5">
          <Label
            htmlFor="team-name"
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "oklch(0.58 0.015 240)" }}
          >
            Team Name
          </Label>
          <Input
            id="team-name"
            value={state.teamName}
            onChange={(e) => onTeamNameChange(e.target.value)}
            placeholder="Team Name"
            data-ocid="sidebar.team_name.input"
            style={{
              background: "oklch(0.2 0.02 240)",
              borderColor: "oklch(0.28 0.025 240)",
              color: "oklch(0.94 0.01 240)",
              height: "38px",
              fontSize: "14px",
            }}
          />
        </div>

        {/* Formation Select */}
        <div className="space-y-1.5">
          <Label
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "oklch(0.58 0.015 240)" }}
          >
            Formation
          </Label>
          <Select
            value={state.currentFormationId}
            onValueChange={onFormationChange}
          >
            <SelectTrigger
              data-ocid="sidebar.formation.select"
              style={{
                background: "oklch(0.2 0.02 240)",
                borderColor: "oklch(0.28 0.025 240)",
                color: "oklch(0.94 0.01 240)",
                height: "38px",
                fontSize: "14px",
              }}
            >
              <SelectValue placeholder="Select formation" />
              <ChevronDown className="h-4 w-4 opacity-50" />
            </SelectTrigger>
            <SelectContent
              style={{
                background: "oklch(0.18 0.02 240)",
                borderColor: "oklch(0.28 0.025 240)",
              }}
            >
              {FORMATIONS.map((f) => (
                <SelectItem
                  key={f.id}
                  value={f.id}
                  style={{
                    color: "oklch(0.94 0.01 240)",
                    cursor: "pointer",
                  }}
                >
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reset button */}
        <Button
          variant="outline"
          className="w-full gap-2 h-9 text-sm font-medium"
          onClick={onResetPositions}
          data-ocid="sidebar.reset.button"
          style={{
            background: "oklch(0.2 0.02 240)",
            borderColor: "oklch(0.28 0.025 240)",
            color: "oklch(0.85 0.01 240)",
          }}
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Default
        </Button>
      </div>

      <Separator style={{ borderColor: "oklch(0.28 0.025 240)" }} />

      {/* Export section */}
      <div className="flex flex-col gap-3 px-5">
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "oklch(0.58 0.015 240)" }}
        >
          Export
        </span>

        <Button
          className="w-full gap-2 h-9 text-sm font-semibold"
          onClick={() =>
            saveAsImage(pitchRef, state.teamName, state.currentFormationId)
          }
          data-ocid="sidebar.save_image.button"
          style={{
            background: "oklch(0.65 0.22 145)",
            color: "oklch(0.1 0.02 145)",
          }}
        >
          <Camera className="h-4 w-4" />
          Save as Image
        </Button>

        <Button
          variant="outline"
          className="w-full gap-2 h-9 text-sm font-medium"
          onClick={() => copyLink(state)}
          data-ocid="sidebar.copy_link.button"
          style={{
            background: "oklch(0.2 0.02 240)",
            borderColor: "oklch(0.65 0.22 145 / 0.5)",
            color: "oklch(0.75 0.19 145)",
          }}
        >
          <Link2 className="h-4 w-4" />
          Copy Layout Link
        </Button>
      </div>

      {/* Tips */}
      <div className="mt-auto px-5 pb-5">
        <Separator
          className="mb-4"
          style={{ borderColor: "oklch(0.28 0.025 240)" }}
        />
        <div
          className="text-xs leading-relaxed space-y-1"
          style={{ color: "oklch(0.45 0.012 240)" }}
        >
          <p>
            <span style={{ color: "oklch(0.65 0.22 145)" }}>●</span> Drag
            players to reposition
          </p>
          <p>
            <span style={{ color: "oklch(0.65 0.22 145)" }}>●</span> Click a
            player to add name & number
          </p>
          <p>
            <span style={{ color: "oklch(0.65 0.22 145)" }}>●</span> Share your
            tactics with Copy Link
          </p>
        </div>
      </div>
    </aside>
  );
}
