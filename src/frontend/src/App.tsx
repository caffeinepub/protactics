import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pitch } from "./components/Pitch";
import { PlayerLabelDialog } from "./components/PlayerLabelDialog";
import { PlayerNode } from "./components/PlayerNode";
import { Sidebar } from "./components/Sidebar";
import { useFormation } from "./hooks/useFormation";

export default function App() {
  const pitchRef = useRef<HTMLDivElement>(null);
  const pitchContainerRef = useRef<HTMLDivElement>(null);
  const [pitchDimensions, setPitchDimensions] = useState({
    width: 0,
    height: 0,
  });
  const [dialogPlayerId, setDialogPlayerId] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    state,
    selectFormation,
    resetPositions,
    updatePlayerPosition,
    updatePlayerLabel,
    setTeamName,
  } = useFormation();

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  }, []);

  // Track pitch dimensions for positioning
  useEffect(() => {
    const updateDimensions = () => {
      if (pitchContainerRef.current) {
        const rect = pitchContainerRef.current.getBoundingClientRect();
        setPitchDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    if (pitchContainerRef.current) {
      observer.observe(pitchContainerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleLabelClick = useCallback((id: number) => {
    setDialogPlayerId(id);
  }, []);

  const dialogPlayer =
    dialogPlayerId !== null
      ? state.players.find((p) => p.id === dialogPlayerId)
      : null;

  const formationDisplay = state.currentFormationId;

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row overflow-hidden"
      style={{ background: "oklch(0.13 0.015 240)" }}
    >
      {/* Mobile top bar */}
      <div
        className="lg:hidden flex items-center justify-between px-4 py-3 border-b"
        style={{
          background: "oklch(0.15 0.018 240)",
          borderColor: "oklch(0.28 0.025 240)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center w-7 h-7 rounded-md"
            style={{ background: "oklch(0.65 0.22 145)" }}
          >
            <svg
              width="16"
              height="16"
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
            <span
              className="font-display font-extrabold text-base tracking-tight leading-none"
              style={{ color: "oklch(0.94 0.01 240)" }}
            >
              ProTactics
            </span>
            <span
              className="ml-2 text-xs"
              style={{ color: "oklch(0.58 0.015 240)" }}
            >
              {state.teamName}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="p-1.5 rounded-md"
          style={{
            background: "oklch(0.22 0.025 240)",
            color: "oklch(0.85 0.01 240)",
          }}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          onClick={() => setMobileMenuOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileMenuOpen(false)}
          style={{ background: "rgba(0,0,0,0.6)" }}
          tabIndex={-1}
          aria-label="Close menu"
        >
          <div
            className="w-72 h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="presentation"
          >
            <Sidebar
              state={state}
              pitchRef={pitchRef}
              onFormationChange={(id) => {
                selectFormation(id);
                setMobileMenuOpen(false);
              }}
              onTeamNameChange={setTeamName}
              onResetPositions={() => {
                resetPositions();
                setMobileMenuOpen(false);
              }}
              className="h-full"
            />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <Sidebar
        state={state}
        pitchRef={pitchRef}
        onFormationChange={selectFormation}
        onTeamNameChange={setTeamName}
        onResetPositions={resetPositions}
        className="hidden lg:flex w-72 min-h-screen flex-shrink-0"
      />

      {/* Main pitch area */}
      <main className="flex-1 flex flex-col items-center justify-start py-4 px-4 lg:py-8 lg:px-8 overflow-y-auto">
        {/* Pitch header */}
        <div className="w-full max-w-md mb-3 flex items-center justify-between">
          <div>
            <h2
              className="font-display font-bold text-lg leading-tight"
              style={{ color: "oklch(0.94 0.01 240)" }}
            >
              {state.teamName}
            </h2>
            <p className="text-xs" style={{ color: "oklch(0.58 0.015 240)" }}>
              Click players to label · Drag to reposition
            </p>
          </div>
          <Badge
            style={{
              background: "oklch(0.65 0.22 145 / 0.2)",
              color: "oklch(0.75 0.19 145)",
              border: "1px solid oklch(0.65 0.22 145 / 0.4)",
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: "700",
              fontSize: "13px",
              letterSpacing: "0.04em",
            }}
          >
            {formationDisplay}
          </Badge>
        </div>

        {/* Pitch container */}
        <div
          className="w-full max-w-md rounded-xl overflow-hidden"
          style={{
            boxShadow:
              "0 0 0 1px oklch(0.28 0.025 240), 0 20px 60px rgba(0,0,0,0.5), 0 0 80px oklch(0.38 0.13 148 / 0.1)",
          }}
          ref={pitchRef}
        >
          <Pitch ref={pitchContainerRef}>
            {pitchDimensions.width > 0 &&
              state.players.map((player) => (
                <PlayerNode
                  key={player.id}
                  player={player}
                  pitchWidth={pitchDimensions.width}
                  pitchHeight={pitchDimensions.height}
                  onPositionChange={updatePlayerPosition}
                  onLabelClick={handleLabelClick}
                />
              ))}
          </Pitch>
        </div>

        {/* Footer */}
        <footer className="mt-6 text-center">
          <p className="text-xs" style={{ color: "oklch(0.38 0.01 240)" }}>
            © {new Date().getFullYear()} · Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "oklch(0.55 0.15 145)" }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>

      {/* Player Label Dialog */}
      {dialogPlayer && (
        <PlayerLabelDialog
          open={dialogPlayerId !== null}
          onClose={() => setDialogPlayerId(null)}
          playerId={dialogPlayer.id}
          playerPosition={dialogPlayer.position}
          currentName={dialogPlayer.name}
          currentNumber={dialogPlayer.number}
          onSave={(name, number) => {
            updatePlayerLabel(dialogPlayer.id, name, number);
          }}
        />
      )}

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.22 0.025 240)",
            border: "1px solid oklch(0.28 0.025 240)",
            color: "oklch(0.94 0.01 240)",
          },
        }}
      />
    </div>
  );
}
