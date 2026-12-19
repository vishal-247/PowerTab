# PowerTab — Project Overview & Context

> **One-Sentence Definition:**  
> PowerTab is a Chrome New Tab extension that turns the browser's new-tab page into a local-first infinite spatial workspace for notes, ideas, projects, tasks, and eventually an AI-powered personal Second Brain.

---

## 1. Product Vision & Philosophy

### 1.1 The Core Concept
Traditional new-tab pages display static bookmarks, shortcuts, or rigid lists. PowerTab replaces the new-tab page with an **infinite digital canvas** acting as a visual "Second Brain". The canvas is not a gimmick or secondary view—it is the foundation and core identity of the product.

### 1.2 The Three Evolution Layers
1. **Layer 1 — Infinite Canvas (Visual Workspace):** Free-form spatial organization where position implies relationship. Notes and thoughts live in 2D space.
2. **Layer 2 — Personal Manager:** Understands tasks, goals, projects, deadlines, events, and reminders within the spatial context.
3. **Layer 3 — AI / Second Brain (Post-MVP):** Semantic search, RAG-based knowledge retrieval, smart summarization, and contextual connections built on top of the local data model.

### 1.3 Core Principles
* **Spatial Organization First:** Position itself communicates context and relationship rather than strict hierarchical folder trees.
* **Infinite Canvas First:** Never devolve into a conventional list or Notion-clone dashboard.
* **Local-First & Privacy-Focused:** Initial MVP works 100% locally and offline. No backend, no accounts, no external dependencies.
* **Incremental & Educational:** Build step-by-step with clear rationale, avoiding giant code drops or premature abstractions.

---

## 2. Planned Architecture & Tech Stack

```text
React 19 + TypeScript + Tailwind CSS (planned) + Zustand (planned) + IndexedDB + Chrome Manifest V3
```

* **UI Layer:** React with TypeScript for type-safe components.
* **Styling:** CSS / Tailwind CSS for clean, modern aesthetic.
* **State Management:** Zustand (planned) to decouple canvas/note state from UI components.
* **Persistence:** IndexedDB (planned) for robust offline, local-first storage.
* **Extension Packaging:** Chrome Manifest V3 replacing `chrome_url_overrides.newtab`.

### Conceptual Architecture
```text
App
 ├── Toolbar (Navigation: NOTES / FLOW / REMEMBER)
 └── Canvas (Viewport / Camera System)
       └── Note[] (Movable, editable cards)
```

### Coordinate System
* **World Coordinates:** The true position of an entity in infinite 2D space $(x, y)$.
* **Screen Coordinates:** The rendered pixel coordinates in the user's viewport after camera transformation $(\text{pan}, \text{zoom})$.

---

## 3. Planned Feature Roadmap

1. **Phase 1 — Canvas Foundation (Current Phase):**
   - Note card component
   - Free positioning
   - Drag-and-drop movement
   - Multiple notes support
   - Note create / edit / delete
   - Local persistence with IndexedDB
2. **Phase 2 — Canvas Interaction:**
   - Pan & zoom (World/Screen coordinate transform)
   - Selection & multi-drag
   - Performance optimizations
3. **Phase 3 — Organization:**
   - Colored visual zones
   - Note types, tags, visual grouping
   - Flow connections
4. **Phase 4 — Browser Integration:**
   - Web clipping, capturing URLs, text, tabs into notes
5. **Phase 5 — Personal Manager:**
   - Tasks, goals, deadlines, projects on canvas
6. **Phase 6 — AI / Second Brain:**
   - Embeddings, local RAG, semantic search

---

## 4. Current State vs. Intended State (Repository Audit)

| Area | Current Implementation Status | Intended Target State | Gap / Next Steps |
| :--- | :--- | :--- | :--- |
| **Git Branch** | On `feature/notes` with uncommitted changes | Clean feature branch workflow | Review, clean up, and commit changes |
| **Project Setup** | Vite + React 19 + TypeScript initialized | Vite + React + TS + Tailwind CSS | Tailwind CSS not yet installed |
| **Canvas** | Minimal container rendering a single `<Note />` | Infinite viewport container with camera transform | Expand canvas into multi-note container |
| **Note State** | Hardcoded single `position` state in `Canvas.tsx` | Collection of notes stored in centralized state | Extract to proper data model `Note { id, title, content, x, y }` |
| **Dragging** | In-progress prototype in `Note.tsx` (`onMouseDown`, offset ref) | Smooth drag tracking (pointer events / document listeners) | Complete drag flow (`mousemove` & `mouseup` lifecycle) |
| **Multiple Notes** | Only 1 note rendered | Array of notes dynamically mapped and rendered | Introduce notes array and render loop |
| **Persistence** | None (resets on page reload) | IndexedDB repository layer | Create IndexedDB adapter / service |
| **State Management**| Local `useState` inside components | Centralized Zustand store | Integrate Zustand as complexity grows |
| **Extension Shell** | Standard web app (`index.html`) | Chrome Manifest V3 extension | Add `manifest.json` targeting newtab |

---

## 5. Development Guidelines for Antigravity

1. **Understand existing code first:** Always inspect files and current state before changing anything.
2. **Preserve existing functionality:** Never break working parts to implement new ones.
3. **Make small, incremental changes:** Build and test in small, verifiable steps.
4. **No invented requirements:** Stick strictly to the roadmap.
5. **Educational transparency:** Always explain *what* changed, *why* it changed, *which* files were touched, and *how* data flows.
