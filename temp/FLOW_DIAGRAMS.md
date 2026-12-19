# Flow Diagrams

Visual overview of PowerTab's current component architecture, note lifecycle, drag interaction, and planned persistence/camera flows.

---

## 1. Current Component & Data Flow

```mermaid
flowchart TD
    Main["main.tsx (StrictMode root)"] --> App["App.tsx"]
    App --> Hook["useNotes() Hook"]
    Hook -->|"notes[] state"| App
    Hook -->|"addNote, updateNotePosition, updateNoteContent, deleteNote"| App
    App --> Canvas["Canvas.tsx"]
    Canvas --> Toolbar[".canvas-toolbar (+ Add Note)"]
    Toolbar -->|"onClick -> onAddNote()"| Hook
    Canvas --> Workspace[".canvas-workspace"]
    Workspace -->|"notes.map()"| Note["Note.tsx (per note)"]
    Note -->|"onPositionChange(id, x, y)"| Hook
    Note -->|"onContentChange(id, updates)"| Hook
    Note -->|"onDelete(id)"| Hook
```

---

## 2. Create, Edit, and Delete Note Sequence

```mermaid
sequenceDiagram
    actor User
    participant Canvas as Canvas.tsx
    participant Note as Note.tsx
    participant Hook as useNotes.ts

    User->>Canvas: Click "+ Add Note"
    Canvas->>Hook: addNote()
    Hook-->>Canvas: Append NoteData (id=UUID, cycled color, offset position)
    Canvas-->>User: Render new Note card

    User->>Note: Double-click card
    Note-->>Note: setIsEditing(true)
    Note-->>User: Show Title input, Content textarea, ✓ button

    User->>Note: Type title / content
    Note->>Hook: updateNoteContent(id, { title | content })
    Hook-->>Note: Updated note props re-render

    User->>Note: Click "✓"
    Note-->>Note: setIsEditing(false)
    Note-->>User: Render read-only card

    User->>Note: Click "×"
    Note->>Hook: deleteNote(id)
    Hook-->>Canvas: Filter out note by id
    Canvas-->>User: Card removed
```

---

## 3. Pointer Drag Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Note as Note.tsx
    participant Window as window
    participant Hook as useNotes.ts

    User->>Note: pointerdown on card
    Note->>Note: Ignore if target is INPUT / TEXTAREA / BUTTON or button != 0
    Note->>Note: e.preventDefault() & compute dragOffset = (clientX - x, clientY - y)
    Note->>Window: addEventListener(pointermove, pointerup, pointercancel)

    loop While pointer moves
        Window->>Note: pointermove(clientX, clientY)
        Note->>Note: newX = round(clientX - offset.x), newY = round(clientY - offset.y)
        Note->>Hook: updateNotePosition(id, newX, newY)
        Hook-->>Note: Re-render at (newX, newY)
    end

    Window->>Note: pointerup or pointercancel
    Note->>Window: removeEventListener(pointermove, pointerup, pointercancel)
```

---

## 4. Note Card UI State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle: Mounted in workspace
    Idle --> Dragging: pointerdown (primary button on card body)
    Dragging --> Idle: pointerup / pointercancel
    Idle --> Editing: double-click
    Editing --> Editing: type in title input / content textarea
    Editing --> Idle: click "✓" done button
    Idle --> [*]: click "×" delete button
    Editing --> [*]: click "×" delete button
```

---

## 5. Planned Phase 1 Persistence & Phase 2 Coordinate Flow

```mermaid
flowchart LR
    UI["Canvas / Note UI"] --> Store["State Layer (useNotes -> Zustand)"]
    Store <--> Repo["IndexedDB Repository (planned)"]
    Repo <--> IDB["Browser IndexedDB (local-first)"]

    subgraph Camera["Phase 2 Camera Transform (planned)"]
        World["World Coords (x, y)"] -->|"scale(zoom) + translate(pan)"| Screen["Screen Coords (sx, sy)"]
        Screen -->|"inverse transform"| World
    end

    Store -.-> World
```
