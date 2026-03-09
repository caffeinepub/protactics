import { useCallback, useEffect, useState } from "react";
import { DEFAULT_FORMATION_ID, FORMATIONS } from "../data/formations";

export type PlayerState = {
  id: number;
  position: string;
  x: number;
  y: number;
  name: string;
  number: number;
};

export type FormationState = {
  teamName: string;
  currentFormationId: string;
  players: PlayerState[];
};

function getDefaultPlayersForFormation(
  formationId: string,
  existingPlayers?: PlayerState[],
): PlayerState[] {
  const formation = FORMATIONS.find((f) => f.id === formationId);
  if (!formation) return [];

  return formation.players.map((pd) => {
    const existing = existingPlayers?.find((p) => p.id === pd.id);
    return {
      id: pd.id,
      position: pd.position,
      x: pd.defaultPos.x,
      y: pd.defaultPos.y,
      name: existing?.name ?? "",
      number: existing?.number ?? pd.id,
    };
  });
}

function encodeState(state: FormationState): string {
  try {
    return btoa(JSON.stringify(state));
  } catch {
    return "";
  }
}

function decodeState(encoded: string): FormationState | null {
  try {
    const decoded = JSON.parse(atob(encoded));
    if (decoded && decoded.teamName !== undefined && decoded.players) {
      return decoded as FormationState;
    }
    return null;
  } catch {
    return null;
  }
}

function getInitialState(): FormationState {
  const hash = window.location.hash.slice(1);
  if (hash) {
    const decoded = decodeState(hash);
    if (decoded) return decoded;
  }

  return {
    teamName: "My Team",
    currentFormationId: DEFAULT_FORMATION_ID,
    players: getDefaultPlayersForFormation(DEFAULT_FORMATION_ID),
  };
}

export function useFormation() {
  const [state, setState] = useState<FormationState>(getInitialState);

  // Sync URL hash when state changes (only for copy link, not automatically)
  const selectFormation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      currentFormationId: id,
      players: getDefaultPlayersForFormation(id, prev.players),
    }));
  }, []);

  const resetPositions = useCallback(() => {
    setState((prev) => {
      const formation = FORMATIONS.find(
        (f) => f.id === prev.currentFormationId,
      );
      if (!formation) return prev;
      return {
        ...prev,
        players: formation.players.map((pd) => {
          const existing = prev.players.find((p) => p.id === pd.id);
          return {
            id: pd.id,
            position: pd.position,
            x: pd.defaultPos.x,
            y: pd.defaultPos.y,
            name: existing?.name ?? "",
            number: existing?.number ?? pd.id,
          };
        }),
      };
    });
  }, []);

  const updatePlayerPosition = useCallback(
    (id: number, x: number, y: number) => {
      setState((prev) => ({
        ...prev,
        players: prev.players.map((p) => (p.id === id ? { ...p, x, y } : p)),
      }));
    },
    [],
  );

  const updatePlayerLabel = useCallback(
    (id: number, name: string, number: number) => {
      setState((prev) => ({
        ...prev,
        players: prev.players.map((p) =>
          p.id === id ? { ...p, name, number } : p,
        ),
      }));
    },
    [],
  );

  const setTeamName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, teamName: name }));
  }, []);

  const getEncodedState = useCallback(() => {
    return encodeState(state);
  }, [state]);

  return {
    state,
    selectFormation,
    resetPositions,
    updatePlayerPosition,
    updatePlayerLabel,
    setTeamName,
    getEncodedState,
    formations: FORMATIONS,
  };
}
