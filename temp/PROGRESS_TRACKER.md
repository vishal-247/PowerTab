# Progress Tracker

**Current Branch:** `feature/notes`  
**Current Phase:** Phase 1 — Canvas Foundation  
**Last Verified:** 2026-12-20

---

## Completed

- [x] Vite + React 19 + TypeScript project initialized
- [x] Restructured repo into standalone `frontend/` and placeholder `backend/`
- [x] Context7 plugin installed for live library/framework docs
- [x] Dotted-grid full-viewport canvas (`Canvas.tsx`, `App.css`)
- [x] Pastel note card component with 8 color tokens (`Note.tsx`, `Note.css`, `types/note.ts`)
- [x] Multiple notes rendering with 4 seed notes (`useNotes.ts`)
- [x] Create new note (`+ Add Note` button with UUID & color cycling)
- [x] Free drag-and-drop movement via Pointer Events
- [x] Inline note edit mode (double-click to edit title & content, `✓` to save)
- [x] Delete note (`×` button)
- [x] Build (`tsc -b && vite build`), lint (`eslint .`), and live browser E2E check passed (0 console errors)
- [x] Working documentation created in `temp/`

---

## In Progress / Known Issues

- [ ] **Fix:** Edit-mode `✓` done button has low contrast (uses pastel `colorStyle.border` inline in `Note.tsx`)
- [ ] **Fix:** Newly added note spawns at `(220, 220)`, overlapping existing cards and occluding `Ideas & Projects`'s `×` button
- [ ] **Cleanup:** Review and commit unstaged changes on `feature/notes` (note git case diff: tracked `canvas.tsx` vs. `Canvas.tsx`)
- [ ] **Safety:** Ensure window drag listeners clean up if a note is unmounted/deleted mid-drag

---

## Backlog (Roadmap)

### Phase 1 — Finish Canvas Foundation
- [ ] Add IndexedDB persistence adapter (load, create, update, delete, debounced drag saves)
- [ ] Add Chrome Manifest V3 `manifest.json` (`chrome_url_overrides.newtab`) and verify unpacked extension load
- [ ] Optional: Install Tailwind CSS (planned in `project_overview.md`)
- [ ] Optional: Add automated test setup (e.g., Vitest)

### Phase 2 — Canvas Interaction
- [ ] Pan & zoom camera system (World ↔ Screen coordinate transform)
- [ ] Note selection & multi-drag
- [ ] Performance tuning (e.g., GPU transforms / culling)

### Phase 3 — Organization
- [ ] Toolbar navigation (`NOTES / FLOW / REMEMBER`)
- [ ] Colored visual zones
- [ ] Note types, tags, and visual grouping
- [ ] Flow connections between notes

### Phase 4 — Browser Integration
- [ ] Web clipping (URLs, text selection, open tabs → notes)

### Phase 5 — Personal Manager
- [ ] Tasks, goals, deadlines, and projects on canvas

### Phase 6 — AI / Second Brain
- [ ] Local embeddings, RAG search, summarization, contextual links

---

## Verification Log

| Date | Check | Result | Notes |
| :--- | :--- | :--- | :--- |
| 2026-12-20 | `npm --prefix frontend run build` | Pass | `tsc -b && vite build` (210ms, 22 modules) |
| 2026-12-20 | `npm --prefix frontend run lint` | Pass | 0 errors, 0 warnings |
| 2026-12-20 | Live browser test (`http://127.0.0.1:5173/`) | Pass | Load, add, drag (+150, +100), edit/save, delete all passed; 0 console errors; 2 minor UX issues logged above |
