# Data Model & Storage Schema

Defines the active TypeScript schema in `frontend/src/types/note.ts` and the planned IndexedDB schema for Phase 1 persistence.

---

## 1. Current Active Schema (In-Memory)

Source: [`frontend/src/types/note.ts`](../frontend/src/types/note.ts)

### `NoteColor`
```ts
export type NoteColor =
  | "pink"
  | "blue"
  | "yellow"
  | "green"
  | "purple"
  | "orange"
  | "teal"
  | "rose";
```

### `NoteColorStyle`
```ts
export interface NoteColorStyle {
  background: string;
  border: string;
  focusRing: string;
}
```

### `NoteData`
```ts
export interface NoteData {
  id: string;        // crypto.randomUUID() for user-created notes; "note-1".."note-4" for seed data
  title: string;     // Defaults to "New Note" on create
  content: string;   // Defaults to "" on create (plain text, supports newlines)
  x: number;         // World X coordinate in pixels (rounded integer during drag)
  y: number;         // World Y coordinate in pixels (rounded integer during drag)
  color: NoteColor;  // Cycles sequentially through NOTE_COLOR_ORDER
}
```

### `useNotes` Hook Operations Contract
| Method | Signature | Behavior |
| :--- | :--- | :--- |
| `notes` | `NoteData[]` | Current list of notes rendered on the canvas |
| `addNote` | `() => void` | Appends a new note with UUID, next pastel color, and offset `(100 + (len % 8) * 30)` |
| `updateNotePosition` | `(id: string, x: number, y: number) => void` | Updates `x`, `y` for matching note |
| `updateNoteContent` | `(id: string, updates: Partial<Pick<NoteData, "title" \| "content" \| "color">>) => void` | Shallow-merges edits onto matching note |
| `deleteNote` | `(id: string) => void` | Removes note with matching `id` |

---

## 2. Planned IndexedDB Schema (Phase 1 Persistence — Not Yet Implemented)

> [!NOTE]
> This schema is a **proposed blueprint** aligned with `project_overview.md`. Do not assume these stores exist in code until implemented.

**Database Name:** `powertab-db`  
**Initial Version:** `1`

### Object Store: `notes`
- **Key Path:** `id` (`string`)
- **Record Shape (future evolution of `NoteData`):**

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key (`crypto.randomUUID()`) |
| `title` | `string` | Yes | Card heading |
| `content` | `string` | Yes | Card body text |
| `x` | `number` | Yes | World X coordinate |
| `y` | `number` | Yes | World Y coordinate |
| `color` | `NoteColor` | Yes | Pastel theme token |
| `createdAt` | `number` | Planned | Unix epoch ms |
| `updatedAt` | `number` | Planned | Unix epoch ms |

### Future Object Stores (Phase 2+ / Phase 3+)
- `canvasState` (key: `"camera"`): `{ panX: number, panY: number, zoom: number }`
- `zones` (key: `id`): visual grouping rectangles on canvas
- `connections` (key: `id`): `{ fromId, toId, label? }` for Flow view
