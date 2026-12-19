# Implementation Guide

Practical reference for the current PowerTab repository layout, how existing features are wired, and how upcoming roadmap steps fit in.

---

## 1. Repository Layout

```text
PowerTab/
├── frontend/                   # Standalone Vite + React 19 + TypeScript app
│   ├── src/
│   │   ├── assets/             # Template assets (hero.png, react.svg, vite.svg)
│   │   ├── components/
│   │   │   ├── Canvas.tsx      # Toolbar (+ Add Note) + workspace mapping Note[]
│   │   │   ├── Note.tsx        # Draggable, double-click editable note card
│   │   │   └── Note.css        # Note card styles & edit/focus states
│   │   ├── hooks/
│   │   │   └── useNotes.ts     # In-memory CRUD state & INITIAL_NOTES seed data
│   │   ├── types/
│   │   │   └── note.ts         # NoteColor, NOTE_COLORS, NOTE_COLOR_ORDER, NoteData
│   │   ├── App.tsx             # Wires useNotes() to <Canvas />
│   │   ├── App.css             # App viewport, dot-grid canvas, toolbar styles
│   │   ├── index.css           # Minimal CSS reset (* margin/padding/box-sizing)
│   │   └── main.tsx            # React StrictMode entrypoint
│   ├── public/                 # Static assets (favicon.svg, icons.svg)
│   ├── dist/                   # Production build output (gitignored)
│   ├── node_modules/           # Frontend dependencies (gitignored)
│   ├── index.html              # HTML shell (title: "powertab")
│   ├── package.json            # Scripts: dev, build, lint, preview
│   ├── pnpm-lock.yaml
│   ├── vite.config.ts
│   ├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
│   └── eslint.config.js
├── backend/
│   └── README.md               # Placeholder (no backend required for MVP)
├── temp/                       # Working project documentation
├── project_overview.md         # Original vision, roadmap, and guidelines
├── README.md                   # Repo overview & quickstart
└── .gitignore
```

---

## 2. How Existing Code Works

### State Management (`useNotes.ts`)
- Holds `notes` array initialized with 4 seed cards (`note-1` to `note-4`).
- `addNote()` uses `crypto.randomUUID()`, cycles `NOTE_COLOR_ORDER`, and sets `(x, y)` to `100 + (notes.length % 8) * 30`.
- `updateNotePosition`, `updateNoteContent`, and `deleteNote` are memoized with `useCallback` and update state immutably.

### Drag Implementation (`Note.tsx`)
- Uses Pointer Events (`onPointerDown`) instead of mouse-only events so mouse/touch/stylus share one path.
- Ignores clicks on `INPUT`, `TEXTAREA`, `BUTTON`, and non-primary mouse buttons (`e.button !== 0`).
- Stores cursor offset relative to `(note.x, note.y)` in `dragOffset` ref so the card doesn't jump to the pointer origin.
- Attaches `pointermove`, `pointerup`, and `pointercancel` on `window`, and cleans them up on release.

### Styling (`App.css`, `Note.css`)
- Theme colors are passed from `Note.tsx` to CSS via inline styles (`backgroundColor`, `borderColor`) and CSS custom properties (`--note-focus-ring`, `--note-border-color`).
- `Canvas.tsx` uses a full-viewport (`100vw × 100vh`) container with `overflow: hidden` and a CSS radial-gradient dot grid.

---

## 3. Running Locally

```bash
cd frontend
pnpm install    # Only needed after fresh clone or dependency changes
pnpm dev        # Dev server at http://localhost:5173/
pnpm build      # Type-check (tsc -b) + Vite production bundle
pnpm lint       # ESLint check
```

> **Windows Sandbox Note:** If a tool environment fails to resolve the global `pnpm.mjs` path, run `npm --prefix frontend run build` and `npm --prefix frontend run lint` as a verification fallback.

---

## 4. Next Implementation Steps (Phase 1 Completion)

1. **Quick UX Fixes:**
   - Fix low-contrast `✓` done button in `Note.tsx` (remove inline `color: colorStyle.border` or use a darker accessible color).
   - Improve new-note spawn position in `useNotes.ts` to avoid covering existing cards.
2. **IndexedDB Persistence Layer:**
   - Add a small storage adapter module (e.g., `frontend/src/storage/notesDb.ts`) handling `loadNotes()`, `saveNote()`, `deleteNote()`.
   - Hydrate `useNotes` on mount and persist mutations (debounce position writes during drag).
3. **Chrome Extension Manifest V3:**
   - Add `frontend/public/manifest.json` with `"manifest_version": 3` and `"chrome_url_overrides": { "newtab": "index.html" }`.
   - Test loading `frontend/dist/` as an unpacked extension in Chrome (`chrome://extensions`).
4. **Before Phase 2:**
   - Introduce Zustand store if state begins spanning notes, camera, selection, and toolbar modes.
   - Add a `camera` state (`{ panX, panY, zoom }`) and world↔screen coordinate helper functions.
