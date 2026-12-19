# Technical Requirements Document (TRD)

**Product:** PowerTab  
**Current Package:** `frontend/` (`powertab@0.0.0`, private ESM module)  
**Backend:** Placeholder only (`backend/README.md`) — no backend required for MVP.

---

## 1. Current vs. Planned Tech Stack

| Layer | Current (Implemented) | Planned Target |
| :--- | :--- | :--- |
| **UI Framework** | React `^19.2.8` + React DOM `^19.2.8` | Same |
| **Language** | TypeScript `~6.0.2` (strict bundler mode) | Same |
| **Build Tool** | Vite `^8.2.0` + `@vitejs/plugin-react` `^6.0.4` | Same |
| **Package Manager** | pnpm (`frontend/pnpm-lock.yaml`) | Same |
| **Styling** | Plain CSS (`index.css`, `App.css`, `Note.css`) | Tailwind CSS (planned) |
| **State Management** | Local React `useState` in `useNotes` hook | Zustand (planned as complexity grows) |
| **Persistence** | In-memory (`INITIAL_NOTES`, resets on reload) | IndexedDB repository layer (planned) |
| **Extension Packaging** | Standard web app (`frontend/index.html`) | Chrome Manifest V3 (`chrome_url_overrides.newtab`) |
| **Linting** | ESLint `^10.8.0` + `typescript-eslint` + `react-hooks` + `react-refresh` | Same |

---

## 2. TypeScript & Build Requirements

From `frontend/tsconfig.app.json`:
- `target`: `es2023`
- `lib`: `["ES2023", "DOM"]`
- `moduleResolution`: `"bundler"`
- `jsx`: `"react-jsx"`
- `verbatimModuleSyntax`: `true` (use `import type` for type-only imports)
- `erasableSyntaxOnly`: `true` (avoid enums/parameter properties; use union types/objects)
- `noUnusedLocals`: `true`, `noUnusedParameters`: `true`, `noFallthroughCasesInSwitch`: `true`
- `noEmit`: `true` (Vite handles bundling; `tsc -b` checks types)

---

## 3. Architecture Requirements

### Conceptual Hierarchy
```text
App
 ├── Toolbar (planned: NOTES / FLOW / REMEMBER; current: "+ Add Note" inside Canvas)
 └── Canvas (Viewport / Camera System)
       └── Note[] (Movable, editable cards)
```

### Coordinate System (Target for Phase 2)
- **World Coordinates `(x, y)`:** True position of an entity in infinite 2D space. Currently stored directly as CSS `left`/`top` pixel coordinates on `NoteData`.
- **Screen Coordinates `(sx, sy)`:** Rendered pixel coordinates after camera transform `(panX, panY, zoom)`.
- Phase 1 assumes identity transform (`pan = (0, 0)`, `zoom = 1`). When Phase 2 adds pan/zoom, dragging deltas must be divided by `zoom` so pointer movement tracks the card 1:1.

---

## 4. Non-Functional Requirements

### Performance
- Drag updates must stay responsive using pointer events (`pointerdown` → window `pointermove` / `pointerup` / `pointercancel`).
- Listener cleanup must run on `pointerup` and `pointercancel` to prevent leaks.
- Note: On large note counts (Phase 2+), consider `transform: translate3d(...)`, viewport culling, and/or decoupling drag preview state from full-list React re-renders.

### Privacy & Security
- 100% local-first in MVP: zero telemetry, zero remote network requests, zero third-party auth.
- Render user-provided note text safely via React JSX (no `dangerouslySetInnerHTML`).
- Chrome MV3 compliance (once packaged): no inline scripts, minimal requested permissions.

### Browser Compatibility
- Primary target: Google Chrome / Chromium (Manifest V3).
- Uses modern standard APIs: `crypto.randomUUID()`, Pointer Events, CSS custom properties, ES2023.

### Reliability & Persistence (Phase 1 Target)
- IndexedDB adapter should isolate persistence logic from UI components so state hooks call repository methods cleanly.
- Handle empty/corrupted DB gracefully by falling back to seed notes or an empty canvas.

---

## 5. Development & Verification Commands

Run from `frontend/`:

| Command | Action |
| :--- | :--- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start Vite dev server (default `http://localhost:5173/`) |
| `pnpm build` | Run `tsc -b && vite build` |
| `pnpm lint` | Run `eslint .` |
| `pnpm preview` | Serve production build locally |

*(Fallback when `pnpm` global binary is unavailable in a restricted environment: `npm --prefix frontend run <script>`.)*

---

## 6. Known Technical Debt

- No persistence layer yet (`useNotes` resets to `INITIAL_NOTES` on refresh).
- `Note.tsx` attaches window listeners inside `handlePointerDown`; if a component unmounts mid-drag (e.g., deleted while dragging), listeners aren't explicitly removed via effect cleanup.
- Case mismatch noted in git history: tracked `canvas.tsx` vs. on-disk `Canvas.tsx` (now under `frontend/src/components/Canvas.tsx`).
- No automated unit/component test runner configured yet (Vitest/Testing Library not installed).
