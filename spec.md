# ProTactics: Football Formation Architect

## Current State
New project. No existing backend or frontend code.

## Requested Changes (Diff)

### Add
- Full-stack app with a Motoko backend and React frontend
- Interactive football pitch with drag-and-drop player icons
- Formation preset system (4-4-2, 4-3-3, 3-5-2, 4-2-3-1, and more)
- Player labeling modal: click a player icon to set name and jersey number
- Team name input field in sidebar
- "Reset to Default" button that restores current formation's default positions
- "Save as Image" export using html2canvas or similar
- "Copy Layout Link" that encodes the current layout as a URL query param
- Dark mode UI with high-contrast green pitch

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend
- `Formation` type: id, name, positions array (x%, y% relative to pitch)
- `SavedLayout` type: teamName, formationId, playerPositions (x%, y%), playerLabels (name, number)
- Queries: `getFormations()` → list of preset formations with default positions
- Updates: `saveLayout(layout)` → store a named layout; `getLayout(id)` → retrieve by ID (for share links)

### Frontend
- `App.tsx`: layout shell with sidebar + main pitch area
- `Sidebar.tsx`: team name input, formation dropdown, Reset button, Save as Image button, Copy Link button
- `Pitch.tsx`: SVG or canvas-based football pitch with correct field markings (center circle, penalty boxes, halfway line)
- `PlayerNode.tsx`: draggable circular player icon with jersey number overlay; click to open label editor dialog
- `PlayerLabelDialog.tsx`: modal form for editing player name and jersey number
- `useFormation.ts`: hook managing current formation state, player positions, drag logic
- `useExport.ts`: hook for save-as-image (html2canvas) and copy-link (encode state to URL)
- Formation positions stored as percentage coordinates so pitch scales correctly on all screen sizes
- All player positions persisted to backend on change; share link encodes layout ID
