# Product Requirements Document (PRD)

**Product Name:** PowerTab  
**Status:** Phase 1 — Canvas Foundation (in progress)  
**Source of Truth:** [`project_overview.md`](../project_overview.md)

---

## 1. Product Vision

> **One-Sentence Definition:**  
> PowerTab is a Chrome New Tab extension that turns the browser's new-tab page into a local-first infinite spatial workspace for notes, ideas, projects, tasks, and eventually an AI-powered personal Second Brain.

Traditional new-tab pages force static bookmarks or rigid vertical lists. PowerTab replaces the new tab with an **infinite 2D digital canvas** where spatial placement communicates context and relationships.

---

## 2. Core Principles

1. **Spatial Organization First:** Position implies relationship rather than deep folder trees.
2. **Infinite Canvas First:** Avoid degrading into a conventional list or Notion-clone dashboard.
3. **Local-First & Privacy-Focused:** Initial MVP runs 100% locally and offline — no backend, no accounts, no external dependencies.
4. **Incremental & Educational:** Ship small, verifiable steps with clear rationale; avoid premature abstractions.

---

## 3. Evolution Layers

| Layer | Name | Purpose |
| :--- | :--- | :--- |
| **Layer 1** | Infinite Canvas | Free-form 2D workspace with movable, editable notes |
| **Layer 2** | Personal Manager | Tasks, goals, projects, deadlines, events, and reminders in space |
| **Layer 3** | AI / Second Brain (Post-MVP) | Semantic search, RAG retrieval, summarization, contextual links |

---

## 4. Target User & Primary Use Case

- **Primary User:** Knowledge workers, students, and developers who open many browser tabs and want an instant, calm, visual scratchpad every time they open a new tab.
- **Core Job To Be Done:** Capture a thought, project idea, or daily focus item immediately in a new tab, arrange related items near each other visually, and find them again without leaving the browser.

---

## 5. Phased Functional Requirements

### Phase 1 — Canvas Foundation (Current)
- [x] Render pastel note cards on a dotted-grid canvas.
- [x] Display multiple notes dynamically.
- [x] Create a new note via `+ Add Note` toolbar action.
- [x] Drag and freely reposition notes on the canvas.
- [x] Edit note title and content inline (double-click to edit, `✓` to finish).
- [x] Delete a note via `×` button.
- [ ] Fix spawn-overlap placement for new notes and `✓` button contrast.
- [ ] Persist notes locally using IndexedDB so reloads retain state.
- [ ] Add Chrome Manifest V3 shell (`chrome_url_overrides.newtab`).

### Phase 2 — Canvas Interaction (Planned)
- Pan and zoom camera transform (World vs. Screen coordinates).
- Note selection and multi-drag.
- Canvas performance optimizations for large note counts.

### Phase 3 — Organization (Planned)
- Colored visual zones / spatial regions.
- Note types, tags, and visual grouping.
- Flow connections between notes.
- Navigation toolbar modes (`NOTES / FLOW / REMEMBER`).

### Phase 4 — Browser Integration (Planned)
- Web clipping: capture URLs, highlighted text, and open tabs directly into notes.

### Phase 5 — Personal Manager (Planned)
- Tasks, goals, deadlines, and projects placed directly on the canvas.

### Phase 6 — AI / Second Brain (Planned)
- Embeddings, local RAG, semantic search, and smart summarization.

---

## 6. Explicit Non-Goals (MVP)

- User authentication, accounts, or cloud sync.
- Backend APIs or third-party databases during MVP.
- Collaborative real-time editing.
- Replacing the canvas with linear folder/list dashboards.

---

## 7. Open Questions

- Should pressing `Enter` / `Escape` or clicking outside a note exit edit mode?
- Should users be able to pick/change a note's pastel color manually?
- How should default note placement avoid overlapping existing cards (cascade vs. viewport center vs. open-spot search)?
- When will `backend/` be introduced (only for Phase 6 / optional sync, or earlier)?
