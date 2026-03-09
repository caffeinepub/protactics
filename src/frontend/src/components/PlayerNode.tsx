import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayerState } from "../hooks/useFormation";

interface PlayerNodeProps {
  player: PlayerState;
  pitchWidth: number;
  pitchHeight: number;
  onPositionChange: (id: number, x: number, y: number) => void;
  onLabelClick: (id: number) => void;
}

const PLAYER_RADIUS = 22;
const GK_ID = 1; // GK is always player id 1

export function PlayerNode({
  player,
  pitchWidth,
  pitchHeight,
  onPositionChange,
  onLabelClick,
}: PlayerNodeProps) {
  const isGK = player.id === GK_ID;
  const nodeRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const didDrag = useRef(false);
  const dragStart = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isDraggingState, setIsDraggingState] = useState(false);

  // Convert percentage to pixel position
  const px = (player.x / 100) * pitchWidth;
  const py = (player.y / 100) * pitchHeight;

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      isDragging.current = true;
      didDrag.current = false;
      dragStart.current = {
        x: e.clientX,
        y: e.clientY,
        px: player.x,
        py: player.y,
      };
      setIsDraggingState(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [player.x, player.y],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging.current) return;
      e.preventDefault();

      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        didDrag.current = true;
      }

      const newPxX = (dragStart.current.px / 100) * pitchWidth + dx;
      const newPxY = (dragStart.current.py / 100) * pitchHeight + dy;

      const newX = Math.min(96, Math.max(4, (newPxX / pitchWidth) * 100));
      const newY = Math.min(96, Math.max(4, (newPxY / pitchHeight) * 100));

      onPositionChange(player.id, newX, newY);
    },
    [player.id, pitchWidth, pitchHeight, onPositionChange],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      isDragging.current = false;
      setIsDraggingState(false);

      if (!didDrag.current) {
        onLabelClick(player.id);
      }
      didDrag.current = false;
    },
    [player.id, onLabelClick],
  );

  // Cleanup in case pointer leaves
  useEffect(() => {
    return () => {
      isDragging.current = false;
    };
  }, []);

  const displayName = player.name
    ? player.name.length > 8
      ? `${player.name.slice(0, 8)}.`
      : player.name
    : "";

  const nodeColor = isGK ? "oklch(0.72 0.2 65)" : "oklch(0.52 0.22 240)";

  const nodeColorDark = isGK ? "oklch(0.55 0.18 65)" : "oklch(0.4 0.2 240)";

  const glowColor = isGK
    ? "oklch(0.72 0.2 65 / 0.5)"
    : "oklch(0.6 0.22 240 / 0.5)";

  const hoverBoxShadow = `0 0 0 3px ${glowColor}, 0 0 16px 6px ${glowColor}`;

  return (
    <div
      style={{
        position: "absolute",
        left: `${px}px`,
        top: `${py}px`,
        transform: "translate(-50%, -50%)",
        zIndex: isDraggingState ? 50 : 10,
        touchAction: "none",
      }}
    >
      {/* Player circle */}
      <div
        ref={nodeRef}
        data-ocid={`player.node.${player.id}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: `${PLAYER_RADIUS * 2}px`,
          height: `${PLAYER_RADIUS * 2}px`,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, ${nodeColor}, ${nodeColorDark})`,
          border: `2.5px solid rgba(255,255,255,${isHovered ? "0.9" : "0.6"})`,
          boxShadow:
            isHovered || isDraggingState
              ? hoverBoxShadow
              : "0 2px 8px rgba(0,0,0,0.4)",
          cursor: isDraggingState ? "grabbing" : "grab",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
          WebkitUserSelect: "none",
          transition: isDraggingState
            ? "none"
            : "box-shadow 0.2s ease, border-color 0.2s ease",
          willChange: "transform",
        }}
        data-drag-handle={`player.drag_handle.${player.id}`}
      >
        {/* Jersey number */}
        <span
          style={{
            color: "white",
            fontFamily: "Bricolage Grotesque, sans-serif",
            fontWeight: "700",
            fontSize: `${player.number >= 10 ? 12 : 14}px`,
            lineHeight: 1,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {player.number}
        </span>
      </div>

      {/* Position label */}
      <div
        style={{
          position: "absolute",
          top: `${PLAYER_RADIUS * 2 + 3}px`,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          pointerEvents: "none",
          userSelect: "none",
          minWidth: "40px",
        }}
      >
        <div
          style={{
            fontSize: "9px",
            fontWeight: "700",
            color: isGK ? "oklch(0.88 0.18 65)" : "oklch(0.85 0.1 240)",
            letterSpacing: "0.05em",
            textShadow: "0 1px 4px rgba(0,0,0,0.8)",
            fontFamily: "Outfit, sans-serif",
            background: "rgba(0,0,0,0.35)",
            padding: "1px 4px",
            borderRadius: "3px",
          }}
        >
          {player.position}
        </div>
        {displayName && (
          <div
            style={{
              fontSize: "9px",
              fontWeight: "500",
              color: "rgba(255,255,255,0.9)",
              textShadow: "0 1px 4px rgba(0,0,0,0.9)",
              fontFamily: "Outfit, sans-serif",
              background: "rgba(0,0,0,0.45)",
              padding: "1px 4px",
              borderRadius: "3px",
              marginTop: "1px",
              whiteSpace: "nowrap",
            }}
          >
            {displayName}
          </div>
        )}
      </div>
    </div>
  );
}
